# Bài 16 – Quản lý danh sách việc cần làm (To-do List)

Ứng dụng dùng HTML5, CSS3 và JavaScript thuần để thêm, đánh dấu hoàn thành và xoá công việc. Dòng cuối danh sách luôn hiển thị số việc chưa hoàn thành.

![Giao diện ban đầu với ba công việc, trong đó một việc đã hoàn thành](images/todo-list.png)

## Cài đặt và cách chạy (Installation)

Chỉ cần trình duyệt có bật JavaScript. Nếu đã có mã nguồn, mở trực tiếp [index.html](index.html) trong thư mục `ex16`. Không cần cài thư viện hay chạy máy chủ.

Để tải dự án bằng Git và mở bài 16 trên Windows, chạy các lệnh sau trong PowerShell.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex16\index.html
```

## Cách sử dụng (Usage)

- **Thêm việc** — Nhập tên rồi nhấn **Enter** hoặc bấm **Thêm**. Việc mới xuất hiện ở cuối danh sách. Ô nhập được xoá trống và sẵn sàng để nhập tiếp.
- **Đánh dấu hoàn thành** — Bấm ô vuông hoặc tên việc. Ô vuông chuyển sang màu tím, tên việc chuyển sang màu xám và có gạch ngang. Bấm lần nữa để bỏ đánh dấu.
- **Xoá việc** — Bấm **Xoá** ở bên phải dòng cần xoá. Các việc khác giữ nguyên trạng thái.

**Lưu ý:** Ứng dụng chỉ giữ danh sách trong bộ nhớ của trang. Khi tải lại, mọi thay đổi sẽ mất và ba việc mẫu sẽ xuất hiện trở lại.

## Ví dụ kiểm tra bộ đếm

Tải lại trang rồi thực hiện lần lượt các bước dưới đây. Ban đầu có ba việc mẫu, trong đó “Đọc chương HTML5 cơ bản” đã hoàn thành.

| Thao tác | Kết quả mong đợi | Số việc chưa hoàn thành |
| --- | --- | ---: |
| Nhập `Ôn tập JavaScript` rồi nhấn **Enter** | Việc mới nằm ở cuối danh sách, ô nhập trống | 3 |
| Chỉ nhập dấu cách rồi bấm **Thêm** | Không xuất hiện dòng trống | 3 |
| Bấm ô vuông của “Ôn tập JavaScript” | Tên việc có gạch ngang | 2 |
| Bấm lại tên “Ôn tập JavaScript” | Tên việc trở về bình thường | 3 |
| Xoá “Đọc chương HTML5 cơ bản” | Việc đã hoàn thành biến mất, bộ đếm giữ nguyên | 3 |
| Xoá “Ôn tập JavaScript” | Việc chưa hoàn thành biến mất, bộ đếm giảm một | 2 |
| Đánh dấu hoàn thành cả hai việc còn lại | Chân danh sách hiển thị “Còn 0 việc chưa hoàn thành” | 0 |

## Cấu trúc thư mục

| Tệp | Vai trò |
| --- | --- |
| [index.html](index.html) | Chứa tiêu đề, biểu mẫu nhập việc, danh sách và bộ đếm. |
| [css/style.css](css/style.css) | Định dạng khung rộng tối đa 600 px, thanh tiêu đề, nút và trạng thái hoàn thành. |
| [js/script.js](js/script.js) | Quản lý mảng `congViec`, xử lý sự kiện và cập nhật giao diện bằng hàm `hienThi()`. |
| [images/todo-list.png](images/todo-list.png) | Ảnh chụp giao diện dùng trong README. |

## Tác giả và liên hệ (Author / Contact)

- **Lê Quang Minh** · MSSV 2551261055 · Môn CSE122
- GitHub [@lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
