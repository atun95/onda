/* ============================================================
   POLICY PAGES COMPONENT
   7 official policy pages for CÔNG TY TNHH MÁY TÍNH XIN CHEN
   ============================================================ */

function renderPolicyLayout(title, sectionsHtml, bannerSrc = null) {
  return `
    <section class="sp-page" id="sp-sub-page">
      <div class="sp-detail-container sp-detail-container--policy">
        <nav class="catalog-breadcrumb sp-breadcrumb">
          <a href="/">Trang chủ</a>
          <span class="crumb-sep">›</span>
          <a href="/ho-tro">Hỗ trợ</a>
          <span class="crumb-sep">›</span>
          <span class="crumb-current">${title}</span>
        </nav>

        <div class="sp-sub-header">
          <h1 class="sp-sub-title">${title}</h1>
        </div>

        ${bannerSrc ? `
        <div class="sp-sub-banner">
          <img class="sp-banner-img" src="${bannerSrc}" alt="${title}" />
        </div>` : ''}

        ${sectionsHtml}

        <div class="sp-notice-box sp-notice-box--center">
          <div>
            ONDATA VIỆT NAM — đơn vị vận hành: <strong>CÔNG TY TNHH MÁY TÍNH XIN CHEN</strong>.
          </div>
        </div>

        <div class="sp-back-wrap">
          <a href="/ho-tro" class="sp-btn-back">← Quay lại danh mục hỗ trợ</a>
        </div>
      </div>
    </section>
  `;
}

function listItems(items) {
  return `
    <ul class="sp-checklist">
      ${items.map(item => `<li><span class="sp-check">✓</span> <span>${item}</span></li>`).join('')}
    </ul>
  `;
}

function linkUrl(url) {
  return `<a href="${url}" class="sp-inline-link" target="_blank" rel="noopener">${url}</a>`;
}

function linkTel(phone = '0867036698') {
  return `<a href="tel:${phone}" class="sp-inline-link">${phone}</a>`;
}

function linkEmail(email = 'nchieu@xinchen.vn') {
  return `<a href="mailto:${email}" class="sp-inline-link">${email}</a>`;
}

/* ═══════════════════════════════════════════════════════
   1. CHÍNH SÁCH BẢO MẬT (/ho-tro/bao-mat)
   ══════════════════════════════════════════════════════ */
