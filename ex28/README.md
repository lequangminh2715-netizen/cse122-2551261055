# Bài 28 – Khám phá điểm đến

## Demo

### Máy tính · 1280 px

![Trang mở ở ảnh Vịnh Hạ Long và tab Giới thiệu](images/desktop.png)

### Điện thoại · 390 px

<img src="images/mobile.png" width="320" alt="Ảnh Hang Sơn Đoòng và tab Lịch trình hiển thị hành trình ba ngày">

## Giao diện và chức năng

Bộ trình chiếu `#trinh` có ba ảnh kèm chú thích, hai nút điều hướng và ba nút chỉ mục. Ba tab bên dưới hiển thị thông tin hành trình. Trang dùng các điều khiển có sẵn của Bootstrap và chuyển ảnh thủ công.

## Cài đặt và sử dụng (Installation / Usage)

Mở [index.html](index.html) bằng trình duyệt có kết nối Internet để tải CSS và JavaScript dạng module của Bootstrap 6.0.0-alpha.2 từ jsDelivr. Giữ thư mục `images/` cạnh tệp HTML. Không cần cài thêm thư viện.

1. Trang mở ở ảnh **Vịnh Hạ Long** và tab **Giới thiệu**.
2. Dùng **Tiếp**, **Trước** hoặc nút chỉ mục để chọn ảnh. Kiểm tra chú thích khớp với từng điểm đến.
3. Chọn **Lịch trình** để xem ba ngày di chuyển, sau đó chọn **Chi phí** để xem giá 4.900.000đ/người.

## Kiểm tra bố cục

[css/style.css](css/style.css) giới hạn chiều rộng nội dung ở 900 px. Ảnh cao 360 px và dùng `object-fit: cover` để giữ tỉ lệ khi cắt ảnh. Thu hẹp cửa sổ để kiểm tra chú thích luôn nằm phía trên hàng điều khiển. Ở chiều rộng tối đa 36 rem, các nút điều hướng và tab cao ít nhất 44 px để dễ chạm.

## Ghi chú kỹ thuật

Bootstrap 6 cung cấp các lớp `bg-1`, `fg-primary`, `carousel-overlay` và `nav-pills`. Các nút dùng `data-bs-target` để chọn bộ trình chiếu hoặc nội dung tab. JavaScript dạng module của Bootstrap xử lý chuyển ảnh và chuyển tab.

Trên máy tính, lớp `mb-12` đặt chú thích cách đáy ảnh 3 rem (48 px ở cỡ chữ mặc định). Trên màn hình rộng tối đa 36 rem, CSS tăng khoảng cách lên 4,5 rem để chừa chỗ cho nút cảm ứng.

Ảnh đầu được ưu tiên tải. Hai ảnh tiếp theo dùng `loading="lazy"`. Cả ba dùng `decoding="async"`. Ảnh Vịnh Hạ Long trong bộ tài nguyên hiện có là cảnh thuyền giữa các đảo đá, khác ảnh bãi biển trong mẫu.

Dùng **Tab** để kiểm tra viền tiêu điểm trên các điều khiển. Trang tự chọn bảng màu sáng hoặc tối theo thiết bị.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
