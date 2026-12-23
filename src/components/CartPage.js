import { formatPrice, getProductById, hasPrice } from '../data/products.js';
import { readCart } from '../data/cart.js';

const FREE_SHIP_FROM = 1000000;
const SHIPPING_CONFIRM = 'Chờ xác nhận';

export function shippingLabel(subtotal) {
  return Number(subtotal) >= FREE_SHIP_FROM ? 'Miễn phí' : SHIPPING_CONFIRM;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function cartLines() {
  return readCart()
    .map((item) => {
      const product = getProductById(item.id);
      if (!product || !hasPrice(product)) return null;
      return {
        id: product.id,
        cat: product.cat,
        name: product.name,
        image: product.images?.[0] || '',
        price: Number(product.price) || 0,
        qty: item.qty,
      };
    })
    .filter(Boolean);
}

export function blockedCartCount() {
  const sellable = new Set(cartLines().map((line) => line.id));
  return readCart().filter((item) => !sellable.has(item.id)).length;
}

function blockedCartNote() {
  return blockedCartCount()
    ? '<p class="shop-note">Có sản phẩm chưa có giá bán hoặc không còn trên website nên chưa đặt hàng được.</p>'
    : '';
}

export function cartTotals(lines = cartLines()) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shipping = shippingLabel(subtotal);
  return { subtotal, shipping, freeShip: subtotal >= FREE_SHIP_FROM, total: subtotal };
}

export function renderCartPage() {
  const lines = cartLines();
  const totals = cartTotals(lines);
  return `
    <section class="shop-page" id="cart-page">
      <div class="shop-container">
        <nav class="shop-crumb" aria-label="Breadcrumb">
          <a href="/">Trang chủ</a>
          <span>›</span>
          <span>Giỏ hàng</span>
        </nav>
        <h1>Giỏ hàng</h1>
        ${lines.length ? `
          <div class="shop-layout">
            <div class="shop-lines">
              ${lines.map((line) => `
                <article class="shop-line" data-cart-id="${escapeHtml(line.id)}">
                  <a class="shop-line-thumb" href="/san-pham/${escapeHtml(line.cat)}/${escapeHtml(line.id)}">
                    ${line.image ? `<img src="${escapeHtml(line.image)}" alt="">` : '<span>ONDATA</span>'}
                  </a>
                  <div class="shop-line-info">
                    <a href="/san-pham/${escapeHtml(line.cat)}/${escapeHtml(line.id)}">${escapeHtml(line.name)}</a>
                    <p>${formatPrice(line.price)}</p>
                    <div class="shop-qty">
                      <button type="button" data-qty-minus="${escapeHtml(line.id)}" aria-label="Giảm số lượng">−</button>
                      <input type="number" min="1" max="99" value="${line.qty}" data-qty-input="${escapeHtml(line.id)}" aria-label="Số lượng">
                      <button type="button" data-qty-plus="${escapeHtml(line.id)}" aria-label="Tăng số lượng">+</button>
                    </div>
                  </div>
                  <div class="shop-line-side">
                    <strong>${formatPrice(line.price * line.qty)}</strong>
                    <button type="button" data-remove-cart="${escapeHtml(line.id)}">Xóa</button>
                  </div>
                </article>
              `).join('')}
            </div>
            <aside class="shop-summary">
              <h2>Tóm tắt</h2>
              <p><span>Tạm tính</span><strong>${formatPrice(totals.subtotal)}</strong></p>
              <p class="shop-shipping"><span>Phí giao hàng</span><strong>${totals.shipping}</strong></p>
              <p class="shop-summary-total"><span>Tổng cộng</span><strong>${formatPrice(totals.total)}</strong></p>
              ${totals.freeShip ? '' : '<p class="shop-note">Tổng cộng chưa gồm phí giao hàng.</p>'}
              <a class="shop-primary" href="/dat-hang">Đặt hàng</a>
              <a class="shop-secondary" href="/san-pham/all">Tiếp tục mua</a>
            </aside>
          </div>
        ` : `
          <div class="shop-empty">
            <p>${blockedCartCount() ? 'Sản phẩm trong giỏ chưa có giá bán nên chưa đặt hàng được.' : 'Giỏ hàng đang trống.'}</p>
            ${blockedCartNote()}
            <a class="shop-primary" href="/san-pham/all">Xem sản phẩm</a>
          </div>
        `}
      </div>
    </section>
  `;
}

