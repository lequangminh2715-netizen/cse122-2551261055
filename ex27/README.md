# Bài 27 – Danh lam thắng cảnh

## Demo

### Máy tính · 1280 px

![Ba thẻ địa danh với các nút Chi tiết thẳng hàng và mục Kinh nghiệm du lịch đang mở](images/desktop.png)

### Điện thoại · 390 px

<img src="images/mobile.png" width="320" alt="Hộp thoại Hang Sơn Đoòng hiển thị lịch trình sau khi chọn Chi tiết">

## Giao diện và tương tác

Ba thẻ địa danh dùng chung hộp thoại `#md`. Khi mở hộp thoại, sự kiện `show.bs.dialog` lấy tên và thông tin từ nút **Chi tiết**. Hai mục hỏi đáp dùng `details` cùng tên để mỗi lần chỉ mở một mục.

Lịch trình và ghi chú về vé chỉ dùng để minh họa. Hộp thoại chưa ghi giá vé cụ thể cho từng nơi. Khoảng tiền trong mục **Chi phí dự kiến** là chi phí chung cho chuyến đi.

## Cài đặt và sử dụng (Installation / Usage)

Mở [index.html](index.html) bằng trình duyệt có kết nối Internet để tải CSS và JavaScript dạng module của Bootstrap 6.0.0-alpha.2 từ jsDelivr. Giữ hai thư mục `css/` và `images/` cạnh tệp HTML. Không cần cài thêm thư viện.

1. Thu nhỏ và mở rộng cửa sổ. Lưới có một cột dưới 576px, hai cột từ 576px và ba cột từ 1024px.
2. Bấm **Chi tiết** từng thẻ, đối chiếu tên địa danh rồi đóng bằng nút **Đóng** hoặc phím Esc.
3. Mở **Chi phí dự kiến** và kiểm tra **Kinh nghiệm du lịch** tự thu lại.

## Hiển thị trên các thiết bị

[css/style.css](css/style.css) đặt ảnh cao 175 px và dùng `object-fit: cover` để giữ tỉ lệ. Ảnh dùng `loading="lazy"` và `decoding="async"`. Flexbox căn các nút **Chi tiết** sát đáy thẻ. Trên màn hình rộng tối đa 576 px, nút và tiêu đề câu hỏi cao ít nhất 44 px để dễ chạm. Trang đổi màu theo chế độ sáng hoặc tối của thiết bị.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
