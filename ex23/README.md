# Bài 23 – Thư viện ảnh nghệ thuật

Thư viện giới thiệu sáu địa danh Việt Nam. Mục tiêu của bài là dùng CSS để phóng to ảnh trong khung khi rê chuột và hiển thị tên địa danh ở đáy ảnh.

## Demo

### Máy tính · 1280 px · Chế độ sáng

![Sáu địa danh xếp thành hai hàng, mỗi hàng ba ảnh](images/desktop.png)

### Điện thoại · 390 px · Chế độ tối

<img src="images/mobile.png" width="260" alt="Sáu ảnh xếp dọc trên nền tối, tên địa danh ở đáy từng ảnh">

## Cấu trúc bài làm

[index.html](index.html) chứa sáu thẻ `figure`. Mỗi thẻ có một `img` với kích thước và mô tả thay thế, kèm `figcaption` ghi tên địa danh.

[css/style.css](css/style.css) thiết lập màu nền, căn giữa tiêu đề và chia lưới bằng CSS Grid. Mỗi khung ảnh cao 180 px, bo góc 12 px và có bóng nhẹ. Thuộc tính `object-fit: cover` giữ đúng tỉ lệ ảnh và cắt phần thừa. Tên địa danh nằm trên nền chuyển sắc đen ở đáy khung.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai23.html` trong đề được nộp dưới tên `ex23/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex23\index.html
```

## Cách sử dụng và kiểm tra (Usage)

Thu hẹp cửa sổ trình duyệt để kiểm tra bố cục. Lưới có ba cột từ 769 px, hai cột ở 481–768 px và một cột ở 480 px trở xuống. Khoảng cách giữa các ô là 16 px.

Rê chuột lên ảnh để phóng to 1,12 lần trong khung. Tên địa danh đứng yên và các ô bên cạnh không dịch chuyển. Khi bật giảm chuyển động trên thiết bị, ảnh giữ nguyên kích thước. Trên màn hình cảm ứng, tên địa danh luôn hiển thị mà không cần chạm.

## Ghi chú kỹ thuật

- Trang tự đổi màu theo `prefers-color-scheme` của thiết bị. Để thử, đổi chế độ sáng hoặc tối của hệ thống khi đang mở trang.
- Khi thiết bị hỗ trợ rê chuột và người dùng không yêu cầu giảm chuyển động, ảnh phóng to trong 0,4 giây. Trên thiết bị chỉ có cảm ứng, trang ẩn hướng dẫn rê chuột và giữ chú thích ở đáy ảnh. Các hiệu ứng đều dùng CSS.
- Ảnh đầu tải ngay. Năm ảnh còn lại dùng `loading="lazy"` để trình duyệt quyết định thời điểm tải khi ảnh gần vùng hiển thị. Cả sáu ảnh dùng `decoding="async"`.
- Bộ ảnh hiện có cùng tên tệp và thứ tự địa danh với đề, nhưng hình chụp khác ảnh mẫu.

## Danh sách ảnh

| Chú thích | Tệp ảnh |
| --- | --- |
| Vịnh Hạ Long | `1-vinh-ha-long.jpg` |
| Hang Sơn Đoòng | `2-son-doong.jpg` |
| Thác Bản Giốc | `3-thac-ban-gioc.jpg` |
| Fansipan | `4-fansipan.jpg` |
| Đồng bằng sông Cửu Long | `5-mekong.jpg` |
| Động Phong Nha | `6-phong-nha.jpg` |

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
