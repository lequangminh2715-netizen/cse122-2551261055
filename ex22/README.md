# Bài 22 – Chuyển đổi giao diện sáng và tối

Bài thực hành dùng biến CSS để định nghĩa hai bảng màu và JavaScript để chuyển giữa chúng bằng một nút gạt.

## Giai đoạn đầu

[index.html](index.html) đã có tiêu đề, nút gạt, ba thẻ nội dung và dòng trạng thái. HTML đặt lớp `toi` trên `body` và đặt `aria-checked="true"` cho nút gạt.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai22.html` trong đề được nộp dưới tên `ex22/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex22\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. Mở trang và tìm ba mục **Biến CSS**, **Chuyển đổi bằng JavaScript** và **Chuyển màu mượt**.
2. Nhấn **Tab** để đưa tiêu điểm đến nút gạt. Nút có tên truy cập **Chế độ tối**.
3. Đọc dòng trạng thái cuối trang. Ở bước này, dòng chữ mô tả trạng thái ban đầu và nút chưa đổi màu giao diện.

## Phần còn lại

HTML đã khai báo đường dẫn đến `css/style.css` và `js/script.js`. Hai tệp này chưa có trong bản hiện tại. Bước tiếp theo là khai báo bảng màu trong `:root` và `body.toi`, sau đó đồng bộ màu sắc, trạng thái nút và thông báo mỗi lần chuyển chế độ.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
