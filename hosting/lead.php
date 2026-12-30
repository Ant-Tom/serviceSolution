<?php
/**
 * Приём заявки с сайта и создание лида в Битрикс24 (метод crm.lead.add).
 * Работает на виртуальном хостинге Timeweb вместо серверного действия Next.js.
 *
 * Адрес вебхука хранится в файле lead-config.php ВНЕ папки сайта:
 *   ~/gk-ur-new/lead-config.php   (на уровень выше public_html)
 * Содержимое файла:
 *   <?php return ['bitrix24_webhook' => 'https://ваш-портал.bitrix24.ru/rest/1/ключ/'];
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'method']);
}

// Принимаем заявки только со своего сайта
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}

$field = static function (string $key, int $max = 500): string {
    $value = trim((string) ($_POST[$key] ?? ''));
    return mb_substr($value, 0, $max);
};

// Ловушка для ботов: поле скрыто от людей
if ($field('company_site') !== '') {
    reply(200, ['ok' => true]);
}

$name = $field('name', 100);
$phone = $field('phone', 30);
$email = $field('email', 100);
$comment = $field('comment', 2000);
// Используем тот же список тем и страниц, что и в Next.js.
$options = json_decode((string) file_get_contents(__DIR__ . '/lead-options.json'), true);
$solution = $options['solutions'][$field('solution', 100)] ?? '';
$source = $options['sources'][$field('source', 200)] ?? '';
$start = $field('start', 50);
if (!in_array($start, $options['starts'] ?? [], true)) {
    $start = '';
}
$consent = ($_POST['consent'] ?? '') === 'on';

// Та же проверка, что в браузере: ей нельзя доверять без повторной проверки на сервере
$digits = strlen(preg_replace('/\D/', '', $phone));
if ($digits < 10 || $digits > 15 || !preg_match('/^\+?[0-9() .\s-]+$/u', $phone)
    || !$consent) {
    reply(422, ['ok' => false, 'error' => 'validation']);
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(422, ['ok' => false, 'error' => 'email']);
}

// Не больше 5 заявок за 10 минут с одного адреса
$limitFile = sys_get_temp_dir() . '/lead_' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . __FILE__);
$now = time();
$hits = array_filter(
    is_file($limitFile) ? (array) json_decode((string) file_get_contents($limitFile), true) : [],
    static fn ($t) => is_int($t) && $t > $now - 600
);
if (count($hits) >= 5) {
    reply(429, ['ok' => false, 'error' => 'rate']);
}
$hits[] = $now;
@file_put_contents($limitFile, json_encode(array_values($hits)), LOCK_EX);

$configFile = null;
foreach ([dirname(__DIR__) . '/lead-config.php', __DIR__ . '/lead-config.php'] as $candidate) {
    if (is_file($candidate)) {
        $configFile = $candidate;
        break;
    }
}
$config = $configFile ? (array) require $configFile : [];
$webhook = rtrim((string) ($config['bitrix24_webhook'] ?? ''), '/');
if ($webhook === '') {
    error_log('lead.php: не найден lead-config.php с bitrix24_webhook');
    reply(500, ['ok' => false, 'error' => 'config']);
}

require_once __DIR__ . '/stats.php';
$fields = campaignFields() + [
    'TITLE' => 'Заявка с сайта' . ($solution !== '' ? ': ' . $solution : ''),
    'PHONE' => [['VALUE' => $phone, 'VALUE_TYPE' => 'WORK']],
    'COMMENTS' => implode("\n\n", array_filter([
        $solution !== '' ? 'Направление: ' . $solution : '',
        $start !== '' ? 'Начало работ: ' . $start : '',
        $source !== '' ? 'Страница: ' . $source : '',
        $comment,
    ], static fn ($value) => $value !== '')),
    'SOURCE_ID' => 'WEB',
];
if ($name !== '') {
    $fields['NAME'] = $name;
}
if ($email !== '') {
    $fields['EMAIL'] = [['VALUE' => $email, 'VALUE_TYPE' => 'WORK']];
}

$ch = curl_init($webhook . '/crm.lead.add.json');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode(['fields' => $fields, 'params' => ['REGISTER_SONET_EVENT' => 'Y']], JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
]);
$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$data = is_string($response) ? json_decode($response, true) : null;
if ($status !== 200 || empty($data['result'])) {
    error_log('lead.php: Битрикс24 ответил ' . $status . ' ' . substr((string) $response, 0, 300));
    reply(502, ['ok' => false, 'error' => 'crm']);
}

try {
    recordEvent('lead', (int) $data['result']);
} catch (Throwable $e) {
    error_log('stats: lead tracking failed');
}

reply(200, ['ok' => true, 'created' => true]);
