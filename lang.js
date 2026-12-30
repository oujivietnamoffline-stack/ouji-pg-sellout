// Ngôn ngữ cho trang PG Lead: both = song ngữ, vi = tiếng Việt, en = English
let LANG = 'both';
try { LANG = localStorage.getItem('pg_lang') || 'both'; } catch (e) {}
const cu = s => typeof usd === 'function' && usd() ? String(s).replace(/\((triệu đồng|VND million|đ|VND|tr|M)\)/g, '(USD)') : s; // đổi đơn vị trong tiêu đề khi xem USD
const T = (vi, en) => cu(T_(vi, en)), T_ = (vi, en) => LANG === 'vi' ? vi : LANG === 'en' ? en : vi + ' <i class="en">' + en + '</i>';            // dùng trong HTML
const P = (vi, en, sep) => LANG === 'vi' ? vi : LANG === 'en' ? en : vi + (sep || ' / ') + en;                       // dùng trong chữ thuần
const LOC = () => LANG === 'en' ? 'en-US' : 'vi-VN', MIL = () => typeof usd === 'function' && usd() ? 'USD' : LANG === 'en' ? 'M' : 'tr';
const ERR = [
  [/^Yêu cầu này đã được xử lý/, 'This request was already handled or replaced by a newer one. Reload the page.'], [/^Yêu cầu bị hỏng/, 'The request data is damaged. Ask the PG to send it again.'], [/^Không tìm thấy PG này/, 'PG not found'],
  [/^Không có cửa hàng này: (.*)/, 'Store not found: $1'], [/^Chưa chọn PG hay/, 'Choose PG or Sales Trainee'], [/^Chưa chọn Full/, 'Choose Full-time or Part-time'], [/^Chưa có ngày bắt đầu/, 'Enter the start date'], [/^Ngày bắt đầu không/, 'Invalid start date'], [/^File chưa có tài khoản/, 'No accounts in the file'], [/^Danh mục phải có/, 'The list needs at least 1 SKU'],
  [/^Yêu cầu này đã được xử lý\. Tải/, 'This request is already closed. Reload the page.'], [/^Chưa chọn cửa hàng để nhờ/, 'Choose at least one store'], [/^Các cửa hàng này đã được nhờ/, 'These stores have already been asked'], [/^Giá áp dụng không/, 'Invalid price'], [/^Ngày áp dụng không/, 'Invalid dates'], [/^Giá riêng từng cửa hàng cần/, 'A price for single stores needs an end date'], [/^Đến ngày phải sau/, 'End date must be after the start date'], [/^Chưa ghi lý do/, 'Enter a reason'],
  [/^Chưa chọn hàng tặng/, 'Choose the gift from Master SKU'], [/^Chọn sản phẩm bán kèm/, 'Choose the linked products, or explain the rule in the note'], [/^Chưa nhập 1 thùng/, 'Enter the units per carton'], [/^Tỷ lệ mua, tặng/, 'Invalid buy and get numbers'], [/^Chưa nhập số lượng cho cửa hàng/, 'Enter a quantity for at least one store'], [/^Hàng tặng này đã có/, 'This gift already exists, choose it from the list'], [/^Cửa hàng này chưa nhận hàng tặng/, 'This store has no gifts yet'], [/^Chưa cửa hàng nào nhận/, 'No store has received gifts yet'], [/^Lô này PG đã xác nhận/, 'Already received or cancelled. Reload the page.'],
  [/^Tỷ giá không/, 'Invalid exchange rate'], [/^File chưa có cửa hàng/, 'No stores in the file'], [/^Chuỗi mới cần mã chuỗi/, 'A new chain needs a 2 to 4 letter code, for example LM'], [/^Chuỗi mới cần giờ ca/, 'A new chain needs shift hours on its first store row'], [/^Mã chuỗi của (.*) là (\S+), không phải (.*)/, 'The chain code of $1 is $2, not $3'], [/^Không có danh mục SKU của: (.*)/, 'No product list for: $1'], [/^Chưa chọn danh mục SKU/, 'Choose a product list'],
  [/^Dòng (\S+): (.*)/, 'Row $1: $2'], [/^File chưa có giá/, 'No new prices in the file'], [/^File chưa có lịch/, 'No schedule in the file'], [/^Mã ca không hợp lệ: (.*)/, 'Invalid shift code: $1'], [/^Mã PG không có trong hệ thống: (.*)/, 'PG code not in the system: $1'], [/^Họ tên PG/, 'Invalid PG name'], [/^Chưa chọn cửa hàng/, 'Choose a store'], [/^Mã nhân viên này đã có: (.*)/, 'This employee code already exists: $1'], [/^Mã nhân viên chỉ/, 'Employee code: letters and digits only, 3 to 12 characters'],
  [/^Tên cửa hàng không/, 'Invalid store name'], [/^Tên cửa hàng này đã có: (.*)/, 'This store name already exists: $1'], [/^Tên chuỗi không/, 'Invalid chain name'], [/^Chuỗi này đã có: (.*)/, 'This chain already exists: $1'], [/^Mã chuỗi gồm/, 'Chain code: 2 to 4 letters, for example LM'], [/^Mã chuỗi này đã dùng: (.*)/, 'Chain code already used: $1'], [/^Mã cửa hàng/, 'Invalid or existing store code'], [/^Giờ ca không/, 'Invalid shift hours'], [/^Chưa nhập tỉnh/, 'Enter a city'],
  [/^Chưa cấu hình API_URL/, 'API_URL is missing in config.js'], [/^Mã hoặc PIN không đúng/, 'Wrong admin code'],
  [/^Sai quá nhiều lần/, 'Too many wrong attempts. Try again in 10 minutes.'], [/^Yêu cầu không hợp lệ/, 'Unknown request. Apps Script is running an old version: deploy a New version.'],
  [/^Thiếu tab (.*)/, 'Missing sheet tab: $1. Run setup in Apps Script.'], [/^SKU không có trong Master Data: (.*)/, 'SKU not in Master Data: $1'],
  [/^Giá không hợp lệ: (.*)/, 'Invalid price: $1'], [/^Khoảng ngày không hợp lệ/, 'Invalid date range'], [/^Không có (account|cửa hàng) này/, 'Account or store not found'], [/^Target không hợp lệ: (.*)/, 'Invalid target: $1'], [/^Số ngày công phải từ 1 đến 31: (.*)/, 'Work days must be 1 to 31: $1'], [/^Tháng không hợp lệ/, 'Invalid month'], [/^Số PO này đã có ở cửa hàng: (.*)/, 'This PO number already exists for the store: $1'], [/^PO này đã được cập nhật/, 'This PO was already updated. Reload the page.'], [/^Ngày giao dự kiến/, 'Expected delivery must be on or after the order date'], [/^Số lượng mua hoặc tặng/, 'Invalid buy or get quantity'], [/^Không tìm thấy khuyến mãi/, 'Promotion not found'], [/^Chưa nhập số nào/, 'No quantities entered'], [/^Số không hợp lệ: (.*)/, 'Invalid number: $1'], [/^Không tìm thấy dòng này/, 'Entry not found. Reload the page and try again.'], [/^Không tìm thấy dòng giá/, 'Price entry not found'], [/^Ngày không hợp lệ/, 'Invalid date'], [/^Ngày kết thúc/, 'End date must be after the start date']
];
const E = m => { for (const [r, en] of ERR) if (r.test(m)) return P(m, m.replace(new RegExp(r.source + '[\\s\\S]*'), en).slice(0, 300), '\n'); return m; };
const OLD = () => P('Apps Script đang chạy code cũ. Vào Triển khai > Quản lý các bản triển khai > bút chì > Phiên bản mới > Triển khai.', 'Apps Script is running old code. Go to Deploy > Manage deployments > pencil > New version > Deploy.', '\n');
function applyLang() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'vi';
  document.querySelectorAll('[data-en]').forEach(e => { if (!e.dataset.vi) e.dataset.vi = e.textContent; e.innerHTML = T(e.dataset.vi, e.dataset.en); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
}
document.addEventListener('click', e => {
  const l = e.target.dataset.lang; if (!l) return; LANG = l;
  try { localStorage.setItem('pg_lang', l); } catch (x) {}
  applyLang(); if (window.onLang) window.onLang();
});
applyLang();
