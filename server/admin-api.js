import fs from 'fs';
import path from 'path';
import { createHash, randomBytes, timingSafeEqual } from 'crypto';
import { ADMIN_PASSWORD, ADMIN_USER } from './auth.js';

const CATS = new Set(['aio', 'monitor', 'keyboard', 'mouse', 'ram', 'accessories']);
const tokens = new Set();

function digest(value) {
  return createHash('sha256').update(String(value)).digest();
}

function safeEqual(a, b) {
  return timingSafeEqual(digest(a), digest(b));
}

function catalogPath(root) {
  return path.join(root, 'public', 'data', 'catalog.json');
}

function readCatalog(root) {
  const file = catalogPath(root);
  if (!fs.existsSync(file)) return [];
  const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
  return Array.isArray(rows) ? rows : [];
}

function writeCatalog(root, rows) {
  const file = catalogPath(root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(rows, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function readBody(req, limit = 5_000_000) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('Dữ liệu quá lớn'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function saveUploadedImage(root, dataUrl) {
  const match = String(dataUrl || '').match(/^data:(image\/(?:jpeg|png|webp|gif));base64,([a-z0-9+/=\r\n]+)$/i);
  if (!match) throw new Error('Chỉ nhận ảnh JPG, PNG, WEBP hoặc GIF');
  const mime = match[1].toLowerCase();
  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length || buffer.length > 8_000_000) throw new Error('Mỗi ảnh tối đa 8MB');
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[mime];
  const dir = path.join(root, 'public', 'images', 'products');
  fs.mkdirSync(dir, { recursive: true });
  const filename = `${Date.now()}-${randomBytes(4).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(dir, filename), buffer);
  return `/images/products/${filename}`;
}

function tokenFrom(req) {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : '';
}

function cleanText(value, max) {
  return String(value || '').slice(0, max);
}

function normalizePrice(value) {
  const amount = Math.round(Number(value) || 0);
  if (!Number.isFinite(amount) || amount < 0 || amount > 500000000) return 0;
  return amount;
}

function ordersPath(root) {
  return path.join(root, 'public', 'data', 'orders.json');
}

function readOrders(root) {
  const file = ordersPath(root);
  if (!fs.existsSync(file)) return [];
  try {
    const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

function writeOrders(root, orders) {
  const file = ordersPath(root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(orders, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

function placeOrder(root, body) {
  const name = cleanText(body.name, 80).trim();
  const phone = cleanText(body.phone, 20).trim();
  const address = cleanText(body.address, 300).trim();
  const note = cleanText(body.note, 500).trim();
  if (!name) throw new Error('Vui lòng nhập họ tên');
  if (!phone) throw new Error('Vui lòng nhập số điện thoại');
  if (!address) throw new Error('Vui lòng nhập địa chỉ nhận hàng');
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length || items.length > 30) throw new Error('Giỏ hàng không hợp lệ');
  const catalog = readCatalog(root);
  const lines = items.map((item) => {
    const id = cleanText(item?.id, 120).trim();
    const qty = Math.round(Number(item?.qty) || 0);
    const product = catalog.find((row) => row.id === id);
    if (!product || product.hidden) throw new Error('Sản phẩm không còn trên website');
    const price = normalizePrice(product.price);
    if (price <= 0) throw new Error('Sản phẩm chưa có giá bán nên chưa đặt hàng được');
    if (qty < 1 || qty > 99) throw new Error('Số lượng không hợp lệ');
    return { id, name: product.name, price, qty };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const freeShip = subtotal >= 1000000;
  const order = {
    code: `OD${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
    name,
    phone,
    address,
    note,
    payment: 'cod',
    items: lines,
    subtotal,
    shipping: 0,
    shippingNote: freeShip ? 'Miễn phí' : 'Chờ xác nhận',
    status: 'new',
    total: subtotal,
  };
  const orders = readOrders(root);
  orders.unshift(order);
  writeOrders(root, orders.slice(0, 500));
  return order;
}

function validateRows(rows) {
  if (!Array.isArray(rows) || rows.length > 500) return 'Danh sách sản phẩm không hợp lệ';
  for (const row of rows) {
    if (!row || typeof row !== 'object') return 'Sản phẩm không hợp lệ';
    if (!CATS.has(row.category)) return 'Danh mục không hợp lệ';
    if (!cleanText(row.name, 300).trim()) return 'Tên sản phẩm không được để trống';
    if (!Array.isArray(row.images) || row.images.length > 12) return 'Link ảnh không hợp lệ';
  }
  return '';
}

export function createAdminApi(root) {
  return async function adminApi(req, res, next) {
    const url = (req.url || '').split('?')[0];
    const login = url === '/api/login.php' || url === '/api/admin/login';
    const session = url === '/api/session.php' || url === '/api/admin/session';
    const upload = url === '/api/upload.php' || url === '/api/admin/upload';
    const catalog = url === '/api/catalog.php' || url === '/api/admin/catalog';
    const order = url === '/api/order.php' || url === '/api/admin/order';
    const orders = url === '/api/orders.php' || url === '/api/admin/orders';
    if (url === '/data/orders.json' || url === '/data/.sessions.json') {
      return send(res, 404, { ok: false, message: 'Không tìm thấy' });
    }
    if (!login && !session && !upload && !catalog && !order && !orders) return next();

    try {
      if (req.method === 'POST' && login) {
        const body = JSON.parse((await readBody(req)) || '{}');
        if (!safeEqual(body.username || '', ADMIN_USER) || !safeEqual(body.password || '', ADMIN_PASSWORD)) {
          return send(res, 401, { ok: false, message: 'Sai tài khoản hoặc mật khẩu' });
        }
        const token = randomBytes(24).toString('hex');
        tokens.add(token);
        return send(res, 200, { ok: true, token });
      }

      if (req.method === 'GET' && session) {
        return send(res, tokens.has(tokenFrom(req)) ? 200 : 401, { ok: tokens.has(tokenFrom(req)) });
      }

      if (req.method === 'POST' && upload) {
        if (!tokens.has(tokenFrom(req))) {
          return send(res, 401, { ok: false, message: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.' });
        }
        const body = JSON.parse((await readBody(req, 12_000_000)) || '{}');
        const image = saveUploadedImage(root, body.dataUrl);
        return send(res, 200, { ok: true, image });
      }

      if ((req.method === 'POST' || req.method === 'PUT') && catalog) {
        if (!tokens.has(tokenFrom(req))) {
          return send(res, 401, { ok: false, message: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.' });
        }
        const body = JSON.parse((await readBody(req)) || '{}');
        const error = validateRows(body.rows);
        if (error) return send(res, 400, { ok: false, message: error });
        const rows = body.rows.map((row) => ({
          id: cleanText(row.id, 120).trim(),
          stt: Number(row.stt) || 0,
          category: row.category,
          name: cleanText(row.name, 300).trim(),
          specs: cleanText(row.specs, 20000),
          notes: cleanText(row.notes, 20000),
          shortDesc: cleanText(row.shortDesc, 5000),
          detail: cleanText(row.detail, 100000),
          images: row.images.map((image) => cleanText(image, 500).trim()).filter(Boolean).slice(0, 12),
          hidden: Boolean(row.hidden),
          price: normalizePrice(row.price),
        }));
        writeCatalog(root, rows);
        return send(res, 200, { ok: true, rows });
      }

      if (req.method === 'POST' && order) {
        const body = JSON.parse((await readBody(req, 200000)) || '{}');
        try {
          const saved = placeOrder(root, body);
          return send(res, 200, { ok: true, code: saved.code, total: saved.total, shippingNote: saved.shippingNote });
        } catch (error) {
          return send(res, 400, { ok: false, message: error.message || 'Không đặt được hàng' });
        }
      }

      if (req.method === 'GET' && orders) {
        if (!tokens.has(tokenFrom(req))) {
          return send(res, 401, { ok: false, message: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.' });
        }
        return send(res, 200, { ok: true, orders: readOrders(root) });
      }

      if (req.method === 'POST' && orders) {
        if (!tokens.has(tokenFrom(req))) {
          return send(res, 401, { ok: false, message: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.' });
        }
        const body = JSON.parse((await readBody(req, 20000)) || '{}');
        const code = cleanText(body.code, 40).trim();
        const status = body.status === 'done' ? 'done' : body.status === 'new' ? 'new' : '';
        if (!code || !status) return send(res, 400, { ok: false, message: 'Đơn hàng không hợp lệ' });
        const list = readOrders(root);
        const target = list.find((item) => item.code === code);
        if (!target) return send(res, 404, { ok: false, message: 'Không tìm thấy đơn hàng' });
        target.status = status;
        writeOrders(root, list);
        return send(res, 200, { ok: true, orders: list });
      }

      return send(res, 404, { ok: false, message: 'Không tìm thấy' });
    } catch (error) {
      return send(res, 500, { ok: false, message: error.message || 'Không lưu được sản phẩm' });
    }
  };
}

export function readPublicCatalog(root) {
  return readCatalog(root);
}
