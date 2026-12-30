<?php
declare(strict_types=1);

// База и настройки лежат вне public_html.
function statsDb(): PDO
{
    $path = dirname(__DIR__) . '/site-stats.sqlite';
    $db = new PDO('sqlite:' . $path, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    chmod($path, 0600);
    $db->exec('PRAGMA busy_timeout=150');
    $db->exec('CREATE TABLE IF NOT EXISTS events (
        visit TEXT, event TEXT, page TEXT, landing TEXT, source TEXT,
        created INTEGER, lead INTEGER, PRIMARY KEY (visit,event,page,lead)
    )');
    $db->exec('CREATE TABLE IF NOT EXISTS deals (id INTEGER PRIMARY KEY, lead INTEGER, stage TEXT, outcome TEXT)');
    $db->exec('CREATE INDEX IF NOT EXISTS events_created ON events(created)');
    $db->exec('CREATE INDEX IF NOT EXISTS events_lead ON events(lead)');
    $db->exec('DELETE FROM events WHERE created < ' . (time() - 90 * 86400));
    if ($db->query('SELECT changes()')->fetchColumn()) {
        $db->exec('DELETE FROM deals WHERE lead NOT IN (SELECT lead FROM events)');
    }
    return $db;
}

function campaignFields(): array
{
    $result = [];
    if (!preg_match('/^[a-f0-9]{32}$/D', (string) ($_POST['visit'] ?? ''))) return [];
    foreach (['source','medium','campaign','term','content'] as $name) {
        $value = $_POST['utm_' . $name] ?? '';
        if (is_string($value) && preg_match('/^[\p{L}\p{N}_. -]{1,80}$/uD', $value)) {
            $result['UTM_' . strtoupper($name)] = $value;
        }
    }
    return $result;
}

function recordEvent(string $event, int $lead = 0): void
{
    $id = $_POST['visit'] ?? '';
    if (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id)) return;
    $page = $_POST[$lead ? 'source' : 'page'] ?? '';
    $landing = $_POST['landing'] ?? '';
    $pages = json_decode(file_get_contents(__DIR__ . '/lead-options.json'), true)['sources'];
    if (!isset($pages[$page], $pages[$landing])) return;
    $db = statsDb();
    $db->prepare('INSERT OR IGNORE INTO events VALUES(?,?,?,?,?,?,?)')
        ->execute([$id, $event, $page, $landing, campaignFields()['UTM_SOURCE'] ?? '', time(), $lead]);
}

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    header('Cache-Control: no-store');
    $event = $_POST['event'] ?? '';
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST'
        || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') !== 'same-origin'
        || (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 4096
        || !in_array($event, ['page','cta','phone','email','start','submit','invalid','failure'], true)) {
        http_response_code(400);
        exit;
    }
    try {
        recordEvent($event);
        http_response_code(204);
    } catch (Throwable $e) {
        error_log('stats: write failed');
        http_response_code(503);
    }
}
