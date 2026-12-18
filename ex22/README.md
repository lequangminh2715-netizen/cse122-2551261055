# Bài 22 – Chuyển đổi giao diện sáng và tối

Bài thực hành dùng biến CSS để định nghĩa hai bảng màu và JavaScript để chuyển giữa chúng bằng một nút gạt.

## Tiến độ CSS – Phần 1/3

[index.html](index.html) đã có tiêu đề, nút gạt, ba thẻ nội dung và dòng trạng thái. HTML đặt lớp `toi` trên `body` và đặt `aria-checked="true"` cho nút gạt.

[css/style.css](css/style.css) khai báo năm biến màu cho mỗi chế độ, áp dụng màu nền và màu chữ cho trang, đồng thời đặt tiêu đề và nút gạt ở hai đầu thanh trên cùng.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai22.html` trong đề được nộp dưới tên `ex22/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex22\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. Mở trang và tìm ba mục **Biến CSS**, **Chuyển đổi bằng JavaScript** và **Chuyển màu mượt**.
2. Nhấn **Tab** để đưa tiêu điểm đến nút gạt. Nút có tên truy cập **Chế độ tối**.
3. Trang mở ở chế độ tối với nền `#0f172a` và chữ `#e2e8f0`. Để thử bảng màu sáng, mở công cụ nhà phát triển và tạm xóa lớp `toi` khỏi `body`. Nền chuyển sang trắng và chữ chuyển sang `#0f172a`. Tải lại trang để khôi phục trạng thái ban đầu.

## Phần còn lại

- **CSS 2/3** – Định dạng nút gạt và chấm tròn theo trạng thái sáng, tối.
- **CSS 3/3** – Hoàn thiện thẻ nội dung, chân trang và hiệu ứng chuyển màu.
- **JavaScript** – Chưa có `js/script.js`. Nút gạt chưa đổi giao diện và dòng trạng thái chưa tự cập nhật.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
