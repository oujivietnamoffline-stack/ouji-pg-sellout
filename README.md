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
3. Tải lên toàn bộ file trong repo này, gồm cả thư mục `lib`. **Không tải file Excel có số liệu, PIN hay mã admin lên GitHub.**
4. **Settings > Pages > Deploy from a branch > main > / (root) > Save**. Chờ vài phút.

## 4. Gửi link
- PG: `https://TEN.github.io/REPO/?pg=VNP01` (đổi mã theo từng người), kèm PIN gửi riêng.
- PG Lead: `https://TEN.github.io/REPO/admin.html`, kèm mã admin.

## Sell out và target
- PG nhập tổng số bán trong ngày của từng SKU, sửa được không giới hạn trong ngày. Ngày đã qua (tối đa 31 ngày) thì PG ghi lý do và gửi yêu cầu, PG Lead duyệt ở trang admin thì số mới vào báo cáo.
- Target tháng, loại PG (FT/PT), ngày công: trang `target.html`, lưu theo từng tháng ở tab Monthly Target.
- Tối thiểu mỗi ngày = (target - MTD đến hết hôm qua) / số ngày công còn lại, tính cả hôm nay.

## Các trang của PG Lead
Đăng nhập một lần bằng mã admin, máy sẽ nhớ cho mọi trang tới khi bấm Đăng xuất. Không đăng nhập trên máy dùng chung.
- `admin.html`: tổng quan. Tab đầu **Cần xử lý** liệt kê hết việc tồn đọng kèm cách xử lý, các tab sau là ca làm, doanh số, PG, cửa hàng, SKU, ghi nhận. `baocao.html`: báo cáo ngày n-1; tạo 2 ảnh gửi Zalo, chép tin nhắn, tải Excel. Bấm tên cửa hàng hoặc PG để mở `chitiet.html` (từng ngày, từng SKU, số lượng, doanh số, tải Excel).
- `quanly.html`: tạo tài khoản PG và Sales Trainee (từng bạn trên web hoặc nhiều bạn bằng file Excel, có ngày bắt đầu đi làm), sửa, khoá, cấp lại PIN, thêm cửa hàng và chuỗi mới bằng file Excel mẫu, ẩn hoặc hiện chuỗi. Target đặt ở `target.html`.
- `sku.html`: danh mục SKU của chuỗi (tab Chain SKU) và từng cửa hàng (tab Assignment), sửa bằng file Excel hoặc tick trên web. Cửa hàng mới lấy theo chuỗi. Thêm bớt ở chuỗi thì áp dụng xuống các cửa hàng, phần cửa hàng tự chỉnh vẫn giữ. SKU bỏ khỏi cửa hàng được ghi Status = Off trong Assignment, không xoá dòng để doanh thu cũ còn giá.
- Nút VND / USD ở báo cáo, tổng quan và trang chi tiết chỉ đổi cách hiển thị. Tỷ giá nhập tay, lưu chung cho mọi máy, mặc định 26.000. Sheet luôn lưu VND.
- `gia.html`: cập nhật giá. `duyetgia.html`: duyệt giá PG báo sai. `lich.html`: lịch làm việc. `target.html`: target. `kho.html`: kho và PO.

## Giá (chỉ PG Lead, chỉ bằng file Excel)
- Trang `gia.html`: tải file mẫu, điền cột vàng, up lên, kiểm tra rồi bấm Lưu. Không nhập tay trên web. PG chỉ xem được giá.
- Giá để trống: giữ nguyên. Để trống Đến ngày: giá thường, dùng từ ngày đó trở đi. Có Đến ngày: giá khuyến mãi, hết hạn tự về giá thường.
- Cửa hàng có giá riêng được ưu tiên hơn giá chuỗi.
- Giá là giá net. Doanh thu = số lượng PG nhập (gồm hàng tặng) x giá của đúng ngày bán. Sửa giá quá khứ thì doanh thu tính lại, trừ các dòng đã nhập từ file cũ (Imported).

