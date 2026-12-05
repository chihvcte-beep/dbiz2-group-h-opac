# Phân công nhóm H: sửa màn hình sau đợt rà soát 03/12 (hạn 21:30 ngày 04/12/2026)

| | |
|---|---|
| Người giao | Chi |
| Ngày giao | 03/12/2026 |
| Hạn nộp | **21:30 ngày 04/12/2026** (tất cả mọi người) |
| Căn cứ | Rà soát 15 màn hình và 5 hộp thoại ngày 03/12/2026, so với screen spec, sơ đồ AD/SD, screen-transition, usage-flow, fr-list và ui-conventions |
| Quyết định mới | D88 đến D103 trong [decision-index.md](decision-index.md#group-decisions-03122026) |
| Luật giao diện | [ui-conventions.md](../external-design/ui-conventions.md) **v0.16** (Linh duyệt) |

Kết quả chung: **mã FR/UC đã đủ** (mỗi spec có mục Linked requirements như mẫu của thầy), **mọi chức năng đều đi
tối đa 2 màn hình** khi đã đăng nhập. File này chỉ liệt kê những chỗ còn phải sửa trên spec, notes và mockup.

## 0. Đọc trước khi làm

### Lấy bản mới nhất về (pull) trước khi sửa

Chi đã sửa sẵn các phần chung, **các bạn không sửa lại**:

| Đã sửa | File |
|---|---|
| Các dòng D88–D103 | [decision-index.md](decision-index.md) |
| ui-conventions v0.16: MSG-19, MSG-20, cột "Kind" của bảng câu chữ, thành phần Row notice, các luật mới | [ui-conventions.md](../external-design/ui-conventions.md) |
| FR-02-11, FR-04-20, FR-02-23 | [fr-list.md](../function-list/fr-list.md) |
| AD-UC-01, 04, 07, 08, 10, 13; SD-UC-04, 10, 13 | [docs/activity/](../activity/activity-index.md), [docs/use-case/](../use-case/sequence-index.md) |
| screen-transition v1.4, usage-flow v1.2, bảng nút sơ đồ của screen-list | [screen-transition.md](../external-design/screen-transition.md), [usage-flow.md](../external-design/usage-flow.md), [screen-list.md](../external-design/screen-list.md) |

### Quyết định mới (03/12/2026)

| ID | Nội dung ngắn | Ai làm theo |
|---|---|---|
| D88 | Bạn đọc chưa đăng nhập thấy link «Đăng nhập để sửa hoặc xoá đánh giá của bạn» dưới ô viết đánh giá; bấm vào mở M-F00-01 | Hoa |
| D89 | Sách chưa có vị trí kệ vẫn cho «Lưu vào danh sách», không có «Xem trên bản đồ» | Nhi |
| D90 | MSG-19 khi tác giả sửa / xoá đánh giá đã bị thư viện gỡ | Hoa |
| D91 | Trạng thái có thành phần mới thì có ảnh riêng; các câu Toast khác chỉ cần liệt kê trong bảng States của spec | Hoa, mọi người |
| D92 | Gửi thất bại dùng MSG-20 «Chưa gửi được…», không dùng MSG-04 «Không tải được trang…» | Hà, Hoa, Triệu |
| D93 | Không làm mờ nút chính chỉ vì chưa nhập; bấm thì kiểm tra và báo lỗi | Hà, Triệu |
| D94 | Chỉ hỏi xác nhận khi xoá / gỡ đánh giá; «Bỏ khỏi danh sách», «Bỏ qua báo cáo» làm ngay và hiện Toast | Hoa, Nhi |
| D95 | "Đã làm rồi" (đã lưu, đã báo cáo) là Toast thông tin; MSG-06, 07, 08 là loại cảnh báo | Hoa, Nhi |
| D96 | Hộp thoại xoá / gỡ: con trỏ đặt sẵn ở «Huỷ»; Esc đóng hộp thoại | Hoa |
| D97 | Giá trị kích thước lấy theo ui-tokens.css (không phải xuất lại ảnh vì việc này) | Linh |
| D98 | «Lưu sở thích» → «Lưu thay đổi»; thêm nhãn «Cập nhật tiến độ»; «Huỷ» thoát chế độ sửa | Triệu, Linh |
| D99 | Thứ tự sắp xếp; S-F03-02, S-F03-03 có «Xem thêm» mỗi lần 20 dòng | Nhi, Triệu, Hoa |
| D100 | Bộ biểu tượng; cắt nội dung đánh giá sau 4 dòng; câu hỏi trợ lý tối đa 500 ký tự; dấu kiểu mới «Xoá», «khoá» | mọi người |
| D101 | S-F02-03 thêm «Chọn cả trang» và vị trí kệ trên mỗi dòng | Hà |
| D102 | Thành phần mới **Row notice**: thông báo về một dòng nằm thay chỗ dòng vị trí kệ, không dùng Banner | Nhi, Hà, Linh |
| D103 | Nút chính của màn hình phía sau hộp thoại không tính vào luật "một nút chính" | không phải sửa |

### Việc chung cho mọi màn hình của mình

| # | AS IS (hiện tại) | TO BE (cần thành) |
|---|---|---|
| C1 | Ghi chú đầu file HTML ghi ui-conventions v0.8 … v0.12 | Ghi **v0.16** |
| C2 | Số đánh dấu (vòng tròn xanh) không theo thứ tự đọc, hoặc nằm bên phải / đè lên chữ | Số chạy từ trên xuống dưới, trái sang phải, không nhảy số; đặt ở **góc trên-trái, bên ngoài** phần tử (lệch −14px như `.num` trong ui-tokens.css). Đánh lại số thì sửa cả bảng thành phần trong spec và notes |
| C3 | Trạng thái đang tải có Skeleton nhưng không có ảnh đánh số, spec không có dòng Skeleton | Thêm dòng **Skeleton** vào bảng thành phần và xuất ảnh `<id>-loading-numbered.png` |
| C4 | Cột "Type" trong spec dùng tên tự đặt ("Headings", "Paragraph text"…) | Chỉ dùng tên ở **mục 3 của ui-conventions** |
| C5 | Có chỗ viết "..." | Dùng một ký tự "…" |
| C6 | Bảng ảnh (mục 2) trong spec ghi "không có ảnh đánh số" trong khi ảnh đã có, hoặc thiếu trạng thái | Bảng ảnh liệt kê **đúng mọi ảnh** đang có trong `screens/img/<id>/` |

Sửa HTML xong thì **xuất lại ảnh PNG** của các trạng thái đã đổi (ảnh thường + ảnh đánh số), cỡ 1080×2040 cho màn
bạn đọc và 1280×900 cho màn nhân viên (ui-conventions mục 8). Không sửa ảnh bằng tay.

### Quy định chung

- Spec và notes viết **tiếng Anh**; chữ trên màn hình tiếng Việt có dấu.
- Nhắc tới file khác thì gắn **link tương đối** và bấm thử.
- Không sửa [cost.md](../function-list/cost.md), không sửa decision-index, ui-conventions, sơ đồ AD/SD (Chi đã sửa).
  Thấy chỗ chưa hợp lý thì nhắn nhóm, không tự tạo quyết định mới.
- Làm xong: đẩy lên rồi nhắn nhóm "đã xong + tên màn hình".

## 1. Tổng quan

| # | Người | Màn hình / file | Số việc | Hạn |
|---|---|---|---|---|
| 1 | Hà | S-F00-01, S-F00-02, S-F02-03, M-F00-01, M-F02-03-01; mockup S-F00-03, S-F04-01 | 16 | 21:30 04/12 |
| 2 | Linh | ui-conventions (duyệt), ui-tokens.css, ui-components.html; spec S-F00-03, S-F04-01, S-F03-01 | 7 | **12:00 04/12** cho việc 2.1, còn lại 21:30 04/12 |
| 3 | Hoa | S-F02-01, S-F02-02, S-F02-04, M-F02-01-01, M-F02-01-02, M-F02-04-01 | 15 | 21:30 04/12 |
| 4 | Nhi | S-F01-01, S-F01-02, S-F03-03; mockup S-F03-01 | 13 | 21:30 04/12 |
| 5 | Triệu | S-F03-02, S-F03-06, S-F03-07 | 14 | 21:30 04/12 |

Thứ tự phụ thuộc: **Linh duyệt ui-conventions v0.16 trước 12:00 ngày 04/12** (việc 2.1). Nếu Linh đổi điều gì,
Linh nhắn nhóm ngay để các bạn sửa theo.

## 2. Chi tiết từng người

### 1. Hà

Files: [screen-spec-s-f00-01.md](../external-design/screens/specs/screen-spec-s-f00-01.md),
[s-f00-01.html](../external-design/screens/src/s-f00-01.html),
[s-f00-01-notes.md](../external-design/screens/notes/s-f00-01-notes.md),
[screen-spec-s-f00-02.md](../external-design/screens/specs/screen-spec-s-f00-02.md),
[s-f00-02.html](../external-design/screens/src/s-f00-02.html),
[s-f00-03.html](../external-design/screens/src/s-f00-03.html),
[s-f00-03-notes.md](../external-design/screens/notes/s-f00-03-notes.md),
[s-f04-01.html](../external-design/screens/src/s-f04-01.html),
[s-f04-01-notes.md](../external-design/screens/notes/s-f04-01-notes.md),
[screen-spec-s-f02-03.md](../external-design/screens/specs/screen-spec-s-f02-03.md),
[s-f02-03.html](../external-design/screens/src/s-f02-03.html),
[m-f00-01.html](../external-design/screens/src/m-f00-01.html).

| # | Chỗ sửa | AS IS | TO BE | Căn cứ |
|---|---|---|---|---|
| 1.1 | S-F00-01, S-F00-02, S-F00-03: trạng thái đang gửi (HTML s-f00-01 dòng 72–74, s-f00-02 dòng 92–94, s-f00-03 dòng 68–72) | Hiện Skeleton + nút chính mờ, vẫn giữ chữ cũ | **Không có Skeleton**. Nút chính đổi chữ thành «Đang gửi…» và bị khoá trong lúc gửi. Sửa dòng Loading trong bảng States của spec | ui-conventions §3 Skeleton; D93 |
| 1.2 | S-F00-01 (e3), S-F00-02 (e5), S-F00-03 (e2), S-F02-03 (e3): gửi thất bại | Banner MSG-04 «Không tải được trang…» | Banner lỗi **MSG-20** «Chưa gửi được. Bạn kiểm tra kết nối mạng rồi bấm Thử lại. Nội dung bạn nhập vẫn được giữ.» + nút «Thử lại»; số thẻ / mã / tài khoản vừa nhập vẫn còn trong ô | D92; FR-04-20 |
| 1.3 | S-F00-02: nút «Đăng nhập» | Có trạng thái nút «Đăng nhập» bị đổi thành nút phụ mờ | Nút «Đăng nhập» chỉ bị thay khi mã **không còn dùng được** (sai 5 lần, hết hạn, chưa gửi được): lúc đó nút chính là «Gửi mã mới». Khi ô mã còn trống, «Đăng nhập» vẫn là nút chính bấm được; bấm thì báo lỗi dưới ô | D93 |
| 1.4 | S-F00-01 notes và spec | Notes có #1–#8, HTML dùng thêm #9 (logo) | Thêm dòng **#9 Brand header** vào notes và bảng thành phần của spec; đánh lại số theo thứ tự đọc (logo ở trên cùng → #1) | C2 |
| 1.5 | S-F00-03 notes | Thiếu #9 (logo); notes gọi #4 là "Password input", spec gọi là "Text button" | Thêm #9 Brand header; #4 dùng **cùng một tên** ở notes và spec (ô mật khẩu = Password input; nút «Hiện» / «Ẩn» là một phần của nó). Báo Linh để sửa spec cho khớp | C2, C4 |
| 1.6 | S-F04-01 notes | Notes có #1–#7, thiếu #8 (logo); #8 đứng trước #2, #7 đứng trước #2 | Thêm #8 Brand header vào notes; đánh lại số theo thứ tự đọc. Báo Linh để sửa spec | C2 |
| 1.7 | Số đánh dấu S-F00-01 (dòng 24, 41), S-F00-02 (dòng 55: #13 nằm trên #3), S-F00-03 (dòng 34), S-F04-01 (dòng 24, 43) | Số sai thứ tự; kiểu `.num.after` đặt số bên phải phần tử | Đánh lại số; bỏ `.num.after`, đặt số ở góc trên-trái bên ngoài; xuất lại ảnh đánh số | C2 |
| 1.8 | S-F02-03: danh sách sách | Mỗi dòng chỉ có bìa, tên, tác giả, nhãn hình thức; muốn in cả trang phải tích từng cuốn | Mỗi dòng có thêm **dòng vị trí kệ** «Tầng 2 · Phòng R-204 · Kệ S-12»; trên danh sách có Checkbox **«Chọn cả trang»** (tích / bỏ tích 20 dòng của trang đang xem, tích ở trang khác vẫn giữ). Thêm 2 dòng vào bảng thành phần, bảng tương tác và mockup | D101 |
| 1.9 | S-F02-03: sách bị bỏ ra vì chưa có mã QR | Báo bằng Banner | Mỗi sách bị bỏ ra có **Row notice** (biểu tượng cảnh báo + chữ) nằm thay chỗ dòng vị trí kệ, ví dụ «Sách này chưa có mã QR nên chưa in được.»; Banner cảnh báo ở đầu trang chỉ còn câu tóm tắt số sách bị bỏ ra | D102 |
| 1.10 | S-F02-03: biểu tượng Banner cảnh báo (dòng 291, 368, 406) | Dùng biểu tượng "!" của lỗi | Dùng **biểu tượng tam giác cảnh báo**; "!" chỉ dùng cho lỗi | D100 (bộ biểu tượng) |
| 1.11 | M-F02-03-01 (dòng 50–51) | Hộp thoại dính sát mép trên; ghi chú nói "ngoại lệ §3" (ngoại lệ đó chỉ nói về chiều rộng) | Hộp thoại cao hơn khung: đặt **cách mép trên 32px** và **cuộn bên trong**. Sửa ghi chú: "ui-conventions v0.16 §3 Modal" | ui-conventions §3 Modal |
| 1.12 | S-F02-03: trạng thái "success" (dòng 360) | Thực ra là bản xem trước một phần sách; không có trạng thái sau khi bấm «Đã in xong» | Đổi tên trạng thái đó thành `partial`. Thêm **trạng thái thành công thật**: danh sách đã bớt các sách vừa in, Toast ví dụ «Đã ghi nhận in nhãn cho 3 sách.»; thêm vào bảng States và xuất ảnh | ui-conventions §3 Rules (đủ 5 trạng thái); FR-02-08 |
| 1.13 | S-F02-03: dữ liệu mẫu (dòng 718–741) | "Sách mẫu 01 … 24" | Tên sách thật, giống bộ sách mẫu của các màn khác | ui-conventions §8 Sample data |
| 1.14 | S-F02-03: dòng trang A4 trong xem trước (dòng 715) và `line-height: 1.25` (dòng 55) | Dùng class Selection counter cho "Trang A4 1 / 2 · 25 nhãn"; line-height 1.25 không có trong token | Dùng **Page status** «Trang 1 / 2» và **Count text** «25 nhãn»; line-height theo token (1.3 tiêu đề, 1.5 nội dung) | ui-conventions §3, §6 |
| 1.15 | S-F02-03: bộ lọc «Đã in nhãn» khi trống (dòng 581) | Chỉ có câu báo, không chỉ bước tiếp | Thêm bước tiếp, ví dụ «Chưa có sách nào được in nhãn. Hãy chọn Chưa in nhãn để in nhãn lần đầu.» | ui-conventions §4 Empty state |
| 1.16 | Spec S-F02-03 | Chưa nhắc D83; chưa có ảnh lỗi "chưa chọn sách để in lại" (AD-UC-10 s19); cột Type ghi Pagination là "Secondary button" (dòng 68) | Thêm một dòng SR cho D83 (sách quay lại danh mục giữ mã QR, chỉ vào «Chưa in nhãn» nếu chưa từng in); vẽ và xuất ảnh trạng thái lỗi in lại; Type = "Pagination" | D83; C4 |

Việc nhỏ: ghi chú đầu [m-f00-01.html](../external-design/screens/src/m-f00-01.html) (dòng 11) nói "chỉ xuất ảnh
#default" trong khi đã có ảnh chatbot và recommendations, sửa lại cho đúng.

**Xong khi:** không màn nào của Hà dùng Skeleton lúc gửi hay MSG-04 lúc gửi lỗi; S-F02-03 có «Chọn cả trang», vị
trí kệ, Row notice và trạng thái thành công thật; số đánh dấu đúng thứ tự trên mọi ảnh.

### 2. Linh

Files: [ui-conventions.md](../external-design/ui-conventions.md),
[ui-tokens.css](../external-design/screens/src/ui-tokens.css),
[ui-components.html](../external-design/screens/src/ui-components.html),
[screen-spec-s-f00-03.md](../external-design/screens/specs/screen-spec-s-f00-03.md),
[screen-spec-s-f04-01.md](../external-design/screens/specs/screen-spec-s-f04-01.md),
[screen-spec-s-f03-01.md](../external-design/screens/specs/screen-spec-s-f03-01.md).

| # | Chỗ sửa | AS IS | TO BE | Căn cứ |
|---|---|---|---|---|
| 2.1 | ui-conventions (**trước 12:00 04/12**) | Bản v0.16 do Claude viết nháp | Linh đọc các phần mới (đối chiếu với D88–D103). Đồng ý thì bỏ chữ "(draft by Claude, for Linh to review)" ở dòng Version; có ý khác thì nhắn Chi và nhóm ngay | D88–D103 |
| 2.2 | ui-tokens.css | Chưa có class cho Row notice; `.text-link` (dòng 195) không có chiều cao tối thiểu | Thêm `.row-notice` (một dòng, biểu tượng 20px + chữ nhỏ, không khung; biến thể cảnh báo và thông tin). `.text-link` trên màn bạn đọc có vùng bấm cao ít nhất 44px | D102; ui-conventions §5 |
| 2.3 | ui-components.html: tiêu đề hộp thoại (dòng 362) | «Gỡ đánh giá này?» | «Gỡ đánh giá?» | ui-conventions §1 |
| 2.4 | ui-components.html: cách hiện tin nhắn (dòng 340, 348, 349, 369) | «Đã bỏ qua báo cáo.» là Toast thông tin; lỗi lần sai thứ 5 và "chọn ít nhất 1 sách" là lỗi dưới ô | «Đã bỏ qua báo cáo.» là **Toast thành công**; lần sai thứ 5 và "chọn ít nhất 1 sách" là **Banner** (thông báo cho cả biểu mẫu / cả danh sách). MSG-07 giữ là cảnh báo (đúng D95) | D93, D95 |
| 2.5 | ui-components.html: danh sách thành phần | Thiếu 8 thành phần của v0.14 (Brand header, Book cover, Sign-in card, Sign-in required state, Data list, Count text, Page status, Hint text) và thành phần Row notice; còn nút «Đổi hình thức» | Thêm 9 thành phần trên và Checkbox «Chọn cả trang»; bỏ «Đổi hình thức»; xuất lại [ui-components.png](../external-design/screens/img/ui-components.png) | D98, D101, D102 |
| 2.6 | Spec S-F00-03 (dòng 50, 53) và S-F04-01 | S-F00-03: Type "Sign-in card (title)"; #4 khác tên với notes. S-F04-01: hai dòng mô tả dưới thẻ «In nhãn mã QR» và «Đánh giá bị báo cáo» không có trong bảng thành phần; thiếu #8 logo | S-F00-03: Type = "Sign-in card" (tiêu đề ghi ở cột Content); #4 cùng tên với notes của Hà. S-F04-01: ghi hai dòng mô tả vào dòng Menu tile; thêm dòng Brand header; số khớp với ảnh Hà đánh lại | C2, C4 |
| 2.7 | Spec S-F03-01 | Pagination ghi Type "Secondary button" (dòng 63); bảng ảnh nói empty, error, page-2 không có ảnh đánh số (dòng 36–40) | Type = "Pagination"; liệt kê đủ ảnh đánh số đang có; thêm SR "kết quả theo thứ tự danh mục" (D99) | C4, C6; D99 |

**Xong khi:** ui-conventions v0.16 được duyệt trước 12:00; ui-tokens.css và ui-components.html có đủ thành phần
của v0.16; ba spec dùng đúng tên thành phần.

### 3. Hoa

Files: [screen-spec-s-f02-01.md](../external-design/screens/specs/screen-spec-s-f02-01.md),
[s-f02-01.html](../external-design/screens/src/s-f02-01.html),
[screen-spec-s-f02-02.md](../external-design/screens/specs/screen-spec-s-f02-02.md),
[s-f02-02.html](../external-design/screens/src/s-f02-02.html),
[screen-spec-s-f02-04.md](../external-design/screens/specs/screen-spec-s-f02-04.md),
[s-f02-04.html](../external-design/screens/src/s-f02-04.html), notes của 3 hộp thoại
([m-f02-01-01](../external-design/screens/notes/m-f02-01-01-notes.md),
[m-f02-01-02](../external-design/screens/notes/m-f02-01-02-notes.md),
[m-f02-04-01](../external-design/screens/notes/m-f02-04-01-notes.md)).

| # | Chỗ sửa | AS IS | TO BE | Căn cứ |
|---|---|---|---|---|
| 3.1 | S-F02-01, S-F02-02: bạn đọc chưa đăng nhập | Không có cách nào để sửa / xoá đánh giá của mình (nút bị ẩn, D65) | Dưới ô viết đánh giá có Text link **«Đăng nhập để sửa hoặc xoá đánh giá của bạn»**, chỉ hiện khi chưa đăng nhập. Bấm → M-F00-01 → đăng nhập → quay lại đúng trang sách, đánh giá của mình hiện «Sửa» và «Xoá đánh giá». Thêm dòng vào bảng thành phần, bảng tương tác, vẽ vào trạng thái mặc định khi chưa đăng nhập | D88; AD-UC-04 v1.5 |
| 3.2 | S-F02-01, S-F02-02: chế độ sửa | Spec có nhưng mockup chưa vẽ | Vẽ trạng thái **sửa đánh giá**: ô nhập có sẵn nội dung cũ, nút chính «Lưu thay đổi», nút phụ «Huỷ» (thoát chế độ sửa không lưu); xuất ảnh + ảnh đánh số | D91, D98 |
| 3.3 | S-F02-01: sách không tồn tại | MSG-16 chưa vẽ | Vẽ trạng thái Empty MSG-16 «Không có đánh giá nào để hiển thị.» (không có ô viết đánh giá) | D91; FR-02-15 |
| 3.4 | S-F02-01, S-F02-02: sửa / xoá bị từ chối (spec dòng 72) | Một câu "không thuộc về bạn" cho mọi trường hợp; chưa vẽ | Hai trường hợp: (a) không phải đánh giá của mình → giữ câu cũ; (b) đánh giá của mình **đã bị thư viện gỡ** → Banner lỗi **MSG-19** «Đánh giá này đã bị thư viện gỡ nên bạn không sửa hoặc xoá được nữa.». Vẽ ảnh MSG-19 | D90; SD-UC-04 v2.3 |
| 3.5 | Các Toast | Chỉ vẽ «Đã đăng đánh giá.» | Không cần vẽ thêm; **liệt kê** trong bảng States của spec: «Đã cập nhật đánh giá.», «Đã xoá đánh giá.», «Đã gửi báo cáo.» | D91 |
| 3.6 | S-F02-01: báo cáo trùng (dòng 309) | Banner lỗi "đã báo cáo rồi" | **Toast thông tin** (biểu tượng i), giữ câu chữ | D95 |
| 3.7 | M-F02-01-01, M-F02-01-02 (s-f02-01 dòng 42, 528, 577) | Hộp thoại dính sát mép trên | Hộp thoại **ở giữa màn hình** theo cả chiều ngang và chiều dọc | ui-conventions §3 Modal |
| 3.8 | M-F02-01-01, M-F02-04-01 (notes) | Con trỏ vào nút đầu tiên là nút Xoá / Gỡ | Con trỏ đặt sẵn ở **«Huỷ»**; Esc đóng hộp thoại. Ghi vào notes | D96 |
| 3.9 | Câu báo lỗi dưới ô (s-f02-01 dòng 210, s-f02-02 dòng 290, spec S-F02-01 dòng 73) | Hai màn viết khác nhau, chỉ nói sai gì, không nói cách sửa; spec ví dụ một lỗi, mockup vẽ lỗi khác | Hai màn **dùng cùng câu**: trống → «Bạn chưa viết nội dung đánh giá. Hãy nhập ít nhất 1 ký tự.»; quá dài → «Đánh giá dài quá 2.000 ký tự. Hãy rút gọn bớt.». Spec và mockup cùng một ví dụ | ui-conventions §4 |
| 3.10 | S-F02-02 Error-3 (dòng 274, 290) | Vừa có Banner vừa có lỗi dưới ô cho cùng một lỗi | Chỉ còn **lỗi dưới ô** | ui-conventions §4 "Where messages go" |
| 3.11 | Spec S-F02-01 | Dòng 69: «Báo cáo đánh giá» kiểu `.danger`; dòng 100: Loading dùng Skeleton cho lưu / xoá / báo cáo; dòng 64 có "..." | «Báo cáo đánh giá» kiểu **thường**; Loading lúc gửi = nút «Đang gửi…» bị khoá; "…" | ui-conventions §3 Text button, Skeleton; C5 |
| 3.12 | Gửi lỗi (S-F02-01 e2, S-F02-02) | MSG-04 | **MSG-20**, nội dung đang viết vẫn giữ | D92 |
| 3.13 | Nội dung đánh giá dài (S-F02-01, S-F02-02, S-F02-04) | Không có luật cắt; S-F02-04 cắt một dòng tuỳ ý | Cắt sau **4 dòng** bằng "…" và Text button «Xem thêm» (mở hết ngay tại chỗ) | D100 |
| 3.14 | S-F02-04 (dòng 39, 44–65, 109, 115) | Thẻ trong hàng chờ là khối không bấm được bằng bàn phím; lề 16/24px; có `-4px`; chữ nội dung đậm 700 | Thẻ là **nút bấm được bằng bàn phím**, có viền focus, thẻ đang chọn có viền đỏ 2px + dấu tích; lề màn nhân viên **32px**; bỏ `-4px`; chữ nội dung tối đa 600. Spec thêm SR **"báo cáo cũ nhất xếp trước"**; «Đã bỏ qua báo cáo.» là Toast thành công | ui-conventions §5, §6; D94, D99 |
| 3.15 | Spec S-F02-01 dòng 48 | Nói M-F02-01-01 dùng lại trên S-F02-02 nhưng không có ảnh | Ghi rõ trong spec S-F02-02: "same modal as on S-F02-01, image `img/m-f02-01-01/`" (không cần vẽ thêm) | C6 |

**Xong khi:** S-F02-01 và S-F02-02 có link đăng nhập, chế độ sửa, MSG-16, MSG-19 (có ảnh); hộp thoại ở giữa; hai màn
cùng câu báo lỗi; S-F02-04 dùng được bằng bàn phím.

### 4. Nhi

Files: [screen-spec-s-f01-01.md](../external-design/screens/specs/screen-spec-s-f01-01.md),
[s-f01-01.html](../external-design/screens/src/s-f01-01.html),
[screen-spec-s-f01-02.md](../external-design/screens/specs/screen-spec-s-f01-02.md),
[s-f01-02.html](../external-design/screens/src/s-f01-02.html),
[screen-spec-s-f03-03.md](../external-design/screens/specs/screen-spec-s-f03-03.md),
[s-f03-03.html](../external-design/screens/src/s-f03-03.html),
[s-f03-01.html](../external-design/screens/src/s-f03-01.html).

| # | Chỗ sửa | AS IS | TO BE | Căn cứ |
|---|---|---|---|---|
| 4.1 | Spec S-F01-01: trạng thái "chưa có vị trí kệ" | Mockup có «Lưu vào danh sách» nhưng spec và sơ đồ cũ không nói | Ghi trong bảng States và SR: vẫn có **«Lưu vào danh sách»**, **không có «Xem trên bản đồ»**. Kiểm tra mockup không có nút bản đồ ở trạng thái này | D89; AD-UC-01 v1.3 |
| 4.2 | S-F01-02: lỗi mạng | Spec §7 và HTML không có trạng thái MSG-04 | Thêm trạng thái lỗi tải trang: Banner lỗi MSG-04 + «Thử lại»; thêm vào spec và xuất ảnh | FR-04-20 |
| 4.3 | S-F01-02: MSG-07 (dòng 70) và Error-3 (dòng 112–113) | MSG-07 là Banner lỗi; Error-3 vẫn vẽ sơ đồ tầng trong khi báo "bản đồ không hiển thị được" | MSG-07 là **Banner cảnh báo**; khi báo MSG-07 thì **không vẽ sơ đồ tầng**, chỉ còn thông tin vị trí kệ | D95; MSG-07 |
| 4.4 | S-F01-02: ô phòng (dòng 42, 98, 127, 140) và Skeleton (dòng 55–56) | Ô phòng không bấm được bằng bàn phím; Skeleton là các vạch kẻ | Ô phòng là **nút**, có viền focus; ô đã chọn có nền + dấu tích + chữ «Đã chọn». Skeleton vẽ thành **các ô phòng** | ui-conventions §3 Skeleton, §5 |
| 4.5 | S-F01-02: thông tin phòng (dòng 141) | Hiện trong một Banner thông tin | Hiện trong **thẻ (card)** thường; Banner chỉ dùng cho thông báo | ui-conventions §3 Banner |
| 4.6 | Spec S-F01-02 dòng 48–49 | Ghi error và error-menu không có ảnh đánh số | Liệt kê ảnh đánh số đang có | C6 |
| 4.7 | S-F03-03: MSG-06, MSG-18 (dòng 112, 125) | Banner nằm trong thẻ sách | **Row notice** thay chỗ dòng vị trí kệ: MSG-06 biểu tượng cảnh báo, MSG-18 biểu tượng thông tin, không khung, không nền | D102 |
| 4.8 | S-F03-03: tên trạng thái (dòng 116) và Skeleton (dòng 75) | Trạng thái tên "warning" nhưng dùng Banner thông tin; Skeleton không giống thẻ sách | Đặt tên trạng thái theo nội dung (ví dụ `withdrawn`); Skeleton vẽ như thẻ sách (khối bìa + 2 dòng) | ui-conventions §8, §3 |
| 4.9 | S-F03-03: danh sách dài | Không có luật | Sách **lưu gần nhất xếp trước**; hiện 20 dòng, nút «Xem thêm» thêm 20 dòng | D99 |
| 4.10 | Spec S-F03-03 dòng 41–49 | Bảng ảnh thiếu trạng thái Sign-in required | Thêm dòng ảnh `s-f03-03-sign-in-required.png` | C6 |
| 4.11 | S-F03-01 (dòng 99, 118) | Cả dòng sách là link, bên trong lại có link «Mở trên OPAC» (link lồng trong link) | Sách bản giấy: cả dòng là link sang trang chi tiết OPAC. Sách trực tuyến: dòng **không** là link, chỉ có «Mở trên OPAC». Không bao giờ lồng link | ui-conventions §3 Book row |
| 4.12 | S-F03-01: Skeleton (dòng 68–70), link (dòng 99) | Skeleton là vạch kẻ; link cao dưới 44px | Skeleton giống dòng sách; vùng bấm của link cao ít nhất 44px | ui-conventions §3, §5 |
| 4.13 | Ảnh đánh số khi đang tải | S-F01-01, S-F01-02, S-F03-01, S-F03-03 chỉ có `-loading.png` | Thêm `-loading-numbered.png` và dòng Skeleton trong spec | C3 |

**Xong khi:** S-F01-02 có trạng thái lỗi mạng và ô phòng dùng bàn phím được; S-F03-03 dùng Row notice; S-F03-01 không
còn link lồng nhau.

### 5. Triệu

Files: [screen-spec-s-f03-02.md](../external-design/screens/specs/screen-spec-s-f03-02.md),
[s-f03-02.html](../external-design/screens/src/s-f03-02.html),
[screen-spec-s-f03-06.md](../external-design/screens/specs/screen-spec-s-f03-06.md),
[s-f03-06.html](../external-design/screens/src/s-f03-06.html),
[screen-spec-s-f03-07.md](../external-design/screens/specs/screen-spec-s-f03-07.md),
[s-f03-07.html](../external-design/screens/src/s-f03-07.html).

| # | Chỗ sửa | AS IS | TO BE | Căn cứ |
|---|---|---|---|---|
| 5.1 | S-F03-02: nút lưu sở thích (dòng 219) | «Lưu sở thích» | **«Lưu thay đổi»** (sửa cả spec). «Cập nhật tiến độ» và «Huỷ» giữ nguyên, nay đã có trong bảng nhãn | D98 |
| 5.2 | S-F03-02: nhãn trạng thái đọc (dòng 30–49, 113, 164, 189, 339, 435) | Không có biểu tượng; kiểu viết riêng trong file | Dùng Status badge chung: «Đang đọc» biểu tượng đồng hồ, «Đã đọc xong» biểu tượng tích | ui-conventions §3 Status badge |
| 5.3 | S-F03-02: kích thước (dòng 118, 168, 193, 296, 305, 312, 343, 439) | Ghi thẳng 2px, 6px, 8px, 48px | Dùng biến token, mọi khoảng cách là bội số của 4px | ui-conventions §6 |
| 5.4 | S-F03-02: danh sách trống (dòng 238) | Biểu tượng quyển sách | Biểu tượng **đồng hồ** (chưa có lịch sử) | ui-conventions §3 Empty state |
| 5.5 | S-F03-02: ngày (dòng 120, 170, 195) | «Ngày mượn: 12/10/2026» | «Ngày mượn 12/10/2026» (không có dấu hai chấm) | ui-conventions §2 Reading dates |
| 5.6 | Spec S-F03-02: cột Type (dòng 61, 62, 64, 67, 70) | "Headings", "Book card", "Progress bar", "Text input" | "Section title", "Book row", "Progress bar & label", "Number input" | C4 |
| 5.7 | S-F03-02: danh sách dài, sắp xếp, lưu lỗi | Không có luật; lưu lỗi dùng MSG-04 | **Ngày gần nhất xếp trước**; 20 dòng + «Xem thêm»; «Vừa cập nhật» trong 1 phút đầu rồi đổi sang ngày; lưu lỗi dùng **MSG-20** | D92, D99, D100 |
| 5.8 | Spec S-F03-02 dòng 38–47 | Bảng ảnh thiếu Sign-in required | Thêm ảnh `s-f03-02-sign-in-required.png` | C6 |
| 5.9 | Spec S-F03-06: Purpose (dòng 29), bảng States (dòng 85, 86) | "dùng bộ lọc hình thức"; thẻ sách ghi #5, không có kết quả ghi #10 | «Lọc theo hình thức»; thẻ sách **#6**, không có kết quả **#11** | D46 |
| 5.10 | S-F03-06: chữ và mã (dòng 57–60, 65, 98, 175, 239) | "khóa"; `id="q-label"` lặp lại ở mọi trạng thái; lời chào dùng Empty state có tiêu đề | «khoá»; mỗi trạng thái một id riêng; lời chào là **Hint text** | D100; ui-conventions §3 |
| 5.11 | S-F03-06: nút «Gửi» và ô câu hỏi | «Gửi» bị làm mờ khi ô trống; không giới hạn độ dài | «Gửi» **luôn bấm được**: ô trống thì báo lỗi dưới ô «Bạn chưa nhập câu hỏi.»; câu hỏi tối đa **500 ký tự** (ghi trong cột Validation) | D93, D100 |
| 5.12 | S-F03-06: lỗi mạng (trạng thái Error-2) | MSG-04 | **MSG-20**, câu hỏi vẫn còn trong ô. Ghi thêm: sau «Để sau» màn hình giữ nguyên, bấm «Gửi» thì hỏi đăng nhập lại (không có trạng thái Sign-in required) | D74, D92, D100; AD-UC-08 v1.5 |
| 5.13 | Spec S-F03-07 dòng 86, 40–47 | Trạng thái Sign-in required ghi "Header #1–#3 without «Sở thích»" trong khi #3 chính là «Sở thích»; bảng ảnh thiếu trạng thái này | Ghi "Header **#1–#2**, without «Sở thích» (#3)"; thêm ảnh `s-f03-07-sign-in-required.png` vào bảng | D68; C6 |
| 5.14 | S-F03-07 (dòng 33, 135) | Ghi chú nói «Sở thích» cao 36px; link cao dưới 44px | Ghi chú sửa thành 44px; vùng bấm của link cao ít nhất 44px | ui-conventions §5 |

**Xong khi:** S-F03-02 dùng «Lưu thay đổi», nhãn trạng thái có biểu tượng và chỉ dùng token; S-F03-06 không làm mờ
«Gửi» và dùng MSG-20; spec S-F03-07 không còn tự mâu thuẫn.
