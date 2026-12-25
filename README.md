# PG Sell Out: nhập từ điện thoại, lưu vào Google Sheet

PG mở link GitHub Pages trên điện thoại > Apps Script kiểm tra PIN và tồn kho > ghi vào Google Sheet > PG Lead xem trang admin.

## 1. Tạo Google Sheet
1. Tải `PG_Sell_Out_Google_Sheet.xlsx` lên Google Drive, mở bằng Google Sheets, chọn **File > Save as Google Sheets**. Chỉ dùng bản Google Sheets vừa tạo.
2. Tab **Assignment**: không cần điền cột vàng. Thêm dòng cho KingFood Mart (KF001).
3. Không chia sẻ Sheet này cho PG, vì tab **PG Accounts** chứa PIN.

## 2. Bật backend
1. Trong Sheet: **Extensions > Apps Script**. Xoá code có sẵn, dán toàn bộ `Code.gs`, bấm Save.
2. Chọn hàm `setup`, bấm **Run**, cấp quyền. Mở **Execution log** để lấy **mã admin**. PIN của 17 PG tự tạo ở tab PG Accounts.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Bấm Deploy, chép link kết thúc bằng `/exec`.

Nếu không thấy lựa chọn "Anyone", tài khoản Google công ty đang chặn. Nhờ IT mở hoặc dùng tài khoản khác được công ty cho phép.

## 3. Đưa lên GitHub
1. Tạo repository mới, chế độ Public (GitHub Pages miễn phí cần Public).
2. Mở `config.js`, dán link `/exec` vào `API_URL`.
3. Tải lên 7 file: `index.html`, `admin.html`, `gia.html`, `kiemkho.html`, `app.css`, `config.js`, `README.md`. **Không tải file Excel lên GitHub.**
4. **Settings > Pages > Deploy from a branch > main > / (root) > Save**. Chờ vài phút.

## 4. Gửi link
- PG: `https://TEN.github.io/REPO/?pg=VNP01` (đổi mã theo từng người), kèm PIN gửi riêng.
- PG Lead: `https://TEN.github.io/REPO/admin.html`, kèm mã admin.

## Sell out và target
- PG nhập tổng số bán trong ngày của từng SKU, sửa được không giới hạn trong ngày. Ngày đã qua (tối đa 31 ngày) thì PG ghi lý do và gửi yêu cầu, PG Lead duyệt ở trang admin thì số mới vào báo cáo.
- Target tháng, loại PG (FT/PT), ngày công: trang `target.html`, lưu theo từng tháng ở tab Monthly Target.
- Tối thiểu mỗi ngày = (target - MTD đến hết hôm qua) / số ngày công còn lại, tính cả hôm nay.

## Giá theo account và ngày (chỉ PG Lead)
- Mở `gia.html` (nút Đổi giá ở trang admin), nhập mã admin. PG chỉ xem được giá.
- Chọn account, ngày áp dụng, nhập giá mới cho SKU nào đổi, bấm Lưu. SKU để trống giữ giá cũ.
- Để trống "Đến hết ngày": dùng tới lần đổi sau. Điền ngày kết thúc: giá khuyến mãi, hết hạn tự về giá thường.
- Cửa hàng có giá riêng: chọn cửa hàng thay vì account, giá này được ưu tiên.
- Doanh thu luôn tính theo giá của đúng ngày bán. Sửa hoặc xoá giá quá khứ thì doanh thu tính lại.
- Nhập nhiều giá một lúc: dán thẳng vào tab Price Log (From, To, Account, SKU Code, SKU Name, Price), rồi mở trang admin để tính lại.

## Kho và PO (`kho.html`, chỉ PG Lead)
- Tồn hiện tại = tồn đầu kỳ hoặc lần PG đếm gần nhất + hàng nhập - số bán. Số bán PG báo hoặc sửa thì tồn đổi theo.
- Tồn đầu kỳ tính vào đầu ngày. PG đếm: số bán đã báo trước lúc đếm không bị trừ lại.
- Hàng nhập (sell in) phải ghi thì tồn mới đúng. Lưu ở tab Sell In; tồn đầu kỳ và số đếm ở tab Stock Count.
- Đề xuất PO = bán trung bình mỗi ngày (tối đa 30 ngày gần nhất) x số ngày cần đủ bán - tồn hiện tại.
- Mở đợt kiểm kho thì PG mới thấy `kiemkho.html`. Đóng đợt để khoá.
- Target cửa hàng = tổng target các PG của cửa hàng đó.

## Giá full, khuyến mãi, PO
- Giá full trước khuyến mãi: tab Assignment, cột Unit Price. Giá ở Price Log (trang Đổi giá) được ưu tiên trong thời gian áp dụng.
- Mua X tặng Y: trang Đổi giá. Tặng cùng SKU: PG nhập tổng scan và số hàng tặng. Tặng SKU khác: PG nhập số khách trả tiền và số hàng tặng kèm. Doanh thu chỉ tính hàng khách trả tiền, tồn trừ cả hàng tặng.
- PO sell in: tạo ở trang Kho và PO, bấm Đã giao thì mới cộng vào kho. Lưu ở tab Sell In PO.

## Mã cửa hàng và giá theo chuỗi
- Mã cửa hàng lấy theo tab Master Data (ví dụ EM001, CX001, AE001). Đổi mã ở đó rồi chạy `setup`, mọi tab khác tự đổi theo.
- Tab Chain Price: giá full theo chuỗi. Ô trống điền tay được; ô đã có giá lấy từ Assignment.

## Vận hành
- PG nghỉ việc: cột Active ghi `No`. Quên PIN: xoá ô PIN rồi chạy lại `setup`, hoặc gõ PIN mới.
- PG làm nhiều cửa hàng: cột Store Code ghi `EM001,EM002`.
- Lộ mã admin: chạy `resetAdminKey`.
- Sửa `Code.gs` xong phải vào **Deploy > Manage deployments > Edit > New version**, link giữ nguyên.
