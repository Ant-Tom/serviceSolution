<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require_once __DIR__ . '/stats.php';

function updateDeals(PDO $db, callable $fetch): void
{
    $ids = $db->query("SELECT DISTINCT lead FROM events WHERE lead > 0")->fetchAll(PDO::FETCH_COLUMN);
    $save = $db->prepare('INSERT OR REPLACE INTO deals VALUES(?,?,?,?)');
    foreach (array_chunk($ids, 50) as $chunk) {
        $start = 0;
        $rows = [];
        do {
            $data = $fetch(['filter' => ['@LEAD_ID' => $chunk], 'select' => ['ID','LEAD_ID','STAGE_ID','STAGE_SEMANTIC_ID'],
                'order' => ['ID' => 'ASC'], 'start' => $start]);
            if (!is_array($data['result'] ?? null)) throw new RuntimeException('CRM: проверить права чтения сделок');
            foreach ($data['result'] as $row) {
                if (!isset($row['ID'], $row['LEAD_ID'], $row['STAGE_ID'], $row['STAGE_SEMANTIC_ID'])
                    || !in_array($row['LEAD_ID'], $chunk)) throw new RuntimeException('CRM: неожиданные поля сделки');
                $rows[] = [$row['ID'], $row['LEAD_ID'], $row['STAGE_ID'], $row['STAGE_SEMANTIC_ID']];
            }
            $start = $data['next'] ?? null;
        } while ($start !== null);
        $db->beginTransaction();
        $db->exec('DELETE FROM deals WHERE lead IN (' . implode(',', array_map('intval', $chunk)) . ')');
        foreach ($rows as $row) $save->execute($row);
        $db->commit();
    }
}

function report(PDO $db): array
{
    return $db->query("SELECT date(first_seen,'unixepoch','+3 hours') day, source, landing,
        COUNT(DISTINCT visit) visits,
        COUNT(DISTINCT CASE WHEN page LIKE '/solutions/%/' THEN visit END) services,
        COUNT(DISTINCT CASE WHEN page LIKE '/projects/%/' THEN visit END) projects,
        COUNT(DISTINCT CASE WHEN event='cta' THEN visit END) cta,
        COUNT(DISTINCT CASE WHEN event='phone' THEN visit END) phone,
        COUNT(DISTINCT CASE WHEN event='email' THEN visit END) email,
        COUNT(DISTINCT CASE WHEN event='start' THEN visit END) started,
        COUNT(DISTINCT CASE WHEN event='submit' THEN visit END) submitted,
        COUNT(DISTINCT CASE WHEN event='invalid' THEN visit END) invalid,
        COUNT(DISTINCT CASE WHEN event='failure' THEN visit END) failed,
        COUNT(DISTINCT NULLIF(events.lead,0)) leads, COUNT(DISTINCT deals.id) deals,
        COUNT(DISTINCT CASE WHEN outcome='S' THEN deals.id END) won,
        COUNT(DISTINCT CASE WHEN outcome='F' THEN deals.id END) lost
        FROM events JOIN (SELECT visit, MIN(created) first_seen FROM events GROUP BY visit) USING (visit)
        LEFT JOIN deals ON deals.lead=events.lead
        GROUP BY day,source,landing ORDER BY day DESC")->fetchAll(PDO::FETCH_ASSOC);
}

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') !== __FILE__) return;
$db = statsDb();
if (($argv[1] ?? '') === 'sync') {
    $config = require dirname(__DIR__) . '/lead-config.php';
    $url = rtrim($config['bitrix24_webhook'], '/') . '/crm.deal.list.json';
    updateDeals($db, static function ($payload) use ($url) {
        usleep(550000);
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode($payload),
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15]);
        $result = curl_exec($ch);
        if (curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) throw new RuntimeException('CRM: ошибка синхронизации');
        return json_decode($result, true);
    });
}
$rows = report($db);
if ($rows) fputcsv(STDOUT, array_keys($rows[0]), ',', '"', '');
foreach ($rows as $row) {
    if (preg_match('/^\s*[-+=@]/u', $row['source'])) $row['source'] = "'" . $row['source'];
    fputcsv(STDOUT, $row, ',', '"', '');
}
