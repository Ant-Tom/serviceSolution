<?php
declare(strict_types=1);
require __DIR__ . '/../hosting/funnel.php';

$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$db->exec('CREATE TABLE events (visit TEXT, event TEXT, page TEXT, landing TEXT, source TEXT, created INTEGER, lead INTEGER)');
$db->exec('CREATE TABLE deals (id INTEGER PRIMARY KEY, lead INTEGER, stage TEXT, outcome TEXT)');
$record = $db->prepare("INSERT INTO events VALUES ('visit', ?, '/solutions/skud/', '/', 'direct', ?, ?)");
foreach (['page','page','start','submit','invalid','submit','lead'] as $index => $event) {
    $record->execute([$event, 75599 + $index, $event === 'lead' ? 42 : 0]);
}
foreach (['P','S','S'] as $status) {
    updateDeals($db, static function ($payload) use ($status) {
        if ($payload['filter']['@LEAD_ID'] !== [42]) throw new RuntimeException('Unexpected leads');
        return ['result' => [['ID' => 22, 'LEAD_ID' => 42, 'STAGE_ID' => 'TEST', 'STAGE_SEMANTIC_ID' => $status]]];
    });
    $rows = report($db);
    if (count($rows) !== 1) throw new RuntimeException('Visit split at midnight');
    foreach (['visits','services','started','submitted','invalid','leads','deals'] as $column) {
        if ((int) $rows[0][$column] !== 1) throw new RuntimeException($column);
    }
    if ((int) $rows[0]['won'] !== (int) ($status === 'S')) throw new RuntimeException('Wrong outcome');
}
echo "OK\n";
