<?php
require __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    jsonOut(405, ['ok' => false, 'message' => 'Không tìm thấy']);
}

requireAuth();

$apiDir = __DIR__;
$here = dirname($apiDir);
$liveRoot = $here;
if (in_array(basename($here), ['dist', 'public'], true)) {
    $parent = dirname($here);
    if (is_dir($parent . '/api') && is_dir($parent . '/data')) {
        $liveRoot = $parent;
    }
}

$apiTarget = $liveRoot . '/api';
$dataTarget = $liveRoot . '/data';
if (!is_dir($apiTarget) && !mkdir($apiTarget, 0775, true) && !is_dir($apiTarget)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không tạo được thư mục api trên hosting']);
}
if (!is_dir($dataTarget) && !mkdir($dataTarget, 0775, true) && !is_dir($dataTarget)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không tạo được thư mục data trên hosting']);
}

$copied = [];
foreach (['lib.php', 'login.php', 'session.php', 'catalog.php', 'upload.php', 'order.php', 'orders.php', 'publish.php', '.htaccess'] as $file) {
    $from = $apiDir . '/' . $file;
    $to = $apiTarget . '/' . $file;
    if (!is_file($from)) {
        jsonOut(500, ['ok' => false, 'message' => 'Thiếu file ' . $file]);
    }
    if (realpath($from) !== realpath($to) && !copy($from, $to)) {
        jsonOut(500, ['ok' => false, 'message' => 'Không chép được ' . $file]);
    }
    $copied[] = 'api/' . $file;
}

$htaccessFrom = $here . '/data/.htaccess';
$htaccessTo = $dataTarget . '/.htaccess';
if (is_file($htaccessFrom) && realpath($htaccessFrom) !== realpath($htaccessTo) && !copy($htaccessFrom, $htaccessTo)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không chép được data/.htaccess']);
}

$rootHtaccessFrom = $here . '/.htaccess';
$rootHtaccessTo = $liveRoot . '/.htaccess';
if (is_file($rootHtaccessFrom) && realpath($rootHtaccessFrom) !== realpath($rootHtaccessTo) && !copy($rootHtaccessFrom, $rootHtaccessTo)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không chép được .htaccess']);
}

$indexFrom = $here . '/index.html';
$indexTo = $liveRoot . '/index.html';
if (is_file($indexFrom) && realpath($indexFrom) !== realpath($indexTo) && !copy($indexFrom, $indexTo)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không chép được index.html']);
}

$assetsFrom = $here . '/assets';
$assetsTo = $liveRoot . '/assets';
if (is_dir($assetsFrom) && realpath($assetsFrom) !== realpath($assetsTo)) {
    if (!is_dir($assetsTo) && !mkdir($assetsTo, 0775, true) && !is_dir($assetsTo)) {
        jsonOut(500, ['ok' => false, 'message' => 'Không tạo được thư mục assets trên hosting']);
    }
    foreach (scandir($assetsFrom) ?: [] as $file) {
        if ($file === '.' || $file === '..') {
            continue;
        }
        $from = $assetsFrom . '/' . $file;
        $to = $assetsTo . '/' . $file;
        if (is_file($from) && !copy($from, $to)) {
            jsonOut(500, ['ok' => false, 'message' => 'Không chép được assets/' . $file]);
        }
    }
}

$sourceCatalog = $here . '/data/catalog.json';
$liveCatalog = $dataTarget . '/catalog.json';
$sourceRows = is_file($sourceCatalog) ? json_decode((string) file_get_contents($sourceCatalog), true) : [];
$liveRows = is_file($liveCatalog) ? json_decode((string) file_get_contents($liveCatalog), true) : [];
if (!is_array($sourceRows)) {
    $sourceRows = [];
}
if (!is_array($liveRows) || !$liveRows) {
    $liveRows = $sourceRows;
}

$prices = [];
foreach ($sourceRows as $row) {
    if (!is_array($row) || empty($row['id'])) {
        continue;
    }
    $prices[$row['id']] = normalizePrice($row['price'] ?? 0);
}

foreach ($liveRows as &$row) {
    if (!is_array($row)) {
        continue;
    }
    $id = $row['id'] ?? '';
    if ($id !== '' && array_key_exists($id, $prices)) {
        $row['price'] = $prices[$id];
    } elseif (!isset($row['price'])) {
        $row['price'] = 0;
    }
}
unset($row);

$tmp = $liveCatalog . '.tmp';
$json = json_encode(array_values($liveRows), JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
if ($json === false || file_put_contents($tmp, $json, LOCK_EX) === false || !rename($tmp, $liveCatalog)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không cập nhật được giá sản phẩm']);
}

$ordersFile = $dataTarget . '/orders.json';
if (!is_file($ordersFile) && file_put_contents($ordersFile, "[]\n", LOCK_EX) === false) {
    jsonOut(500, ['ok' => false, 'message' => 'Không tạo được file đơn hàng']);
}

jsonOut(200, [
    'ok' => true,
    'copied' => $copied,
    'products' => count($liveRows),
]);