## Hàng tặng FOC (`foc.html`)
- PG Lead chọn hàng tặng trong Master SKU (tab Master Data, cột SKU Code), chọn sản phẩm bán kèm, tỷ lệ mua tặng, lời dặn và nhập số lượng từng cửa hàng. Một lần gửi được nhiều món, mỗi món nhập theo thùng hoặc sản phẩm lẻ. Số sản phẩm mỗi thùng đọc từ tên SKU, ví dụ (48 Bags/Carton), sửa được và được nhớ lại. Tồn luôn tính theo sản phẩm lẻ. PG thấy thông báo khi mở trang nhập số, đếm rồi xác nhận số thực nhận, lúc đó mới cộng vào tồn FOC.
- Mỗi ngày đi làm PG phải ghi số đã tặng (không tặng thì ghi 0), tồn tự trừ. PG không thấy số tồn hàng tặng, máy chủ cũng không gửi số này xuống trang PG. Còn bằng hoặc dưới mức báo gần hết thì chỉ PG Lead thấy.
- Cuối ca PG ghi số đã tặng trong ngày, chọn được mọi SKU trong Master Data kể cả khi cửa hàng chưa có tồn món đó, hoặc tick Hôm nay không tặng. Tồn tính từ lần kiểm gần nhất, chưa kiểm thì từ lần nhận hàng đầu tiên. Số tặng trước mốc đó chỉ để xem, không trừ vào tồn. Trong ngày kiểm chỉ trừ phần tặng thêm sau khi đếm.
- PG chỉ xác nhận nhận đủ, hoặc báo số khác kèm lý do. Số khác nằm ở trạng thái Reported, PG Lead duyệt mới vào kho.
- PG Lead sửa được số nhận, số đếm (FOC và hàng bán) và số đã tặng, phải ghi lý do. Lịch sử sửa ở cột Lead Fix hoặc Lead Note, PG không ghi đè được.
- Kiểm tồn FOC là đợt riêng, không dính tới kiểm hàng bán. PG Lead chỉ mở đợt. PG thấy toàn bộ SKU trong Master Data, ghi món nào thì món đó tự vào danh sách hàng tặng của cửa hàng. Lần đếm đầu là tồn ban đầu, các lần sau so với sổ. Đếm lại trong cùng đợt thì thay số cũ. FOC không tính vào doanh thu và tồn SKU.
- Lưu ở các tab FOC Items, FOC Shipments, FOC Usage, FOC Counts.

## PG báo giá sai
- PG thấy giá bán ở từng sản phẩm khi nhập số. Bấm Báo giá sai: ghi giá trên kệ, khuyến mãi, từ ngày đến ngày và chụp ảnh kệ (bắt buộc). Mua 1 tặng 1 tự chia đôi.
- PG Lead xem ở `duyetgia.html`, có thể nhờ cửa hàng khác cùng chuỗi chụp ảnh kiểm tra, rồi duyệt cho cả chuỗi hoặc từng cửa hàng, hoặc từ chối. Giá chỉ đổi sau khi duyệt, doanh thu trong khoảng ngày đó tự tính lại.
- Ảnh nằm trong thư mục Drive của chủ Apps Script, tên `Ouji - Anh gia tren ke`, không chia sẻ công khai. Lưu ở tab Price Requests và Price Checks. Lần đầu chạy `setup` của V23, Google hỏi thêm quyền Drive.

## Lịch làm việc
- Trang `lich.html`: chọn tháng, tải file mẫu của tháng đó, điền, up lên. Mã: 1, 2, 3 là ca; OFF, AL, UL, SL, H. Dòng để trống giữ lịch cũ.

## Kho và PO (`kho.html`, chỉ PG Lead)
- Tồn hiện tại = tồn đầu kỳ hoặc lần PG đếm gần nhất + hàng nhập - số bán. Số bán PG báo hoặc sửa thì tồn đổi theo.
- Tồn đầu kỳ tính vào đầu ngày. PG đếm: số bán đã báo trước lúc đếm không bị trừ lại.
- Hàng nhập (sell in) phải ghi thì tồn mới đúng. Lưu ở tab Sell In; tồn đầu kỳ và số đếm ở tab Stock Count.
- Đề xuất PO = bán trung bình mỗi ngày (tối đa 30 ngày gần nhất) x số ngày cần đủ bán - tồn hiện tại.
- Mở đợt kiểm kho thì PG mới thấy `kiemkho.html`. Đóng đợt để khoá.
- Target cửa hàng = tổng target các PG của cửa hàng đó.

## PO
- PO sell in: tạo ở trang Kho và PO, bấm Đã giao thì mới cộng vào kho. Lưu ở tab Sell In PO.

