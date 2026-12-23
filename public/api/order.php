<?php
require __DIR__ . '/lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    jsonOut(405, ['ok' => false, 'message' => 'Không tìm thấy']);
}

$body = readJsonBody(200000);
$name = trim(cleanText($body['name'] ?? '', 80));
$phone = trim(cleanText($body['phone'] ?? '', 20));
$address = trim(cleanText($body['address'] ?? '', 300));
$note = trim(cleanText($body['note'] ?? '', 500));
if ($name === '') {
    jsonOut(400, ['ok' => false, 'message' => 'Vui lòng nhập họ tên']);
}
if ($phone === '') {
    jsonOut(400, ['ok' => false, 'message' => 'Vui lòng nhập số điện thoại']);
}
if ($address === '') {
    jsonOut(400, ['ok' => false, 'message' => 'Vui lòng nhập địa chỉ nhận hàng']);
}

$items = $body['items'] ?? [];
if (!is_array($items) || !$items || count($items) > 30) {
    jsonOut(400, ['ok' => false, 'message' => 'Giỏ hàng không hợp lệ']);
}

$catalog = readCatalog();
$lines = [];
foreach ($items as $item) {
    $id = trim(cleanText($item['id'] ?? '', 120));
    $qty = (int) ($item['qty'] ?? 0);
    $product = null;
    foreach ($catalog as $row) {
        if (($row['id'] ?? '') === $id) {
            $product = $row;
            break;
        }
    }
    if (!$product || !empty($product['hidden'])) {
        jsonOut(400, ['ok' => false, 'message' => 'Sản phẩm không còn trên website']);
    }
    $price = normalizePrice($product['price'] ?? 0);
    if ($price <= 0) {
        jsonOut(400, ['ok' => false, 'message' => 'Sản phẩm chưa có giá bán nên chưa đặt hàng được']);
    }
    if ($qty < 1 || $qty > 99) {
        jsonOut(400, ['ok' => false, 'message' => 'Số lượng không hợp lệ']);
    }
    $lines[] = [
        'id' => $id,
        'name' => $product['name'],
        'price' => $price,
        'qty' => $qty,
    ];
}

$subtotal = 0;
foreach ($lines as $line) {
    $subtotal += $line['price'] * $line['qty'];
}
$freeShip = $subtotal >= 1000000;
$order = [
    'code' => 'OD' . substr((string) time(), -8),
    'createdAt' => gmdate('c'),
    'name' => $name,
    'phone' => $phone,
    'address' => $address,
    'note' => $note,
    'payment' => 'cod',
    'items' => $lines,
    'subtotal' => $subtotal,
    'shipping' => 0,
    'shippingNote' => $freeShip ? 'Miễn phí' : 'Chờ xác nhận',
    'status' => 'new',
    'total' => $subtotal,
];

$file = siteRoot() . '/data/orders.json';
$orders = [];
if (is_file($file)) {
    $decoded = json_decode((string) file_get_contents($file), true);
    if (is_array($decoded)) {
        $orders = $decoded;
    }
}
array_unshift($orders, $order);
$orders = array_slice($orders, 0, 500);
$tmp = $file . '.tmp';
if (file_put_contents($tmp, json_encode($orders, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX) === false || !rename($tmp, $file)) {
    jsonOut(500, ['ok' => false, 'message' => 'Không lưu được đơn hàng']);
}

jsonOut(200, ['ok' => true, 'code' => $order['code'], 'total' => $order['total'], 'shippingNote' => $order['shippingNote']]);
