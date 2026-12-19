# Bài 22 – Chuyển đổi giao diện sáng và tối

Bài thực hành dùng biến CSS để định nghĩa hai bảng màu và JavaScript để chuyển giữa chúng bằng một nút gạt.

## Giao diện

| Chế độ tối | Chế độ sáng |
| --- | --- |
| ![Nền tối, nút gạt bật bên phải](images/dark.png) | ![Nền sáng, nút gạt tắt bên trái](images/light.png) |

## Cấu trúc bài làm

[index.html](index.html) đã có tiêu đề, nút gạt, ba thẻ nội dung và dòng trạng thái. HTML đặt lớp `toi` trên `body` và đặt `aria-checked="true"` cho nút gạt.

[css/style.css](css/style.css) khai báo năm biến màu cho mỗi chế độ, định dạng ba thẻ nội dung và chân trang. Nút gạt rộng 64 px, cao 32 px. Chấm trắng trượt 32 px khi đổi lớp trên thân trang. Hiệu ứng chuyển màu và chuyển động được tắt khi thiết bị yêu cầu giảm chuyển động.

[js/script.js](js/script.js) dùng `classList.toggle('toi')` để đổi chế độ khi bấm nút. Giá trị `aria-checked` và thông báo cuối trang cùng lấy trạng thái từ lớp `toi` trên `body`.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai22.html` trong đề được nộp dưới tên `ex22/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex22\index.html
```

## Cách sử dụng và kiểm tra (Usage)

1. Mở trang với JavaScript được bật. Trang mặc định ở chế độ tối, nền `#0f172a`, chữ `#e2e8f0` và chấm trắng bên phải.
2. Bấm nút **Chế độ tối** ở góc trên bên phải. Chấm trắng trượt sang trái, nền chuyển sang trắng, chữ chuyển sang `#0f172a` và dòng cuối trang báo chế độ **SÁNG**.
3. Bấm lần nữa để trở về chế độ **TỐI**. Có thể dùng **Tab** để chọn nút rồi nhấn **Enter** hoặc **Space** để chuyển chế độ.
4. Tải lại trang để trở về chế độ tối mặc định. Trang không lưu lựa chọn sau khi tải lại.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