export function renderCheckoutPage() {
  const lines = cartLines();
  const totals = cartTotals(lines);
  if (!lines.length) {
    return `
      <section class="shop-page">
        <div class="shop-container">
          <div class="shop-empty">
            <h1>Đặt hàng</h1>
            <p>${blockedCartCount() ? 'Sản phẩm trong giỏ chưa có giá bán nên chưa đặt hàng được.' : 'Giỏ hàng đang trống nên chưa thể đặt hàng.'}</p>
            ${blockedCartNote()}
            <a class="shop-primary" href="/san-pham/all">Xem sản phẩm</a>
          </div>
        </div>
      </section>
    `;
  }
  return `
    <section class="shop-page" id="checkout-page">
      <div class="shop-container">
        <nav class="shop-crumb" aria-label="Breadcrumb">
          <a href="/">Trang chủ</a>
          <span>›</span>
          <a href="/gio-hang">Giỏ hàng</a>
          <span>›</span>
          <span>Đặt hàng</span>
        </nav>
        <h1>Đặt hàng trực tuyến</h1>
        <div class="shop-layout">
          <form class="shop-form" id="checkout-form">
            <p class="shop-note">Các mục có dấu * là bắt buộc.</p>
            <label>
              <span>Họ và tên <abbr class="shop-required" title="Bắt buộc">*</abbr></span>
              <input name="name" required maxlength="80" autocomplete="name" placeholder="Nguyễn Văn A" aria-required="true">
            </label>
            <label>
              <span>Số điện thoại <abbr class="shop-required" title="Bắt buộc">*</abbr></span>
              <input name="phone" required maxlength="15" inputmode="tel" autocomplete="tel" placeholder="0916 666 804" aria-required="true">
            </label>
            <label>
              <span>Địa chỉ nhận hàng <abbr class="shop-required" title="Bắt buộc">*</abbr></span>
              <textarea name="address" required maxlength="300" rows="3" placeholder="Số nhà, đường, phường, tỉnh/thành" aria-required="true"></textarea>
            </label>
            <label>
              <span>Ghi chú</span>
              <textarea name="note" maxlength="500" rows="3" placeholder="Giờ nhận hàng, xuất hóa đơn..."></textarea>
            </label>
            <p class="shop-form-error" id="checkout-error" hidden></p>
            <button class="shop-primary" type="submit" disabled>Đặt hàng</button>
          </form>
          <aside class="shop-summary">
            <h2>Đơn hàng</h2>
            ${lines.map((line) => `
              <p class="shop-summary-line">
                <span>${escapeHtml(line.name)} × ${line.qty}</span>
                <strong>${formatPrice(line.price * line.qty)}</strong>
              </p>
            `).join('')}
            <p><span>Tạm tính</span><strong>${formatPrice(totals.subtotal)}</strong></p>
            <p class="shop-shipping"><span>Phí giao hàng</span><strong>${totals.shipping}</strong></p>
            <p class="shop-summary-total"><span>Tổng cộng</span><strong>${formatPrice(totals.total)}</strong></p>
            ${totals.freeShip ? '' : '<p class="shop-note">Tổng cộng chưa gồm phí giao hàng.</p>'}
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function renderOrderSuccess(order) {
  return `
    <section class="shop-page">
      <div class="shop-container">
        <div class="shop-empty">
          <h1>Đã nhận đơn hàng</h1>
          <p>Mã đơn <strong>${escapeHtml(order.code)}</strong>. Ondata sẽ gọi lại để xác nhận.</p>
          <p>Tổng cộng: <strong>${formatPrice(order.total)}</strong></p>
          <p>Phí giao hàng: <strong>${escapeHtml(order.shippingNote || shippingLabel(order.total))}</strong></p>
          <a class="shop-primary" href="/">Về trang chủ</a>
        </div>
      </div>
    </section>
  `;
}