## Mã cửa hàng và giá theo chuỗi
- Mã cửa hàng lấy theo tab Master Data (ví dụ EM001, CX001, AE001). Đổi mã ở đó rồi chạy `setup`, mọi tab khác tự đổi theo.
- Tab Chain Price: giá full theo chuỗi. Ô trống điền tay được; ô đã có giá lấy từ Assignment.

## Vận hành
- PG nghỉ việc, quên PIN, làm nhiều cửa hàng: sửa ở trang `quanly.html`.
- Lộ mã admin: chạy `resetAdminKey`.
- Sửa `Code.gs` xong phải vào **Deploy > Manage deployments > Edit > New version**, link giữ nguyên.

## Thư viện
- `lib/exceljs.min.js` (ExcelJS 4.4.0, MIT), `lib/html2canvas.min.js` (html2canvas 1.4.1, MIT).

## Ảnh báo giá sai
- PG chụp bằng camera ngay trong trang, không chọn được ảnh có sẵn. Mỗi ảnh kèm vị trí và giờ chụp (cột Photo Info), in luôn lên ảnh. Trình duyệt trong Zalo có thể không mở được camera, khi đó mở bằng Chrome hoặc Safari.
- PG Lead lưu vị trí chuẩn từng cửa hàng từ một ảnh đúng (property STORE_GEO). Sau đó ảnh chụp cách cửa hàng trên 1 km bị từ chối, trên 300 m báo đỏ, đã trừ sai số định vị.

## Tốc độ
- Trang PG chỉ đọc các dòng cần dùng (tháng này, 30 ngày, từ lần kiểm kho gần nhất). Mở link API thêm `?check=1` để xem số dòng và thời gian đọc.

## Đối soát
- `doisoat.html`: xếp PG theo mức cần kiểm tra từ 4 nguồn: PG kiểm kho so với sổ, tồn sổ âm, kiểm chéo, số siêu thị. Chỉ là dấu hiệu, không phải kết luận. Cửa hàng nhiều PG thì phần lệch chia theo số lượng mỗi người khai bán.
- Trang PG không hiện tồn trên sổ. Kiểm kho phải chụp ảnh kệ có định vị và chọn đếm trước hay sau khi bán. Mọi lần gửi và sửa số đếm lưu ở tab Count Log, ảnh ở tab Count Photos.
- `kiemcheo.html`: người được nhờ đếm chéo nhập số, không thấy số PG đã khai. Tab Cross Checks.
- Số siêu thị ở tab Retailer Data. Siêu thị bán cả lúc PG không có ca, nên chỉ phần PG khai cao hơn siêu thị mới bất thường.

## Đề xuất đặt hàng (kho.html)
- Tồn, số bán, PO luôn lưu theo số lẻ (chai, túi, hộp). Số lẻ trong 1 thùng lấy ở cột Packing Size của Master Data, sửa trong Sheet là web nhận ngay. Trang kiểm kho và kiểm chéo nhập được thùng và lẻ, máy chủ tự đổi, mọi lần gửi đều có bảng xác nhận.
- Đề xuất = bán TB/ngày × (ngày giao + ngày đủ bán) − tồn − đang giao, làm tròn lên thùng.

## Mở đợt kiểm
- `dot.js`, dùng ở kho.html và foc.html: chọn cả chuỗi hoặc từng cửa hàng, cho hàng bán, FOC hoặc cả hai.

## Đổi tên chuỗi và chuẩn hoá tên (`quanly.html`, `sach.js`)
- Tab **Chuỗi** > Sửa: tên và giờ ca của 1 chuỗi. Đổi tên nhiều chuỗi: sửa nhiều chuỗi 1 lần, xem trước rồi mới lưu. Tên mới được ghi vào mọi tab (số bán, giá, khuyến mãi, giờ ca, danh mục SKU...). Mã cửa hàng giữ nguyên.
- Tab **Chuẩn hoá tên**: dò các tên viết lệch hoa thường, khoảng trắng, dấu ngoặc rồi đưa về 1 kiểu, tên nào cũng gõ lại theo ý được. Tên cũ và mới ghi ở tab `Data Clean Log`.
- Chỉ sửa chữ, không đụng số lượng, giá, ngày, mã, PIN.

