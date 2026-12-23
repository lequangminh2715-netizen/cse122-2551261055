# Bài 17 – Đăng ký tài khoản

Biểu mẫu kiểm tra dữ liệu khi gõ và khi bấm **Đăng ký**. Đây là bài thực hành chạy trên trình duyệt. Trang không tạo tài khoản thật, không gửi dữ liệu đến máy chủ và không lưu mật khẩu.

## Demo

### Máy tính · 760 px

![Email thiếu tên miền và mật khẩu quá ngắn. Họ tên và xác nhận mật khẩu hợp lệ.](images/validation.png)

### Điện thoại · 390 px

<img src="images/mobile.png" width="300" alt="Cả bốn ô đều hợp lệ và thông báo thành công xuất hiện dưới nút Đăng ký">

## Cài đặt và cách chạy (Installation)

Mở [index.html](index.html) trong trình duyệt có bật JavaScript. Không cần cài thư viện hay kết nối mạng. Có thể chạy lệnh PowerShell sau từ thư mục gốc của dự án.

```powershell
Start-Process .\ex17\index.html
```

## Cách sử dụng (Usage)

| Trường | Điều kiện | Ví dụ để thử |
| --- | --- | --- |
| Họ và tên | Ít nhất 2 ký tự sau khi bỏ khoảng trắng hai đầu | Nguyễn Văn An |
| Email | Có tên người dùng, dấu @ và tên miền hợp lệ | an.nv@tlu.edu.vn |
| Mật khẩu | Ít nhất 6 ký tự | abc123 |
| Xác nhận mật khẩu | Không rỗng và khớp chính xác với mật khẩu | abc123 |

1. Gửi biểu mẫu trống. Cả bốn ô có viền đỏ, nền hồng nhạt và lý do lỗi bên dưới. Tiêu điểm chuyển tới ô đầu tiên cần sửa.
2. Nhập `an.nv@` rồi gõ tiếp `tlu.edu.vn`. Ô email chuyển sang viền xanh và hiện **✓ Hợp lệ**.
3. Nhập `abc` vào cả hai ô mật khẩu. Ô xác nhận khớp nhưng mật khẩu vẫn quá ngắn nên chưa thể gửi thành công.
4. Nhập đủ thông tin theo bảng và nhấn Enter. Trang hiện **✓ Tất cả thông tin đều hợp lệ.**
5. Thay đổi mật khẩu. Thông báo thành công biến mất và ô xác nhận được kiểm tra lại ngay.

## Kiểm thử giá trị biên

| Trường | Dữ liệu thử | Kết quả mong đợi |
|---|---|---|
| Họ và tên | Một chữ A giữa hai khoảng trắng | Báo thiếu ký tự |
| Họ và tên | An | Hợp lệ |
| Email | an..nv@tlu.edu.vn | Báo sai định dạng |
| Mật khẩu | 12345 rồi thêm 6 | Chuyển từ lỗi sang hợp lệ |
| Xác nhận | Abc123 khi mật khẩu là abc123 | Báo không khớp do khác chữ hoa |

## Ghi chú kỹ thuật

- [index.html](index.html) liên kết từng ô với nhãn và thông báo qua `for` và `aria-describedby`.
- [css/style.css](css/style.css) giới hạn biểu mẫu ở 560 px, giảm khoảng cách trên màn hình rộng tối đa 480 px và định dạng hai trạng thái `.loi`, `.ok`.
- [js/script.js](js/script.js) xử lý sự kiện `input` và `submit`, cập nhật `aria-invalid` và thông báo cho từng ô. Kiểm tra email chỉ đánh giá cú pháp, không xác minh hộp thư có tồn tại.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
