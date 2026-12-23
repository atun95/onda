const CART_KEY = 'ondata-cart';

function readRaw() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => ({
        id: String(item?.id || ''),
        qty: Math.min(99, Math.max(1, Math.round(Number(item?.qty) || 1))),
      }))
      .filter((item) => item.id);
  } catch {
    return [];
  }
}

function writeRaw(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function readCart() {
  return readRaw();
}

export function cartCount() {
  return readRaw().reduce((sum, item) => sum + item.qty, 0);
}

export function addToCart(id, qty = 1) {
  const productId = String(id || '');
  const amount = Math.min(99, Math.max(1, Math.round(Number(qty) || 1)));
  if (!productId) return readRaw();
  const items = readRaw();
  const existing = items.find((item) => item.id === productId);
  if (existing) existing.qty = Math.min(99, existing.qty + amount);
  else items.push({ id: productId, qty: amount });
  writeRaw(items);
  return items;
}

export function setCartQty(id, qty) {
  const amount = Math.round(Number(qty) || 0);
  const items = readRaw()
    .map((item) => (item.id === id ? { ...item, qty: Math.min(99, amount) } : item))
    .filter((item) => item.qty > 0);
  writeRaw(items);
  return items;
}

export function removeFromCart(id) {
  const items = readRaw().filter((item) => item.id !== id);
  writeRaw(items);
  return items;
}

export function clearCart() {
  writeRaw([]);
}
