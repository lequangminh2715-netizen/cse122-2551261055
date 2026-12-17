# Bài 23 – Thư viện ảnh nghệ thuật

Thư viện giới thiệu sáu địa danh Việt Nam. Mục tiêu của bài là dùng CSS để phóng to ảnh trong khung khi rê chuột và hiển thị tên địa danh ở đáy ảnh.

## Giai đoạn đầu

[index.html](index.html) chứa sáu thẻ `figure`. Mỗi thẻ có một `img` với kích thước và mô tả thay thế, kèm `figcaption` ghi tên địa danh.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai23.html` trong đề được nộp dưới tên `ex23/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex23\index.html
```

## Cách sử dụng và kiểm tra (Usage)

Kiểm tra thứ tự chú thích và tên ảnh tương ứng trong thư mục `images/`.

| Chú thích | Tệp ảnh |
| --- | --- |
| Vịnh Hạ Long | `1-vinh-ha-long.jpg` |
| Hang Sơn Đoòng | `2-son-doong.jpg` |
| Thác Bản Giốc | `3-thac-ban-gioc.jpg` |
| Fansipan | `4-fansipan.jpg` |
| Đồng bằng sông Cửu Long | `5-mekong.jpg` |
| Động Phong Nha | `6-phong-nha.jpg` |

## Phần còn lại

Nhánh `main` chưa có sáu tệp ảnh của bài 23 nên trình duyệt có thể hiển thị văn bản thay thế. Cần bổ sung ảnh và `css/style.css` để tạo lưới ba cột, khung ảnh cao 180 px, lớp phủ chuyển sắc và hiệu ứng `scale(1.12)` khi rê chuột.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
