export function renderFooter() {
  return `
    <footer class="footer" id="footer">
      <div class="container">
        <div class="footer-main-grid">
          <!-- Col 1: Brand -->
          <div class="footer-col-brand">
            <a href="/" class="footer-brand-logo">
              <img src="/logo tach nen.png" alt="ONDATA" class="footer-logo-img" style="height: 34px; width: auto; filter: brightness(0) invert(1); margin-bottom: 14px;" />
            </a>
            <div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.84rem; color: #b5c2b6; line-height: 1.55;">
              <p style="color: #e2e8f0; font-weight: 600;">Công Ty TNHH Máy Tính Xin Chen GPKD số 0319656332 do Sở Tài Chính Thành Phố Hồ Chí Minh cấp ngày 29/07/2026</p>
              <p>Địa chỉ trụ sở: 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam</p>
              <p>Số điện thoại: <a href="tel:0867036698" style="color: #a8bb68; font-weight: 600;">0867036698</a></p>
              <p>Email: <a href="mailto:nchieu@xinchen.vn" style="color: #a8bb68;">nchieu@xinchen.vn</a></p>
            </div>
          </div>

          <!-- Col 2: Sản phẩm -->
          <div class="footer-col-nav">
            <h4 class="footer-col-heading">Sản phẩm</h4>
            <ul class="footer-link-list">
              <li><a href="/san-pham/aio">Máy tính All-in-one</a></li>
              <li><a href="/san-pham/monitor">Màn hình</a></li>
              <li><a href="/san-pham/keyboard">Bàn phím</a></li>
              <li><a href="/san-pham/mouse">Chuột</a></li>
              <li><a href="/san-pham/ram">RAM</a></li>
              <li><a href="/san-pham/accessories">Phụ kiện</a></li>
            </ul>
          </div>

          <!-- Col 3: Hỗ trợ khách hàng -->
          <div class="footer-col-nav">
            <h4 class="footer-col-heading">Hỗ trợ khách hàng</h4>
            <ul class="footer-link-list">
              <li><a href="/ho-tro/warranty">Chính sách bảo hành</a></li>
              <li><a href="/ho-tro/returns">Đổi trả - Hoàn tiền</a></li>
              <li><a href="/ho-tro/guide">Hướng dẫn mua hàng</a></li>
              <li><a href="/ho-tro/tech">Hỗ trợ kỹ thuật</a></li>
              <li><a href="/ho-tro/faq">FAQ</a></li>
            </ul>
          </div>

          <!-- Col 4: Chính sách -->
          <div class="footer-col-nav footer-col-policy">
            <h4 class="footer-col-heading">Chính sách</h4>
            <ul class="footer-link-list">
              <li><a href="/ho-tro/bao-mat">Chính sách bảo mật</a></li>
              <li><a href="/ho-tro/khieu-nai">Chính sách xử lý khiếu nại</a></li>
              <li><a href="/ho-tro/chinh-sach-gia">Chính sách giá</a></li>
              <li><a href="/ho-tro/thanh-toan">Chính sách thanh toán</a></li>
              <li><a href="/ho-tro/doi-tra">Chính sách đổi trả và hoàn tiền</a></li>
              <li><a href="/ho-tro/van-chuyen">Chính sách vận chuyển</a></li>
              <li><a href="/ho-tro/quyen-va-nghia-vu">Quyền và nghĩa vụ các bên</a></li>
              <li><a href="#">Các điều kiện hàng hóa</a></li>
            </ul>
          </div>

          <!-- Col 5: Kết nối với Ondata & Đăng ký nhận tin -->
          <div class="footer-col-connect">
            <h4 class="footer-col-heading">Kết nối với Ondata</h4>
            <div class="social-links-row">
              <a href="https://www.facebook.com/share/1DyrmpdgvU/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="social-circle-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@ondatavietnam.official" target="_blank" rel="noopener noreferrer" class="social-circle-btn" aria-label="TikTok">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.76 0 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1V9.39a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.68 6.34 6.34 0 0 0 9.49 22a6.34 6.34 0 0 0 6.34-6.34V8.73a8.16 8.16 0 0 0 4.76 1.52V6.8a4.85 4.85 0 0 1-1-.11z"/></svg>
              </a>
            </div>

            <div class="newsletter-box">
              <div class="newsletter-label">Đăng ký nhận tin</div>
              <form class="newsletter-form" id="newsletter-form" onsubmit="event.preventDefault();">
                <input type="email" placeholder="Nhập email của bạn" id="newsletter-email" required />
                <button type="submit" class="btn-newsletter-action">Đăng ký</button>
              </form>
            </div>
          </div>
        </div>

        <!-- Footer Bottom Bar -->
        <div class="footer-bottom-bar">
          <p>© 2025 Ondata. All rights reserved.</p>
          <div class="footer-legal-links">
            <a href="/ho-tro/bao-mat">Chính sách bảo mật</a>
            <span>|</span>
            <a href="#">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
