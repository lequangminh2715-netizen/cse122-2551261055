# Bài 13 – Đồng hồ số điện tử thời gian thực

Mục tiêu của bài là hiển thị giờ hệ thống theo định dạng `hh:mm:ss` bằng ảnh LED 7 thanh và thay đổi lời chào theo thời điểm trong ngày.

## Tiến độ – Hoàn thành khung HTML và CSS tổng thể

- [index.html](index.html) hiển thị `--:--:--` và lời chào “Xin chào!”. Đây là trạng thái chờ, đồng hồ chưa đọc giờ hệ thống.
- Mẫu `<template id="mau-led">` chứa ba cặp chữ số giờ, phút, giây và hai dấu hai chấm. Mỗi cặp có vị trí riêng cho hàng chục và hàng đơn vị. Trình duyệt chưa tải ảnh trong mẫu nên không hiện biểu tượng ảnh lỗi.
- [css/style.css](css/style.css) khai báo các biến màu, đặt nền xám nhạt và căn giữa khung chính có chiều rộng tối đa 640 px.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai13.html` trong đề được nộp dưới tên `ex13/index.html`. Mở trực tiếp [index.html](index.html) trong trình duyệt hoặc chạy lệnh sau bằng PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex13\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. Mở trang và kiểm tra vị trí của đồng hồ cùng lời chào trên nền xám nhạt.
2. Thu hẹp cửa sổ trình duyệt. Khung chính co theo chiều rộng màn hình và vẫn nằm giữa trang.
3. Mở công cụ nhà phát triển, tìm `#mau-led` trong thẻ **Elements** và kiểm tra sáu ảnh `.chu-so` cùng hai ảnh `.hai-cham`.

## Phần còn lại

- Bổ sung mười ảnh chữ số từ `images/00.gif` đến `images/09.gif` và ảnh dấu hai chấm nhấp nháy `images/haicham.gif`.
- Hoàn thiện nền đen của mặt đồng hồ và định dạng khung lời chào.
- Tạo `js/script.js` và nạp trước thẻ đóng `body`. Khi ảnh sẵn sàng, chèn nội dung mẫu vào `#mat-dong-ho`, cập nhật nhãn thời gian cho trình đọc màn hình, tách chữ số và cập nhật đồng hồ mỗi giây bằng `setInterval`. Lời chào sẽ thay đổi theo giờ hệ thống.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
