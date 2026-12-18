# Bài 23 – Thư viện ảnh nghệ thuật

Thư viện giới thiệu sáu địa danh Việt Nam. Mục tiêu của bài là dùng CSS để phóng to ảnh trong khung khi rê chuột và hiển thị tên địa danh ở đáy ảnh.

## Tiến độ CSS – Phần 1/3

[index.html](index.html) chứa sáu thẻ `figure`. Mỗi thẻ có một `img` với kích thước và mô tả thay thế, kèm `figcaption` ghi tên địa danh.

[css/style.css](css/style.css) thiết lập màu nền, căn giữa tiêu đề và chia lưới bằng CSS Grid. Các ảnh giữ tỉ lệ gốc nên chiều cao có thể khác nhau.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai23.html` trong đề được nộp dưới tên `ex23/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex23\index.html
```

## Cách sử dụng và kiểm tra (Usage)

Thu hẹp cửa sổ trình duyệt để kiểm tra bố cục. Lưới có ba cột từ 769 px, hai cột ở 481–768 px và một cột ở 480 px trở xuống. Khoảng cách giữa các ô là 16 px.

Đối chiếu chú thích với tên ảnh trong thư mục `images/`.

| Chú thích | Tệp ảnh |
| --- | --- |
| Vịnh Hạ Long | `1-vinh-ha-long.jpg` |
| Hang Sơn Đoòng | `2-son-doong.jpg` |
| Thác Bản Giốc | `3-thac-ban-gioc.jpg` |
| Fansipan | `4-fansipan.jpg` |
| Đồng bằng sông Cửu Long | `5-mekong.jpg` |
| Động Phong Nha | `6-phong-nha.jpg` |

## Phần còn lại

- **Tài nguyên** – Sáu ảnh đã có trong bản làm việc trên máy. Nếu thư mục `ex23/images/` chưa có trong bản tải về, trình duyệt sẽ hiển thị văn bản thay thế.
- **CSS 2/3** – Đặt ảnh cao 180 px, dùng `object-fit: cover`, bo góc và thêm bóng cho khung.
- **CSS 3/3** – Thêm lớp phủ chuyển sắc và hiệu ứng phóng to `scale(1.12)` khi rê chuột.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
