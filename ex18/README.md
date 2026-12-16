# Bài 18 – Bông điên điển – Món ngon mùa nước nổi

Trang web giới thiệu bông điên điển vào mùa nước nổi ở Đồng bằng sông Cửu Long và cách làm dưa bông điên điển. Bài thực hành dùng HTML5 và CSS3 để dàn trang bài viết, tạo chữ cái đầu đoạn cỡ lớn và chia danh sách đặc sản thành hai cột.

![Bài viết với ảnh bông điên điển bên phải và khung Hương vị miền Nam bên dưới](images/article.png)

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài của môn học, tệp `bai18.html` trong đề được nộp dưới tên [`ex18/index.html`](index.html).

Nếu đã có mã nguồn, mở [index.html](index.html) trong thư mục `ex18` bằng trình duyệt. Trang chạy trực tiếp trên máy, không cần cài thư viện hay khởi động máy chủ.

Để tải dự án bằng Git và mở bài 18 trên Windows, chạy các lệnh sau trong PowerShell.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex18\index.html
```

## Cách sử dụng (Usage)

Mở trang ở cửa sổ rộng để đọc hai đoạn văn bên trái và xem ảnh bên phải. Bên dưới bài viết, khung **Hương vị miền Nam** liệt kê bảy mục đặc sản. Đọc từ trên xuống trong cột trái rồi chuyển sang cột phải.

Để xem bố cục trên điện thoại, thu hẹp cửa sổ hoặc mở công cụ nhà phát triển của Chrome bằng `F12`, nhấn `Ctrl + Shift + M` và chọn chế độ **Responsive**.

## Ví dụ kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Đặt chiều rộng ở 1024 px | Tiêu đề màu cam gồm hai dòng. Dòng “Món ngon mùa nước nổi” nhỏ hơn dòng “Bông điên điển”. |
| So sánh hai đoạn văn | Chỉ chữ **M** trong “Mỗi năm” được phóng to và tô cam. Chữ **T** trong “Trước đây” giữ kích thước thường. |
| Đặt chiều rộng ở 641 px | Văn bản và ảnh nằm cạnh nhau theo tỉ lệ `2fr 1fr`, cách nhau 24 px. Danh sách đặc sản có hai cột. |
| Giảm chiều rộng xuống 640 px | Ảnh chuyển xuống dưới hai đoạn văn. Danh sách đặc sản chuyển thành một cột và vẫn đủ bảy mục. |

## Cấu trúc thư mục

| Tệp | Vai trò |
| --- | --- |
| [index.html](index.html) | Chứa tiêu đề, nội dung bài viết, ảnh và danh sách đặc sản. |
| [css/style.css](css/style.css) | Định dạng tiêu đề, bố cục CSS Grid, chữ cái đầu đoạn và danh sách trên các kích thước màn hình. |
| [images/Diendien.jpg](images/Diendien.jpg) | Ảnh bông điên điển bên bờ sông dùng trong bài viết. |
| [images/article.png](images/article.png) | Ảnh chụp giao diện trên Chrome dùng trong README. |

## Tác giả và liên hệ (Author / Contact)

- **Lê Quang Minh** · MSSV 2551261055 · Môn CSE122
- GitHub [@lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