## Giao diện (`app.css`, `theme.js`, `admin.js`)
- Mọi màu lấy từ biến CSS (`--main`, `--rail`, `--card`...). Không viết mã màu cứng trong trang, nếu không chế độ tối sẽ bị lệch.
- `theme.js` nạp trong `<head>`: màu mặc định là xanh logo Ouji (#14529d), 6 màu có sẵn, màu tự chọn, chế độ Sáng, Tối, Theo máy. Lưu trong `localStorage` (`pg_accent`, `pg_mode`) nên chỉ đổi trên máy đó. Màu quá nhạt được tự chỉnh đậm để đọc được.
- Bảng báo cáo gửi Zalo (`#rp`) luôn nền trắng nhờ `uiPaper()`.
- Menu PG Lead ở `admin.js`: máy tính là thanh bên trái, điện thoại là thanh dưới. Thêm trang mới thì thêm vào mảng `G`.
- Danh sách dài: thêm `<input data-find="id">` là có ô tìm. Bộ lọc thêm lớp `flt` thì tự thu gọn trên điện thoại.
- Bảng dùng `TB(tiêu đề, dòng, câu khi trống, {rs, t, c})`: từ 4 cột trở lên thì trên điện thoại tự đổi thành từng mục có nhãn, không phải kéo ngang.
- Tab trong trang: `<button data-tab="x">` và `<section data-pane="x">`, 1 khối thuộc nhiều tab thì ghi `data-pane="x y"`. Tab đang mở nằm ở cuối địa chỉ (`kho.html#nhap`).
- Hỏi lại trước khi làm: `ask_({t, s, h, ok, bad})`, không dùng `confirm()` của trình duyệt. Lỗi: `err()` dính dưới đầu trang. Xong 1 việc nhỏ: `toast()`. Ba hàm này nằm trong `lang.js`.

## Ngôn ngữ (`lang.js`)
- 3 nút VI+EN, VI, EN có ở đầu mọi trang, cả trang PG. Chọn ở trang nào thì mọi trang trên máy đó theo (`pg_lang`). Chưa chọn thì trang PG Lead mở song ngữ, trang PG mở tiếng Việt.
- `T(vi, en)` dùng trong HTML, `P(vi, en, ngăn cách)` dùng trong chữ thuần. Câu tiếng Anh có số thì viết `() => ...` để số viết kiểu Anh. Chữ có sẵn trong trang thì ghi `data-en`, `data-ph`, `data-al`.

## Việc cần xử lý (`viec.js`, hàm `todo_` trong Code.gs)
- Gồm: báo giá sai chờ duyệt, yêu cầu sửa số, hàng tặng nhận lệch, món đã bán hoặc đang bán mà chưa có giá, PG chưa nhập số, hàng tặng chưa xác nhận, đợt kiểm chưa xong, hàng sắp hết, tồn âm, PO quá hẹn, target, lịch, giá tháng mới, Packing Size.
- Mỗi việc ghi món nào, cửa hàng nào, ai, từ ngày nào, cách xử lý và nút làm luôn. Kết quả được nhớ 10 phút trong tab trình duyệt, ghi gì mới thì lấy lại.
- Nút Tải file giá tạo sẵn file mẫu chỉ gồm các món còn thiếu giá, ngày áp dụng điền từ ngày bán đầu tiên.
- Phông Ouji VN là bản chỉnh của Be Vietnam Pro, giấy phép OFL trong `f/OFL.txt`.

## Xoá chuỗi, cửa hàng
- Xoá là đưa vào mục **Đã xoá** (thuộc tính `BIN`), không đụng dữ liệu trong Sheet, khôi phục được.
- **Xoá hẳn** bỏ cửa hàng, danh mục SKU, giá, giờ ca. Số bán, kiểm kho, PO cũ vẫn nằm trong Sheet nhưng không vào báo cáo. Mã cửa hàng đã xoá hẳn (`GONE`) không dùng lại.

## Báo cáo ngày (`baocao.html`)
- Thứ tự đọc: kết luận, 4 số chính, phần thiếu nằm ở đâu, việc cần xử lý, bảng chuỗi và cửa hàng, từng ngày, nhãn hàng, SKU, năng suất PG. Tiêu đề mỗi phần tự viết theo số.
- Màu ở cột Đạt so với nhịp tháng: từ 99,5% nhịp là xanh, từ 85% là vàng, dưới nữa là đỏ. Hai ngày đầu tháng chưa tính nhịp và dự kiến.
- So với tuần trước, tháng trước lấy từ `compare_()`. Tháng trước nhập thiếu ngày (dưới 60%) thì không so.
- Ảnh gửi sếp: 2 ảnh chụp đúng báo cáo đang xem, theo ngôn ngữ và đơn vị tiền đang chọn. Ảnh 1 là kết quả, việc cần xử lý và từng cửa hàng. Ảnh 2 là từng ngày, nhãn hàng, SKU, PG. Hàm `parts()` dựng từng phần cho cả màn hình và ảnh, `pages()` chia thành 2 ảnh, bề rộng tự nới tới khi ảnh vừa khung đứng.
- Món đã bán mà chưa có giá thì doanh số chưa tính: báo cáo ghi rõ món, số lượng, cửa hàng. PG bán quá nửa là món chưa có giá thì không xếp hạng.
- Link trong menu tự gắn số bản `?v=` để trình duyệt không mở lại trang cũ.

## Trang PG (`index.html`, `kiemkho.html`, `kiemcheo.html`, `pg.js`, `cam.js`, `pwa.js`)
- `pg.js`: đăng nhập, gọi máy chủ, thanh lọc và tìm sản phẩm. `cam.js`: chụp ảnh có định vị, bảng xác nhận trước khi gửi, ô nhập thùng và lẻ.
- Thứ tự: việc cần làm, hôm nay và mục tiêu, ca (tự thu gọn khi đã có giờ), sản phẩm, hàng tặng. Phím Enter nhảy sang ô kế tiếp.
- Việc cần làm gồm ngày có ca mà chưa nhập số (bấm vào là nhập bù), hàng tặng chờ xác nhận, đợt kiểm kho, kiểm chéo, chụp giá kệ.
- 7 ngày liền không có ca nào trong lịch thì hiểu là PG Lead chưa xếp lịch, trang để sẵn Đi làm chứ không báo nghỉ.
- Thanh dưới báo Chưa gửi, Đã gửi mấy giờ, hoặc Mất mạng. Gửi xong hiện hộp xác nhận.
- Kiểm kho: mỗi món 1 dòng, có mục **Chưa đếm** để rà món còn sót.
- `pwa.js` và `*.webmanifest`: gợi ý thêm trang ra màn hình chính. Bấm Để sau thì 30 ngày mới nhắc lại.

## Logo
- `f/logo.png` (biểu tượng), `f/logo-chu.png` (chữ OUJI), `f/logo-full.png` (đủ cả hai), cắt từ file logo gốc. Nền đậm và chế độ tối tự đổi sang bản trắng bằng CSS.
- Icon: `f/ouji-64.png` cho tab trình duyệt, `f/ouji-180/192/512.png` và `ouji-mask.png` khi thêm web ra màn hình chính. Đổi icon thì đặt tên file mới để máy không giữ icon cũ.

## Duyệt giá hàng loạt (V38)
Trang Duyệt giá: xem Tất cả, Theo PG hoặc Theo cửa hàng; bấm tên là chọn hết yêu cầu của người đó, cửa hàng đó. Thanh dưới cùng có Duyệt và Không duyệt. Yêu cầu không có giá 1 sản phẩm, hoặc cùng món cùng nơi trùng ngày mà giá báo khác nhau, thì được để lại cho PG Lead duyệt từng cái. Lệnh máy chủ là `pricebulk`; máy chủ bản cũ chưa có thì trang gửi lần lượt từng `pricedo`.

## Giao PG kiểm tra giá (V39)
Trang Duyệt giá, tab Giao PG kiểm tra giá: chọn chuỗi, cửa hàng, sản phẩm (món vừa đổi giá, tất cả hoặc từng món), hạn và lời dặn. PG thấy việc ở đầu trang nhập số, làm ở `kiemgia.html`: từng sản phẩm chọn Đúng giá, Khác giá hoặc Không có trên kệ, kèm ảnh chụp tại cửa hàng. Khác giá thì gửi qua hộp báo giá dùng chung `giake.js` nên vào thẳng tab Chờ duyệt. Dữ liệu ở tab Price Rounds và Price Round Results, tự tạo khi dùng lần đầu. Phần giao diện của PG Lead nằm ở `dotgia.js`.
