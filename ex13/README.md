# Bài 13 – Đồng hồ số điện tử thời gian thực

Đồng hồ hiển thị giờ địa phương của thiết bị theo định dạng 24 giờ `hh:mm:ss`. Sáu chữ số LED màu đỏ nằm trên mặt đồng hồ đen, ngăn cách bằng hai dấu hai chấm nhấp nháy.

## Cài đặt và cách chạy (Installation)

Mở [index.html](index.html) bằng trình duyệt có bật JavaScript. Trang chạy ngoại tuyến, không cần cài thư viện. Từ thư mục gốc của dự án, bạn cũng có thể mở trang bằng PowerShell.

```powershell
Start-Process .\ex13\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. So sánh đồng hồ với giờ hệ thống. Ví dụ, lúc 7 giờ 5 phút 9 giây, màn hình hiển thị `07:05:09`.
2. Quan sát khi giây chuyển từ 59 về 00. Phút tăng theo giờ hệ thống và lời chào tự đổi khi sang khung giờ mới.
3. Thu hẹp cửa sổ để kiểm tra cả sáu chữ số vẫn nằm trên một hàng.

Các mốc lời chào được chọn cho bài thực hành vì đề không quy định giờ cụ thể.

| Giờ địa phương | Lời chào |
|---|---|
| 05:00–10:59 | Chào buổi sáng |
| 11:00–12:59 | Chào buổi trưa |
| 13:00–17:59 | Chào buổi chiều |
| 18:00–21:59 | Chào buổi tối |
| 22:00–04:59 | Chúc ngủ ngon |

## Cấu trúc bài làm

- [index.html](index.html) chứa ba cặp chữ số và vùng lời chào. Đây là tệp `bai13.html` trong đề, được đặt tên theo quy chuẩn nộp bài.
- [css/style.css](css/style.css) căn giữa đồng hồ và điều chỉnh kích thước theo màn hình.
- [js/script.js](js/script.js) đọc giờ ngay khi mở trang, sau đó gọi `setInterval(capNhat, 1000)`. Mỗi cặp số được tách bằng `Math.floor(so / 10)` và `so % 10`. Chỉ chữ số thay đổi mới được thay ảnh.
- [images/](images/) chứa bộ GIF LED tự tạo thay cho bộ ảnh gốc chưa có trong tài liệu nhận được, gồm `00.gif` đến `09.gif` và `haicham.gif`.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
