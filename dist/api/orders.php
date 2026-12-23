<?php
require __DIR__ . '/lib.php';

requireAuth();
$file = siteRoot() . '/data/orders.json';
$orders = [];
if (is_file($file)) {
    $decoded = json_decode((string) file_get_contents($file), true);
    if (is_array($decoded)) {
        $orders = $decoded;
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method === 'GET') {
    jsonOut(200, ['ok' => true, 'orders' => $orders]);
}

if ($method !== 'POST') {
    jsonOut(405, ['ok' => false, 'message' => 'Không tìm thấy']);
}

$body = readJsonBody(20000);
$code = trim(cleanText($body['code'] ?? '', 40));
$status = ($body['status'] ?? '') === 'done' ? 'done' : (($body['status'] ?? '') === 'new' ? 'new' : '');
if ($code === '' || $status === '') {
    jsonOut(400, ['ok' => false, 'message' => 'Đơn hàng không hợp lệ']);
}

$found = false;
foreach ($orders as &$order) {
    if (($order['code'] ?? '') === $code) {
        $order['status'] = $status;
        $found = true;
        break;
    }
}
unset($order);

if (!$found) {
    jsonOut(404, ['ok' => false, 'message' => 'Không tìm thấy đơn hàng']);
}

$tmp = $file . '.tmp';
if (file_put_contents($tmp, json_encode($orders, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX) === false || !rename($tmp, $file)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không lưu được đơn hàng']);
}

jsonOut(200, ['ok' => true, 'orders' => $orders]);
