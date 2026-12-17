# Bài 13 – Đồng hồ số điện tử thời gian thực

Mục tiêu của bài là hiển thị giờ hệ thống theo định dạng `hh:mm:ss` bằng ảnh LED 7 thanh và thay đổi lời chào theo thời điểm trong ngày.

## Giai đoạn đầu

- [index.html](index.html) chia mặt đồng hồ thành ba cặp chữ số giờ, phút và giây, ngăn cách bằng hai dấu hai chấm. Bên dưới là lời chào mặc định “Xin chào!”.
- [css/style.css](css/style.css) khai báo các biến màu, đặt nền xám nhạt và căn giữa khung chính có chiều rộng tối đa 640 px.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai13.html` trong đề được nộp dưới tên `ex13/index.html`. Mở trực tiếp [index.html](index.html) trong trình duyệt hoặc chạy lệnh sau bằng PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex13\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. Mở trang và kiểm tra vị trí của đồng hồ cùng lời chào trên nền xám nhạt.
2. Thu hẹp cửa sổ trình duyệt. Khung chính co theo chiều rộng màn hình và vẫn nằm giữa trang.
3. Ở giai đoạn này, trình duyệt có thể hiển thị biểu tượng ảnh bị thiếu cùng các ký tự thay thế `0` và `:`. Đồng hồ chưa chạy và lời chào chưa thay đổi theo giờ.

## Phần còn lại

- Bổ sung mười ảnh chữ số từ `images/00.gif` đến `images/09.gif` và ảnh dấu hai chấm nhấp nháy `images/haicham.gif`.
- Hoàn thiện nền đen của mặt đồng hồ và định dạng khung lời chào.
- Viết `js/script.js` để đọc giờ hệ thống, tách hàng chục và hàng đơn vị, cập nhật ảnh mỗi giây bằng `setInterval` và chọn lời chào phù hợp.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
