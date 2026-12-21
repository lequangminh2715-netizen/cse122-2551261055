# Bài 26 – Đăng ký Câu lạc bộ Lập trình Web

Biểu mẫu dùng Bootstrap 6.0.0-alpha.2 để sinh viên nhập thông tin, chọn kỹ năng yêu thích và xem xác nhận đăng ký. Dữ liệu chỉ được xử lý trong trình duyệt và mất khi tải lại trang.

## Demo

### Máy tính · 1280 px

![Biểu mẫu hai cột khi mới mở, chọn sẵn HTML5 / CSS3 và ô cam kết](images/desktop.png)

### Điện thoại · 390 px

Sau khi chọn **JavaScript** và bấm **Đăng ký ngay**, thông báo xác nhận xuất hiện ngay dưới hai nút.

<img src="images/mobile.png" width="320" alt="Biểu mẫu một cột và thông báo đăng ký thành công cho Nguyễn Văn A, lớp 64KTPM1, kỹ năng JavaScript">

## Cấu trúc và chức năng

1. [index.html](index.html) đặt biểu mẫu `#frmClb` trong thẻ Card. Lưới `row g-5` chia các trường họ tên, mã sinh viên, email và lớp thành hai cột từ 768px. Trên màn hình nhỏ hơn, các trường xếp thành một cột.
2. Các trường dùng `form-field` để căn nhãn. Nhóm kỹ năng cho phép chọn một trong ba lựa chọn. Mặc định trang chọn **HTML5 / CSS3** và tích ô cam kết.
3. [css/style.css](css/style.css) giới hạn chiều rộng Card ở 720px và cho phép nội dung dài trong `#ketQua` xuống dòng. Hai nút **Nhập lại** và **Đăng ký ngay** dùng kiểu nút nền đặc của Bootstrap.

Bootstrap cung cấp các lớp `bg-1`, `py-7`, `p-7`, `row g-5` và `md:col-6`. Tệp CSS riêng dùng biến trong `:root` cho màu viền tiêu điểm, khoảng cách giữa các hàng nút và kích thước vùng chạm. Trang đổi màu theo chế độ sáng hoặc tối của thiết bị.

Dưới 768 px, ô nhập một dòng, danh sách lớp và hai nút cao ít nhất 44 px. Khi chiều rộng không quá 30 rem, hai nút xếp dọc. Trên màn hình rộng hơn, Flexbox căn hai nút sang phải. Dùng **Tab** để kiểm tra viền tiêu điểm trên các nút, nhóm kỹ năng và ô cam kết.

## Cách chạy (Installation)

Mở [index.html](index.html) bằng trình duyệt có kết nối Internet để tải CSS và JavaScript của Bootstrap từ jsDelivr. Không cần cài thêm thư viện. Giữ hai thư mục `css/` và `js/` cạnh tệp HTML.

## Sử dụng và kiểm tra (Usage)

1. Bấm **Đăng ký ngay** khi biểu mẫu còn trống để kiểm tra cảnh báo trường bắt buộc.
2. Nhập **Nguyễn Văn A**, mã sinh viên **2251172001** và email **sv@tlu.edu.vn**. Giữ lớp **64KTPM1**, chọn **JavaScript** và giữ dấu tích cam kết.
3. Bấm **Đăng ký ngay**. Trang hiện thông báo bên dưới biểu mẫu mà không tải lại.

   > Đăng ký thành công: Nguyễn Văn A (2251172001 - 64KTPM1) | Kỹ năng: JavaScript

4. Sửa một trường để kiểm tra thông báo tự ẩn. Bấm **Nhập lại** để khôi phục các lựa chọn mặc định và xóa nội dung đã nhập.

## Kiểm tra dữ liệu

[js/script.js](js/script.js) chặn tải lại trang bằng `preventDefault()`, kiểm tra biểu mẫu bằng `checkValidity()` và hiển thị lỗi bằng `reportValidity()`. Khi dữ liệu hợp lệ, thông báo trong `#ketQua` hiển thị họ tên, mã sinh viên, lớp và kỹ năng đã chọn.

| Trường hợp thử | Kết quả mong đợi |
|---|---|
| Họ tên hoặc mã sinh viên chỉ có khoảng trắng | Yêu cầu nhập lại trường đó |
| Email thiếu dấu @ | Trình duyệt báo email không hợp lệ |
| Bỏ tích ô cam kết | Chưa thể đăng ký |
| Đổi lớp và kỹ năng rồi gửi lại | Nội dung xác nhận khớp với lựa chọn mới |
| Bấm **Nhập lại** | Ẩn thông báo, chọn lại 64KTPM1 và HTML5 / CSS3, tích ô cam kết |

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
