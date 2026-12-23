# PG Sell Out: nhập từ điện thoại, lưu vào Google Sheet

PG mở link GitHub Pages trên điện thoại > Apps Script kiểm tra PIN và tồn kho > ghi vào Google Sheet > PG Lead xem trang admin.

## 1. Tạo Google Sheet
1. Tải `PG_Sell_Out_Google_Sheet.xlsx` lên Google Drive, mở bằng Google Sheets, chọn **File > Save as Google Sheets**. Chỉ dùng bản Google Sheets vừa tạo.
2. Tab **Assignment**: điền cột vàng (giá bán, target mỗi ngày của 1 PG, tồn tối thiểu). Thêm dòng cho Menas Mall (ST012) và KingFood Mart (ST013).
3. Không chia sẻ Sheet này cho PG, vì tab **PG Accounts** chứa PIN.

## 2. Bật backend
1. Trong Sheet: **Extensions > Apps Script**. Xoá code có sẵn, dán toàn bộ `Code.gs`, bấm Save.
2. Chọn hàm `setup`, bấm **Run**, cấp quyền. Mở **Execution log** để lấy **mã admin**. PIN của 17 PG tự tạo ở tab PG Accounts.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Bấm Deploy, chép link kết thúc bằng `/exec`.

Nếu không thấy lựa chọn "Anyone", tài khoản Google công ty đang chặn. Nhờ IT mở hoặc dùng tài khoản khác được công ty cho phép.

## 3. Đưa lên GitHub
1. Tạo repository mới, chế độ Public (GitHub Pages miễn phí cần Public).
2. Mở `config.js`, dán link `/exec` vào `API_URL`.
3. Tải lên 5 file: `index.html`, `admin.html`, `app.css`, `config.js`, `README.md`. **Không tải file Excel lên GitHub.**
4. **Settings > Pages > Deploy from a branch > main > / (root) > Save**. Chờ vài phút.

## 4. Gửi link
- PG: `https://TEN.github.io/REPO/?pg=VNP01` (đổi mã theo từng người), kèm PIN gửi riêng.
- PG Lead: `https://TEN.github.io/REPO/admin.html`, kèm mã admin.

## Quy tắc tồn kho
- Tồn đầu tự lấy từ tồn cuối lần trước của cùng cửa hàng và SKU. PG sửa được nếu đếm khác, và hệ thống ghi "Check Opening".
- Tồn cuối đúng = tồn đầu + nhập thêm - bán ra - trả/hỏng. Khác số đếm thì ghi "Check Qty" và số lệch ở cột Stock Diff.
- Cửa hàng có nhiều PG: mỗi người chỉ nhập phần mình bán, nhập thêm, trả/hỏng. Lô hàng nhập chỉ một người ghi. Tồn cuối là số đếm chung lúc gửi. Lệch tồn có thể hiện tạm cho tới khi mọi PG gửi xong.
- PG sửa được số hôm nay và hôm qua. Gửi lại sẽ thay bản cũ.

## Vận hành
- PG nghỉ việc: cột Active ghi `No`. Quên PIN: xoá ô PIN rồi chạy lại `setup`, hoặc gõ PIN mới.
- PG làm nhiều cửa hàng: cột Store Code ghi `ST003,ST004`.
- Lộ mã admin: chạy `resetAdminKey`.
- Sửa `Code.gs` xong phải vào **Deploy > Manage deployments > Edit > New version**, link giữ nguyên.
