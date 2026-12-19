# Bài 23 – Thư viện ảnh nghệ thuật

Thư viện giới thiệu sáu địa danh Việt Nam. Mục tiêu của bài là dùng CSS để phóng to ảnh trong khung khi rê chuột và hiển thị tên địa danh ở đáy ảnh.

## Giao diện – Hoàn thành CSS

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

Đối chiếu chú thích với tên ảnh trong thư mục `images/`.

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