export function renderSubBaoMat() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Nguyên tắc xử lý dữ liệu cá nhân</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN cam kết tuân thủ nghiêm ngặt các nguyên tắc bảo vệ dữ liệu theo quy định pháp luật:</p>
      ${listItems([
        '<strong>Hợp pháp và minh bạch:</strong> Dữ liệu cá nhân chỉ được thu thập và xử lý khi có sự đồng ý của chủ thể dữ liệu, trừ trường hợp pháp luật có quy định khác.',
        '<strong>Đúng mục đích:</strong> Chỉ xử lý dữ liệu cho các mục đích đã được thông báo trước.',
        '<strong>Tối thiểu hóa dữ liệu:</strong> Chỉ thu thập đúng và đủ các thông tin cần thiết phục vụ cho mục đích xử lý.',
        '<strong>Chính xác và cập nhật:</strong> Thông tin được lưu trữ đảm bảo tính chính xác và được cập nhật khi cần thiết.',
        '<strong>An toàn và bảo mật:</strong> Áp dụng các biện pháp kỹ thuật và vận hành phù hợp để phòng ngừa rủi ro rò rỉ, mất mát hoặc truy cập trái phép.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Mục đích thu thập và xử lý dữ liệu</h2>
      <p class="sp-muted">Thông tin cá nhân thu thập qua website ${linkUrl('https://onda.vn/')} được sử dụng cho các mục đích:</p>
      ${listItems([
        'Xử lý đơn hàng, giao hàng và xác nhận thanh toán.',
        'Tư vấn, hỗ trợ chăm sóc khách hàng và giải quyết khiếu nại.',
        'Gửi thông báo về các ưu đãi, chương trình khuyến mại (khi khách hàng đăng ký nhận thông tin).',
        'Nâng cao trải nghiệm người dùng và cải thiện chất lượng dịch vụ trên website.',
        'Tuân thủ các nghĩa vụ pháp lý, kế toán và thuế theo quy định của nhà nước.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Phạm vi thông tin thu thập</h2>
      ${listItems([
        '<strong>Thông tin định danh:</strong> Họ và tên, ngày tháng năm sinh, giới tính.',
        '<strong>Thông tin liên hệ:</strong> Số điện thoại, địa chỉ email, địa chỉ nhận hàng.',
        '<strong>Thông tin giao dịch:</strong> Lịch sử mua hàng, phương thức thanh toán, thông tin xuất hóa đơn.',
        '<strong>Dữ liệu kỹ thuật:</strong> Địa chỉ IP, loại trình duyệt, thời gian truy cập và dữ liệu cookie nhằm tối ưu giao diện website.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Thời gian lưu trữ dữ liệu</h2>
      <p class="sp-muted">Dữ liệu cá nhân của khách hàng sẽ được lưu trữ cho đến khi có yêu cầu hủy bỏ từ phía khách hàng hoặc theo quy định pháp luật hiện hành.</p>
      <p class="sp-muted">Trong mọi trường hợp còn lại, dữ liệu sẽ được bảo mật tuyệt đối trên hệ thống máy chủ của CÔNG TY TNHH MÁY TÍNH XIN CHEN.</p>
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Đối tượng được tiếp cận thông tin</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN cam kết không bán, cho thuê hoặc chia sẻ dữ liệu cá nhân cho bên thứ ba vì mục đích thương mại độc lập. Dữ liệu chỉ được tiếp cận bởi:</p>
      ${listItems([
        'Bộ phận nhân sự, vận hành và chăm sóc khách hàng nội bộ của CÔNG TY TNHH MÁY TÍNH XIN CHEN.',
        'Các đối tác cung cấp dịch vụ logistics, vận chuyển và cổng thanh toán trực tuyến (chỉ truy cập thông tin tối thiểu cần thiết để hoàn thành giao dịch).',
        'Cơ quan nhà nước có thẩm quyền khi có yêu cầu bằng văn bản theo đúng trình tự pháp luật.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Quyền và nghĩa vụ của chủ thể dữ liệu</h2>
      <p class="sp-muted"><strong>Quyền của khách hàng:</strong></p>
      ${listItems([
        '<strong>Rút lại sự đồng ý:</strong> Có quyền rút lại sự đồng ý cho phép xử lý dữ liệu cá nhân bất kỳ lúc nào.',
        '<strong>Truy cập và chỉnh sửa:</strong> Yêu cầu kiểm tra, cập nhật hoặc điều chỉnh thông tin cá nhân của mình.',
        '<strong>Xóa dữ liệu:</strong> Yêu cầu xóa bỏ toàn bộ hoặc một phần dữ liệu cá nhân lưu trữ trên hệ thống.',
        '<strong>Khiếu nại, tố cáo:</strong> Khiếu nại với CÔNG TY TNHH MÁY TÍNH XIN CHEN hoặc cơ quan chức năng nếu phát hiện dữ liệu bị sử dụng sai mục đích.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Nghĩa vụ của khách hàng:</strong></p>
      ${listItems([
        'Cung cấp trung thực, chính xác các thông tin cá nhân cần thiết.',
        'Tự bảo vệ tài khoản, mật khẩu và không chia sẻ thông tin đăng nhập với người khác.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">7. Biện pháp an toàn và bảo mật dữ liệu</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN triển khai các công nghệ và giải pháp an ninh mạng tiên tiến:</p>
      ${listItems([
        `Mã hóa dữ liệu truyền tải SSL/TLS trên toàn bộ website ${linkUrl('https://onda.vn/')}.`,
        'Hệ thống tường lửa (Firewall) và kiểm soát truy cập phân quyền nghiêm ngặt đối với nhân sự nội bộ.',
        'Kiểm tra, đánh giá an toàn thông tin định kỳ để ứng phó kịp thời với các nguy cơ mất an toàn dữ liệu.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">8. Đơn vị thu thập, quản lý dữ liệu và thông tin liên hệ</h2>
      <p class="sp-muted">Nếu có bất kỳ thắc mắc, yêu cầu chỉnh sửa hoặc khiếu nại liên quan đến chính sách bảo mật dữ liệu cá nhân, xin vui lòng liên hệ:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline:</strong> ${linkTel()}`,
        `<strong>Email:</strong> ${linkEmail()}`,
        '<strong>Địa chỉ trụ sở:</strong> 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách bảo mật', html, '/images/banners/banner-privacy.jpg');
}

/* ═══════════════════════════════════════════════════════
   2. CHÍNH SÁCH XỬ LÝ KHIẾU NẠI (/ho-tro/khieu-nai)
   ══════════════════════════════════════════════════════ */
export function renderSubKhieuNai() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Nguyên tắc giải quyết khiếu nại</h2>
      ${listItems([
        `<strong>Minh bạch và bình đẳng:</strong> Mọi phản ánh, khiếu nại của khách hàng liên quan đến giao dịch trên website ${linkUrl('https://onda.vn/')} đều được tiếp nhận và giải quyết công khai, minh bạch.`,
        '<strong>Tôn trọng quyền lợi người tiêu dùng:</strong> Tối ưu hóa quyền lợi hợp pháp của khách hàng theo đúng quy định pháp luật.',
        '<strong>Thương lượng ưu tiên:</strong> Ưu tiên phương thức thương lượng, hòa giải giữa các bên nhằm đảm bảo sự tin cậy và hài hòa lợi ích.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Các trường hợp tiếp nhận khiếu nại</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN tiếp nhận giải quyết các khiếu nại liên quan đến:</p>
      ${listItems([
        'Chất lượng sản phẩm/dịch vụ không đúng với mô tả trên website.',
        'Giao sai sản phẩm, thiếu hàng, hư hỏng hoặc biến dạng trong quá trình vận chuyển.',
        'Trễ hạn giao hàng hoặc sự cố phát sinh từ đơn vị vận chuyển.',
        'Thái độ phục vụ của nhân viên tư vấn, nhân viên giao nhận.',
        'Vi phạm bảo mật thông tin cá nhân hoặc sự cố kỹ thuật thanh toán phát sinh trên hệ thống.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Kênh tiếp nhận thông tin khiếu nại</h2>
      <p class="sp-muted">Khách hàng có thể gửi khiếu nại hoặc phản ánh trực tiếp qua các kênh thông tin chính thức của CÔNG TY TNHH MÁY TÍNH XIN CHEN:</p>
      ${listItems([
        `<strong>Hotline hỗ trợ:</strong> ${linkTel()}`,
        `<strong>Email hỗ trợ:</strong> ${linkEmail()}`,
        '<strong>Địa chỉ tiếp nhận trực tiếp:</strong> 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam',
        `<strong>Biểu mẫu trực tuyến:</strong> Mục "Liên hệ / Gửi phản hồi" tại ${linkUrl('https://onda.vn/')}`,
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Quy trình xử lý và giải quyết khiếu nại</h2>
      <p class="sp-muted"><strong>Bước 1: Tiếp nhận thông tin khiếu nại</strong></p>
      ${listItems([
        'Khách hàng gửi yêu cầu khiếu nại kèm theo tài liệu/chứng cứ liên quan (mã đơn hàng, hình ảnh, video quay mở hộp, biên bản giao nhận...).',
        'Bộ phận Chăm sóc khách hàng (CSKH) của CÔNG TY TNHH MÁY TÍNH XIN CHEN xác nhận đã tiếp nhận phản hồi trong vòng 24 giờ làm việc.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Bước 2: Phân loại và xác minh</strong></p>
      ${listItems([
        'CÔNG TY TNHH MÁY TÍNH XIN CHEN tiến hành kiểm tra thông tin đơn hàng, đối soát với các bên liên quan (đơn vị vận chuyển, kho hàng, bộ phận đóng gói).',
        'Trường hợp cần bổ sung thông tin, CÔNG TY TNHH MÁY TÍNH XIN CHEN sẽ liên hệ trực tiếp với khách hàng.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Bước 3: Xử lý và đề xuất giải pháp</strong></p>
      <p class="sp-muted">Trong thời hạn từ 03 - 05 ngày làm việc kể từ ngày tiếp nhận đủ thông tin, CÔNG TY TNHH MÁY TÍNH XIN CHEN sẽ đưa ra phương án xử lý cụ thể:</p>
      ${listItems([
        'Đổi trả sản phẩm mới hoàn toàn miễn phí.',
        'Hoàn tiền một phần hoặc toàn bộ giá trị đơn hàng.',
        'Cung cấp chính sách đền bù/voucher ưu đãi cho các sự cố ngoài mong muốn.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Bước 4: Đóng hồ sơ và theo dõi</strong></p>
      ${listItems([
        'Thực hiện phương án giải quyết đã thống nhất với khách hàng.',
        'Lưu trữ hồ sơ xử lý phục vụ công tác nâng cao chất lượng dịch vụ và báo cáo quản lý theo quy định pháp luật.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Cơ chế hòa giải và xử lý tranh chấp ngoài hệ thống</h2>
      <p class="sp-muted">Trong trường hợp thương lượng không đạt được thỏa thuận chung, một trong hai bên có quyền đưa vụ việc ra cơ quan quản lý nhà nước có thẩm quyền hoặc Tòa án nhân dân có thẩm quyền giải quyết theo quy định của pháp luật Việt Nam.</p>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN cam kết phối hợp và cung cấp đầy đủ chứng cứ, dữ liệu giao dịch hợp lệ khi có yêu cầu từ cơ quan chức năng.</p>
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Thông tin đơn vị chịu trách nhiệm giải quyết khiếu nại</h2>
      ${listItems([
        '<strong>Tên thương hiệu:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        '<strong>Đại diện pháp luật:</strong> DƯƠNG TRUNG THƯ',
        '<strong>Địa chỉ:</strong> 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam',
        '<strong>Thời gian làm việc:</strong> 08:30 - 18:00 (Từ Thứ Hai đến hết sáng thứ Bảy, trừ Ngày lễ/Tết)',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách xử lý khiếu nại', html);
}

/* ═══════════════════════════════════════════════════════
   3. CHÍNH SÁCH GIÁ (/ho-tro/chinh-sach-gia)
   ══════════════════════════════════════════════════════ */
export function renderSubChinhSachGia() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Nguyên tắc niêm yết giá</h2>
      ${listItems([
        `<strong>Chính xác và công khai:</strong> Tất cả giá sản phẩm/dịch vụ hiển thị trên website ${linkUrl('https://onda.vn/')} là giá bán chính thức, được niêm yết rõ ràng bằng Đồng Việt Nam (VNĐ).`,
        '<strong>Đã bao gồm thuế:</strong> Giá bán hiển thị trên sản phẩm đã bao gồm Thuế Giá trị gia tăng (VAT) và các khoản thuế, phí bắt buộc khác (nếu có) theo quy định của pháp luật hiện hành.',
        '<strong>Rõ ràng về chi phí phát sinh:</strong> Mọi chi phí phát sinh bổ sung ngoài giá bán niêm yết (như phí vận chuyển, phí đóng gói đặc biệt, phí dịch vụ thanh toán) đều được hiển thị chi tiết và công khai cho khách hàng xác nhận trước khi hoàn tất thanh toán.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Chi phí vận chuyển và phụ phí</h2>
      ${listItems([
        'Chi phí vận chuyển được tính toán tự động dựa trên trọng lượng, kích thước gói hàng và địa chỉ giao hàng của khách hàng.',
        'Tổng chi phí đơn hàng (bao gồm giá sản phẩm + phí vận chuyển - mã giảm giá nếu có) sẽ được thông báo minh bạch tại bước Xác nhận đơn hàng.',
        'CÔNG TY TNHH MÁY TÍNH XIN CHEN không tự ý thu thêm bất kỳ khoản phí nào ngoài tổng số tiền đã được hiển thị và xác nhận trên đơn hàng.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Điều chỉnh giá và chương trình khuyến mại</h2>
      ${listItems([
        '<strong>Thay đổi giá bán:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN có quyền điều chỉnh giá niêm yết của sản phẩm trên website tùy theo từng thời điểm để phù hợp với thị trường và chiến lược kinh doanh.',
        '<strong>Hiệu lực giá:</strong> Giá áp dụng cho đơn hàng là giá niêm yết tại thời điểm khách hàng bấm hoàn tất đặt hàng. Mọi thay đổi giá sau thời điểm xác nhận đơn sẽ không ảnh hưởng đến đơn hàng đã đặt thành công.',
        '<strong>Giá khuyến mại:</strong> Các chương trình giảm giá, ưu đãi, chiết khấu hoặc mã giảm giá sẽ được áp dụng đúng thời gian và điều kiện đã công bố công khai trên website.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Xử lý sai lệch thông tin giá</h2>
      <p class="sp-muted">Trong trường hợp hy hữu xảy ra lỗi kỹ thuật hoặc sự cố hệ thống dẫn đến giá sản phẩm hiển thị sai so với giá thực tế:</p>
      ${listItems([
        'CÔNG TY TNHH MÁY TÍNH XIN CHEN sẽ chủ động liên hệ với khách hàng qua số điện thoại hoặc email đã cung cấp để thông báo sự cố.',
        'Khách hàng có quyền lựa chọn tiếp tục mua sản phẩm với giá chính xác đã được điều chỉnh hoặc hủy đơn hàng và nhận lại toàn bộ số tiền đã thanh toán (nếu có).',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Phương thức thanh toán</h2>
      <p class="sp-muted">Giá trị đơn hàng sẽ được thanh toán theo các hình thức linh hoạt được tích hợp trực tiếp trên website ${linkUrl('https://onda.vn/')}:</p>
      ${listItems([
        'Thanh toán khi nhận hàng (COD).',
        'Chuyển khoản ngân hàng qua mã QR/cổng thanh toán tự động.',
        'Thanh toán qua ví điện tử hoặc thẻ nội địa/quốc tế hợp lệ.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Thông tin liên hệ hỗ trợ về giá</h2>
      <p class="sp-muted">Nếu có bất kỳ thắc mắc hoặc phản ánh nào liên quan đến chính sách giá và hóa đơn thanh toán, quý khách vui lòng liên hệ:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline tư vấn/CSKH:</strong> ${linkTel()}`,
        `<strong>Email hỗ trợ:</strong> ${linkEmail()}`,
        '<strong>Thời gian hỗ trợ:</strong> 08:30 - 18:00 (Thứ Hai đến hết sáng Thứ Bảy)',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách giá', html);
}

/* ═══════════════════════════════════════════════════════
   4. CHÍNH SÁCH THANH TOÁN (/ho-tro/thanh-toan)
   ══════════════════════════════════════════════════════ */
export function renderSubThanhToan() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Nguyên tắc thanh toán</h2>
      ${listItems([
        `<strong>Minh bạch và an toàn:</strong> Tất cả các giao dịch thanh toán thực hiện trên website ${linkUrl('https://onda.vn/')} đều phải minh bạch về số tiền, nội dung giao dịch và được bảo mật theo tiêu chuẩn an ninh thông tin.`,
        '<strong>Đồng tiền thanh toán:</strong> Mọi đơn hàng đều được niêm yết và thanh toán bằng Đồng Việt Nam (VNĐ).',
        '<strong>Xác nhận giao dịch:</strong> Khách hàng sẽ nhận được thông báo xác nhận trạng thái đơn hàng và chứng từ thanh toán (hóa đơn/biên nhận điện tử) ngay sau khi giao dịch hoàn tất thành công.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Các phương thức thanh toán áp dụng</h2>
      <p class="sp-muted">Có 2 hình thức thanh toán, khách hàng có thể lựa chọn hình thức thuận tiện và phù hợp với mình nhất:</p>
      ${listItems([
        '<strong>Cách 1: Thanh toán khi nhận hàng (COD):</strong> Với hình thức này khách hàng xem hàng tại nhà, thanh toán tiền mặt cho nhân viên giao nhận hàng.',
        '<strong>Cách 2: Chuyển khoản trước:</strong> Quý khách chuyển khoản trước, sau đó chúng tôi tiến hành giao hàng theo thỏa thuận hoặc hợp đồng với Quý khách.',
      ])}

      <div class="sp-table-wrap" style="margin-top: 14px;">
        <table class="sp-table">
          <thead>
            <tr>
              <th colspan="2">THÔNG TIN TÀI KHOẢN</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tên TK</td>
              <td><strong>CÔNG TY TNHH MÁY TÍNH XIN CHEN</strong></td>
            </tr>
            <tr>
              <td>Số TK</td>
              <td><strong>852996868</strong></td>
            </tr>
            <tr>
              <td>Tại</td>
              <td>Ngân hàng Thương mại Cổ phần Quân Đội</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="sp-muted" style="margin-top: 12px;"><strong>Lưu ý:</strong></p>
      ${listItems([
        'Nội dung chuyển khoản: ghi rõ Số điện thoại hoặc Số đơn hàng.',
        'Sau khi chuyển khoản, chúng tôi sẽ liên hệ xác nhận và tiến hành giao hàng.',
        'Nếu sau thời gian thỏa thuận mà chúng tôi không giao hàng hoặc không phản hồi lại, quý khách có thể gửi khiếu nại trực tiếp về địa chỉ trụ sở.',
        'Chúng tôi cam kết kinh doanh minh bạch, hợp pháp, bán hàng chất lượng, có nguồn gốc.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Quy trình xác nhận và xử lý đơn hàng</h2>
      ${listItems([
        '<strong>Bước 1:</strong> Khách hàng lựa chọn sản phẩm, cung cấp đầy đủ thông tin giao hàng và chọn phương thức thanh toán phù hợp.',
        '<strong>Bước 2:</strong> Hệ thống hiển thị Tổng giá trị thanh toán (bao gồm giá niêm yết sản phẩm, phí vận chuyển và chiết khấu/khuyến mại nếu có) để khách hàng rà soát trước khi bấm "Đặt hàng".',
        '<strong>Bước 3:</strong> Đối với phương thức thanh toán trước (Chuyển khoản/Cổng thanh toán), đơn hàng chuyển sang trạng thái Đã thanh toán ngay khi hệ thống ghi nhận dòng tiền thành công. Đối với phương thức COD, đơn hàng được xác nhận và chuyển sang bộ phận đóng gói/vận chuyển.',
        '<strong>Bước 4:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN gửi xác nhận đơn hàng qua Email/SMS/Số điện thoại cho khách hàng.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Cam kết an toàn và bảo mật thanh toán</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN áp dụng các giải pháp kỹ thuật tiên tiến nhằm bảo vệ dữ liệu giao dịch của khách hàng:</p>
      ${listItems([
        '<strong>Mã hóa kết nối:</strong> Toàn bộ giao dịch thanh toán trực tuyến được bảo mật theo chuẩn mã hóa SSL/TLS.',
        '<strong>Không lưu trữ thông tin nhạy cảm:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN không trực tiếp lưu trữ thông tin thẻ ngân hàng hay mật khẩu thanh toán của khách hàng. Mọi thao tác nhập thông tin thanh toán đều được thực hiện trực tiếp trên giao diện an toàn của các ngân hàng/đối tác cổng thanh toán đối tác.',
        '<strong>Xác thực giao dịch:</strong> Áp dụng cơ chế xác thực nhiều yếu tố (OTP) theo quy định của ngân hàng phát hành thẻ/ví điện tử.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Xử lý sự cố thanh toán và Hoàn tiền</h2>
      <p class="sp-muted"><strong>Trường hợp phát sinh sự cố:</strong></p>
      ${listItems([
        'Nếu tài khoản khách hàng đã bị trừ tiền nhưng hệ thống chưa xác nhận đơn hàng, khách hàng vui lòng liên hệ ngay với Hotline/Email của CÔNG TY TNHH MÁY TÍNH XIN CHEN kèm theo bằng chứng giao dịch (ảnh chụp màn hình/biên nhận).',
        'CÔNG TY TNHH MÁY TÍNH XIN CHEN sẽ đối soát với ngân hàng/cổng thanh toán trong vòng 24 - 48 giờ làm việc để cập nhật trạng thái đơn hoặc hoàn tiền.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Chính sách hoàn tiền:</strong></p>
      ${listItems([
        'Trong các trường hợp hủy đơn hợp lệ, giao dịch lỗi hoặc phát sinh đổi trả theo chính sách, tiền sẽ được hoàn trả về đúng tài khoản/phương thức mà khách hàng đã sử dụng để thanh toán ban đầu.',
        '<strong>Thời gian nhận lại tiền hoàn:</strong> Từ 03 - 07 ngày làm việc đối với thẻ nội địa/ví điện tử/chuyển khoản, và tối đa 15 - 30 ngày đối với thẻ tín dụng quốc tế (tùy thuộc vào kỳ sao kê của ngân hàng phát hành).',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Thông tin liên hệ hỗ trợ thanh toán</h2>
      <p class="sp-muted">Mọi thắc mắc hoặc sự cố liên quan đến giao dịch thanh toán, quý khách vui lòng liên hệ:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline hỗ trợ:</strong> ${linkTel()}`,
        `<strong>Email tiếp nhận:</strong> ${linkEmail()}`,
        '<strong>Thời gian làm việc:</strong> 08:30 - 18:00 (Thứ Hai đến hết sáng Thứ Bảy)',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách thanh toán', html);
}

/* ═══════════════════════════════════════════════════════
   5. CHÍNH SÁCH ĐỔI TRẢ VÀ HOÀN TIỀN (/ho-tro/doi-tra)
   ══════════════════════════════════════════════════════ */
export function renderSubDoiTra() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Điều kiện áp dụng đổi trả</h2>
      <p class="sp-muted">Khách hàng mua sắm tại ${linkUrl('https://onda.vn/')} được áp dụng chính sách đổi trả khi đáp ứng đủ các điều kiện sau:</p>
      ${listItems([
        '<strong>Thời gian quy định:</strong> Yêu cầu đổi trả được gửi trong vòng 07 ngày kể từ ngày nhận hàng thành công (dựa trên biên bản giao hàng hoặc trạng thái đơn hàng của đơn vị vận chuyển).',
        '<strong>Tình trạng sản phẩm:</strong> Sản phẩm phải còn nguyên tem, nhãn mác, niêm phong, chưa qua sử dụng, hư hỏng bởi các tác động bên ngoài.',
        '<strong>Chứng từ kèm theo:</strong> Cung cấp đầy đủ hóa đơn mua hàng, biên nhận thanh toán, phiếu bảo hành (nếu có) và phụ kiện/quà tặng đi kèm (nếu có).',
        '<strong>Bằng chứng mở hàng:</strong> Khách hàng cần cung cấp video quay lại quá trình đồng kiểm/mở kiện hàng làm căn cứ đối soát.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Các trường hợp được trả hàng - hoàn tiền hoặc đổi mới</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN hỗ trợ đổi mới sản phẩm hoặc hoàn tiền 100% miễn phí trong các trường hợp lỗi từ nhà sản xuất hoặc đơn vị vận chuyển:</p>
      ${listItems([
        'Sản phẩm bị bể vỡ, móp méo, hư hỏng hoặc biến dạng do vận chuyển.',
        'Giao sai sản phẩm, sai mẫu mã, chủng loại, kích thước hoặc màu sắc so với đơn hàng đã đặt.',
        'Giao thiếu sản phẩm hoặc phụ kiện đi kèm.',
        'Sản phẩm gặp lỗi kỹ thuật, lỗi chất lượng từ phía nhà sản xuất.',
        'Sản phẩm hết hạn sử dụng (áp dụng cho các dòng sản phẩm có hạn dùng) tính tại thời điểm giao hàng.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Trường hợp không áp dụng đổi trả</h2>
      <p class="sp-muted">CÔNG TY TNHH MÁY TÍNH XIN CHEN không chấp nhận hỗ trợ đổi trả trong các trường hợp sau:</p>
      ${listItems([
        'Quá thời hạn 07 ngày kể từ ngày khách hàng nhận hàng.',
        'Sản phẩm đã bóc tem niêm phong, đã qua sử dụng, bị hỏng hóc hoặc biến dạng do khách hàng bảo quản không đúng hướng dẫn.',
        'Khách hàng không cung cấp đủ chứng từ mua hàng hoặc video đối soát mở kiện hàng.',
        'Các sản phẩm nằm trong danh mục xả hàng, giảm giá sâu hoặc chương trình quà tặng đặc biệt có ghi rõ "Không áp dụng đổi trả" trước khi đặt mua.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Quy trình xử lý đổi trả và hoàn tiền</h2>
      ${listItems([
        '<strong>Bước 1 (Gửi yêu cầu):</strong> Khách hàng liên hệ với bộ phận CSKH của CÔNG TY TNHH MÁY TÍNH XIN CHEN qua Hotline hoặc Email, gửi mã đơn hàng kèm theo hình ảnh/video chứng minh lỗi sản phẩm.',
        '<strong>Bước 2 (Xác nhận &amp; tiếp nhận):</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN phản hồi xác nhận và hướng dẫn cách thức gửi hàng về kho kiểm tra trong vòng 24 giờ làm việc.',
        '<strong>Bước 3 (Gửi sản phẩm):</strong> Khách hàng đóng gói sản phẩm cẩn thận và gửi về địa chỉ tiếp nhận của CÔNG TY TNHH MÁY TÍNH XIN CHEN.',
        '<strong>Bước 4 (Xử lý đơn hàng):</strong> Trong vòng 03 ngày làm việc kể từ khi nhận lại hàng, CÔNG TY TNHH MÁY TÍNH XIN CHEN tiến hành kiểm tra và thực hiện đổi sản phẩm mới hoặc hoàn tiền theo thỏa thuận.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Phương thức và thời gian hoàn tiền</h2>
      <p class="sp-muted">Đối với các trường hợp đủ điều kiện hoàn tiền, CÔNG TY TNHH MÁY TÍNH XIN CHEN áp dụng phương thức chi trả tương ứng với hình thức thanh toán ban đầu của khách hàng:</p>
      ${listItems([
        '<strong>Chuyển khoản / Ví điện tử:</strong> Hoàn tiền trực tiếp vào tài khoản ngân hàng hoặc ví điện tử của khách hàng trong vòng 03 - 05 ngày làm việc.',
        '<strong>Thẻ tín dụng / Thẻ ghi nợ:</strong> Tiền sẽ được hoàn về tài khoản thẻ trong thời hạn 15 - 30 ngày (tùy thuộc vào chu kỳ sao kê và chính sách của ngân hàng phát hành thẻ).',
        '<strong>Đơn hàng COD:</strong> Hoàn tiền qua hình thức chuyển khoản ngân hàng do khách hàng cung cấp.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Chi phí đổi trả</h2>
      ${listItems([
        '<strong>Lỗi do CÔNG TY TNHH MÁY TÍNH XIN CHEN hoặc đơn vị vận chuyển:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN chịu 100% chi phí vận chuyển 2 chiều phát sinh trong quá trình đổi trả.',
        '<strong>Lỗi/Nhu cầu phát sinh từ khách hàng (đổi mẫu, đổi size):</strong> Khách hàng chịu chi phí vận chuyển phát sinh khi gửi hàng về kho và chi phí giao lại sản phẩm mới.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">7. Thông tin tiếp nhận hỗ trợ đổi trả</h2>
      <p class="sp-muted">Quý khách có nhu cầu đổi trả sản phẩm vui lòng liên hệ trực tiếp:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline hỗ trợ đổi trả:</strong> ${linkTel()}`,
        `<strong>Email CSKH:</strong> ${linkEmail()}`,
        '<strong>Địa chỉ nhận hàng đổi trả:</strong> 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam',
        '<strong>Thời gian làm việc:</strong> 08:30 - 18:00 (Từ Thứ Hai đến hết sáng Thứ Bảy)',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách đổi trả và hoàn tiền', html);
}

/* ═══════════════════════════════════════════════════════
   6. CHÍNH SÁCH VẬN CHUYỂN (/ho-tro/van-chuyen)
   ══════════════════════════════════════════════════════ */
export function renderSubVanChuyen() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Phạm vi áp dụng và đối tác giao nhận</h2>
      ${listItems([
        '<strong>Phạm vi:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN hỗ trợ giao hàng tận nơi trên toàn quốc (63 tỉnh/thành phố tại Việt Nam).',
        '<strong>Đối tác vận chuyển:</strong> Đơn hàng được vận chuyển thông qua các đơn vị dịch vụ logistics uy tín (như Viettel Post, GHTK, GHN, Shopee Express,...) hoặc đội ngũ giao hàng trực tiếp của CÔNG TY TNHH MÁY TÍNH XIN CHEN.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Thời gian giao hàng dự kiến</h2>
      <p class="sp-muted">Thời gian giao hàng được tính từ thời điểm đơn hàng được xác nhận thành công:</p>
      ${listItems([
        '<strong>Nội thành (Hà Nội / TP.HCM):</strong> Từ 1 - 2 ngày làm việc.',
        '<strong>Các tỉnh/thành phố khác:</strong> Từ 2 - 4 ngày làm việc.',
        '<strong>Khu vực vùng sâu, vùng xa, hải đảo:</strong> Từ 4 - 7 ngày làm việc.',
      ])}
      <p class="sp-muted" style="margin-top: 10px;"><em>Lưu ý:</em> Thời gian giao hàng có thể kéo dài hơn dự kiến do các yếu tố bất khả kháng như thời tiết thiên tai, dịch bệnh, hoặc sự cố hạ tầng giao thông. CÔNG TY TNHH MÁY TÍNH XIN CHEN sẽ thông báo kịp thời cho khách hàng nếu có sự chậm trễ.</p>
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Phí vận chuyển</h2>
      ${listItems([
        '<strong>Mức phí tiêu chuẩn:</strong> Phí giao hàng được tính tự động dựa trên trọng lượng, kích thước kiện hàng và địa giới hành chính nhận hàng.',
        '<strong>Thông báo chi phí:</strong> Tổng cước phí vận chuyển được hiển thị công khai tại bước Thanh toán trước khi khách hàng hoàn tất đặt hàng.',
        '<strong>Chính sách ưu đãi:</strong> Áp dụng ưu đãi miễn phí vận chuyển (Freeship) cho các đơn hàng đạt giá trị tối thiểu theo từng chương trình khuyến mại được công bố công khai trên website.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Quy trình giao nhận và kiểm tra hàng hóa (Đồng kiểm)</h2>
      ${listItems([
        '<strong>Quyền đồng kiểm:</strong> Khách hàng được quyền mở kiện hàng kiểm tra ngoại quan sản phẩm (mẫu mã, số lượng, tình trạng tem niêm phong) trước khi thanh toán hoặc ký nhận với nhân viên giao hàng.',
        '<strong>Giới hạn đồng kiểm:</strong> Quá trình đồng kiểm không bao gồm việc dùng thử, bóc niêm phong sử dụng hoặc làm rách tem bảo hành của sản phẩm.',
        '<strong>Xử lý bất thường:</strong> Nếu phát hiện hàng bị vỡ, móp méo, sai sản phẩm hoặc thiếu hàng, khách hàng có quyền từ chối nhận hàng và ghi rõ lý do vào biên bản giao nhận/báo ngay cho Hotline CÔNG TY TNHH MÁY TÍNH XIN CHEN.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">5. Phân định trách nhiệm về hư hỏng/mất mát hàng hóa</h2>
      ${listItems([
        'CÔNG TY TNHH MÁY TÍNH XIN CHEN chịu hoàn toàn trách nhiệm đối với các rủi ro mất mát, hư hỏng hoặc sự cố phát sinh trong suốt quá trình vận chuyển hàng từ kho đến tay khách hàng.',
        'Khi đơn hàng đã được ký xác nhận bàn giao thành công (hoặc qua xác nhận mã OTP giao hàng), trách nhiệm đối với sản phẩm sẽ thuộc về khách hàng.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">6. Trường hợp giao hàng không thành công</h2>
      <p class="sp-muted">Đơn hàng sẽ bị hủy hoặc chuyển hoàn về kho CÔNG TY TNHH MÁY TÍNH XIN CHEN nếu nhân viên giao hàng không thể liên hệ được với khách hàng quá 03 lần trong 03 ngày liên tiếp. Chi phí phát sinh do chuyển hoàn (nếu có) sẽ được xử lý theo thỏa thuận hoặc trừ vào số tiền hoàn trả (đối với đơn hàng thanh toán trước).</p>
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">7. Thông tin liên hệ tra cứu vận đơn</h2>
      <p class="sp-muted">Quý khách có thể tra cứu hành trình đơn hàng trực tiếp tại mục "Đơn hàng của tôi" trên website ${linkUrl('https://xinchen.vn/')} hoặc liên hệ:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline hỗ trợ vận chuyển:</strong> ${linkTel()}`,
        `<strong>Email tiếp nhận:</strong> ${linkEmail()}`,
        '<strong>Thời gian hỗ trợ:</strong> 08:30 - 18:00 (Thứ Hai đến hết sáng Thứ Bảy)',
      ])}
    </div>
  `;

  return renderPolicyLayout('Chính sách vận chuyển', html);
}

/* ═══════════════════════════════════════════════════════
   7. QUYỀN VÀ NGHĨA VỤ CÁC BÊN (/ho-tro/quyen-va-nghia-vu)
   ══════════════════════════════════════════════════════ */
export function renderSubQuyenNghiaVu() {
  const html = `
    <div class="sp-block">
      <h2 class="sp-block-title">1. Quyền và nghĩa vụ của CÔNG TY TNHH MÁY TÍNH XIN CHEN (Thương nhân bán hàng)</h2>
      <p class="sp-muted"><strong>Quyền của CÔNG TY TNHH MÁY TÍNH XIN CHEN:</strong></p>
      ${listItems([
        'Yêu cầu khách hàng cung cấp chính xác, đầy đủ các thông tin bắt buộc (họ tên, số điện thoại, địa chỉ nhận hàng, phương thức thanh toán) để thực hiện giao dịch.',
        'Tạm dừng hoặc từ chối xử lý các đơn hàng có dấu hiệu gian lận, thông tin không rõ ràng, hoặc vi phạm chính sách của website.',
        'Điều chỉnh giá bán, chương trình khuyến mại, nội dung sản phẩm và các điều khoản giao dịch phù hợp với thực tế kinh doanh mà không cần báo trước (không áp dụng đối với các đơn hàng đã xác nhận thành công).',
        `Sở hữu trí tuệ đối với toàn bộ logo, hình ảnh, văn bản, giao diện và mã nguồn hiển thị trên website ${linkUrl('https://onda.vn/')}.`,
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Nghĩa vụ của CÔNG TY TNHH MÁY TÍNH XIN CHEN:</strong></p>
      ${listItems([
        'Cung cấp thông tin sản phẩm, giá cả, phương thức thanh toán và vận chuyển minh bạch, chính xác theo quy định pháp luật.',
        'Đảm bảo chất lượng sản phẩm cung cấp đúng như mô tả và cam kết trên website.',
        'Bảo vệ dữ liệu cá nhân của khách hàng theo đúng Chính sách bảo mật và pháp luật về bảo vệ dữ liệu.',
        'Tiếp nhận, xử lý khiếu nại, giải đáp thắc mắc và thực hiện nghĩa vụ đổi trả/hoàn tiền theo đúng chính sách đã công bố.',
        'Thực hiện đầy đủ các nghĩa vụ về thuế và nghĩa vụ tài chính khác theo quy định hiện hành.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">2. Quyền và nghĩa vụ của Khách hàng (Người tiêu dùng)</h2>
      <p class="sp-muted"><strong>Quyền của Khách hàng:</strong></p>
      ${listItems([
        'Được tư vấn, cung cấp đầy đủ thông tin về sản phẩm, giá cả và điều kiện giao dịch trước khi thực hiện mua hàng.',
        'Yêu cầu CÔNG TY TNHH MÁY TÍNH XIN CHEN giao đúng sản phẩm, đúng số lượng, chất lượng và thời gian như đã thỏa thuận.',
        'Thực hiện quyền đồng kiểm, đổi trả, hoàn tiền hoặc gửi khiếu nại khi phát hiện sản phẩm bị lỗi, hỏng hóc hoặc không đúng mô tả.',
        'Yêu cầu CÔNG TY TNHH MÁY TÍNH XIN CHEN bảo mật, cập nhật hoặc xóa bỏ thông tin cá nhân của mình trên hệ thống lưu trữ.',
      ])}
      <p class="sp-muted" style="margin-top: 12px;"><strong>Nghĩa vụ của Khách hàng:</strong></p>
      ${listItems([
        'Cung cấp trung thực và chính xác các thông tin liên hệ, địa chỉ giao nhận để phục vụ việc xử lý đơn hàng.',
        'Tự bảo mật thông tin tài khoản, mật khẩu và thiết bị cá nhân dùng để giao dịch trên website.',
        'Thanh toán đầy đủ và đúng hạn giá trị đơn hàng cùng các chi phí phát sinh (phí vận chuyển) theo thống nhất tại bước xác nhận.',
        'Kiểm tra tình trạng hàng hóa khi nhận và tuân thủ các hướng dẫn sử dụng, bảo quản sản phẩm của nhà sản xuất.',
        'Không thực hiện các hành vi gian lận, phá hoại hệ thống hoặc sử dụng website vào các mục đích trái pháp luật.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">3. Cơ chế xử lý khi có vi phạm</h2>
      ${listItems([
        'Bên nào vi phạm các nghĩa vụ cam kết sẽ phải chịu trách nhiệm bồi thường thiệt hại trực tiếp phát sinh cho bên còn lại theo quy định của pháp luật Việt Nam.',
        'Mọi tranh chấp phát sinh sẽ được ưu tiên giải quyết thông qua thương lượng và hòa giải. Trường hợp không thể tự thỏa thuận, vụ việc sẽ được đưa ra Tòa án nhân dân có thẩm quyền để giải quyết.',
      ])}
    </div>

    <div class="sp-block">
      <h2 class="sp-block-title">4. Thông tin liên hệ</h2>
      <p class="sp-muted">Quý khách có thắc mắc hoặc cần giải đáp về quyền và nghĩa vụ khi giao dịch tại ${linkUrl('https://xinchen.vn/')}, vui lòng liên hệ:</p>
      ${listItems([
        '<strong>Đơn vị vận hành:</strong> CÔNG TY TNHH MÁY TÍNH XIN CHEN',
        `<strong>Website:</strong> ${linkUrl('https://onda.vn/')}`,
        `<strong>Hotline:</strong> ${linkTel()}`,
        `<strong>Email:</strong> ${linkEmail()}`,
        '<strong>Địa chỉ trụ sở:</strong> 68 Đường Ký Hoà, Phường Chợ Lớn, Thành phố Hồ Chí Minh, Việt Nam',
      ])}
    </div>
  `;

  return renderPolicyLayout('Quyền và nghĩa vụ các bên', html);
}
