# Bài 05 – Công ty Hoa tươi Nhân Ái

Trang giới thiệu dịch vụ hoa tươi, số điện thoại và địa chỉ của Công ty Hoa tươi Nhân Ái. Bài thực hành dùng HTML5 và CSS Grid để sắp xếp ảnh hoa hồng, hai danh sách và dòng bản quyền.

![Giao diện máy tính với ảnh hoa hồng bên trái và thông tin công ty bên phải](images/desktop.png)

## Cài đặt và cách chạy (Installation)

Tệp `bai05.html` trong đề được nộp dưới tên [`ex05/index.html`](index.html). Mở trực tiếp tệp này trong trình duyệt. Trang không cần máy chủ, thư viện ngoài hay JavaScript.

Để tải dự án bằng Git và mở bài 05 trên Windows, chạy các lệnh sau trong PowerShell.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex05\index.html
```

## Cách sử dụng (Usage)

Đọc mục **Giới thiệu** để xem các dịch vụ và mục **Liên hệ** để tìm số điện thoại, địa chỉ. Thu hẹp cửa sổ để chuyển từ bố cục hai cột sang một cột.

## Kiểm tra giao diện

Trong Chrome, nhấn `F12`, sau đó nhấn `Ctrl + Shift + M` và chọn **Responsive** để thử các chiều rộng sau.

| Chiều rộng | Kết quả mong đợi |
| --- | --- |
| 900 px và 681 px | Cột ảnh rộng 220 px, cách cột thông tin 24 px. Bản quyền nằm giữa cột phải. |
| 680 px | Ảnh chuyển lên phía trên hai mục nội dung và được căn giữa. |
| 375 px và 320 px | Nội dung tự xuống dòng, đọc được cả địa chỉ và bản quyền mà không cần cuộn ngang. |

Ở mọi kích thước, bốn dòng giới thiệu dùng dấu vuông đặc và hai dòng liên hệ dùng dấu tròn rỗng.

![Giao diện điện thoại rộng 375 px với ảnh phía trên hai danh sách](images/mobile.png)

## Cấu trúc thư mục

| Tệp | Vai trò |
| --- | --- |
| [index.html](index.html) | Nội dung giới thiệu công ty, thông tin liên hệ và bản quyền. |
| [css/style.css](css/style.css) | Biến màu, lưới hai cột, kiểu danh sách và bố cục màn hình nhỏ. |
| [images/rose.gif](images/rose.gif) | Ảnh hoa hồng dùng trong trang. |
| [images/desktop.png](images/desktop.png) và [images/mobile.png](images/mobile.png) | Ảnh chụp giao diện trên Chrome. |

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
