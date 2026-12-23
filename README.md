# PG Sell Out: nhập từ điện thoại, lưu vào Google Sheet

PG mở link GitHub Pages trên điện thoại > Apps Script kiểm tra PIN và tồn kho > ghi vào Google Sheet > PG Lead xem trang admin.

## 1. Tạo Google Sheet
1. Tải `PG_Sell_Out_Google_Sheet.xlsx` lên Google Drive, mở bằng Google Sheets, chọn **File > Save as Google Sheets**. Chỉ dùng bản Google Sheets vừa tạo.
2. Tab **Assignment**: không cần điền cột vàng. Thêm dòng cho Menas Mall (ST012) và KingFood Mart (ST013).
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
- PG nhập tổng số bán trong ngày của từng SKU, sửa được không giới hạn trong ngày. Hôm qua chỉ nhập bù được nếu chưa gửi.
- Target doanh thu tháng: tab PG Accounts, cột F, sửa mỗi đầu tháng.

## Giá theo account và ngày (chỉ PG Lead)
- Mở `gia.html` (nút Đổi giá ở trang admin), nhập mã admin. PG chỉ xem được giá.
- Chọn account, ngày áp dụng, nhập giá mới cho SKU nào đổi, bấm Lưu. SKU để trống giữ giá cũ.
- Để trống "Đến hết ngày": dùng tới lần đổi sau. Điền ngày kết thúc: giá khuyến mãi, hết hạn tự về giá thường.
- Cửa hàng có giá riêng: chọn cửa hàng thay vì account, giá này được ưu tiên.
- Doanh thu luôn tính theo giá của đúng ngày bán. Sửa hoặc xoá giá quá khứ thì doanh thu tính lại.
- Nhập nhiều giá một lúc: dán thẳng vào tab Price Log (From, To, Account, SKU Code, SKU Name, Price), rồi mở trang admin để tính lại.

## Kiểm kho (mỗi quý, khi có yêu cầu)
1. PG Lead vào admin, bấm **Mở đợt kiểm kho**.
2. Trang nhập hằng ngày của PG hiện link tới `kiemkho.html`. PG đếm và gửi, đếm lại được trong đợt.
3. Đủ số thì bấm **Đóng đợt**. Số liệu nằm ở tab Stock Count.

## Vận hành
- PG nghỉ việc: cột Active ghi `No`. Quên PIN: xoá ô PIN rồi chạy lại `setup`, hoặc gõ PIN mới.
- PG làm nhiều cửa hàng: cột Store Code ghi `ST003,ST004`.
- Lộ mã admin: chạy `resetAdminKey`.
- Sửa `Code.gs` xong phải vào **Deploy > Manage deployments > Edit > New version**, link giữ nguyên.
