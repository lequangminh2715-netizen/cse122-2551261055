# Bài 21 – Hệ thống bài tập Lập trình Web

Trang dùng CSS Grid để chia cổng thông tin thành bốn vùng. Banner trải ngang phía trên. Bên dưới là menu chủ đề, nội dung bài tập và cột quảng cáo.

![Cổng thông tin với menu bên trái, bài tập HTML ở giữa và hai bài giới thiệu bên phải](images/portal.png)

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai21.html` trong đề được nộp dưới tên [`ex21/index.html`](index.html). Mở tệp này bằng trình duyệt. Giữ các thư mục bài tập cùng cấp với `ex21` để liên kết nội bộ hoạt động.

Nếu chưa có dự án, chạy các lệnh sau trong PowerShell.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex21\index.html
```

## Cách sử dụng (Usage)

| Mục | Trang được mở |
| --- | --- |
| Ngôn ngữ HTML | Bài tập HTML cơ bản ngay trên trang |
| Ngôn ngữ JavaScript | Bài 16 – Danh sách việc cần làm |
| Các đối tượng trong JavaScript | Bài 12 – Lịch vạn niên |
| CSS và bố cục hiện đại | Bài 18 – Bông điên điển |

Chọn ảnh **Hiệu ứng ảnh** để thử bài 20 hoặc ảnh **Mũi Né** để đọc bài 19. Có thể dùng **Tab** để di chuyển giữa các liên kết và **Enter** để mở.

## Kiểm tra giao diện

- Từ 769 px, menu rộng 200 px, cột quảng cáo rộng 160 px và vùng bài tập chiếm phần còn lại.
- Từ 768 px trở xuống, bốn vùng xếp dọc theo thứ tự banner, menu, nội dung và quảng cáo. Hai ảnh quảng cáo nằm cạnh nhau.
- Ở 320 px, kiểm tra tiêu đề và các liên kết vẫn đọc được mà không cần cuộn ngang.
- Để kiểm tra các liên kết, mở lần lượt hai ảnh quảng cáo rồi dùng nút **Quay lại** của trình duyệt. Ảnh thứ nhất dẫn tới trang hiệu ứng hoa hồng, ảnh thứ hai dẫn tới bài viết Mũi Né.

## Cấu trúc thư mục

- [index.html](index.html) chứa bốn vùng `header`, `nav`, `main` và `aside`.
- [css/style.css](css/style.css) định nghĩa bảng màu, `grid-template-areas` và bố cục màn hình nhỏ.
- [LogoTT.gif](images/LogoTT.gif), [Nen_banner.jpg](images/Nen_banner.jpg), [Qcao01.gif](images/Qcao01.gif) và [Qcao02.gif](images/Qcao02.gif) là bộ minh họa được tạo cho bài này để thay thế tài nguyên gốc chưa có trong dự án.
- [images/portal.png](images/portal.png) là ảnh chụp giao diện trên Chrome.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
