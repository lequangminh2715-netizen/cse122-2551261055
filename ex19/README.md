# Bài 19 – Mũi Né – Huyền bí và quyến rũ

Trang giới thiệu đồi cát Mũi Né và bờ biển Hòn Rơm qua một bức ảnh và hai đoạn văn. Bài thực hành dùng CSS Grid để đặt ảnh bên trái bài viết trên màn hình rộng và phía trên bài viết trên màn hình nhỏ.

![Giao diện trên Chrome với ảnh bờ biển Mũi Né bên trái và bài viết trong khung viền cam bên phải](images/mui-ne-page.png)

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai19.html` trong đề được nộp dưới tên [`ex19/index.html`](index.html). Mở trực tiếp tệp này bằng trình duyệt. Trang không cần máy chủ, thư viện ngoài hay JavaScript.

Nếu chưa có mã nguồn, dùng Git và PowerShell trên Windows để tải dự án và mở bài.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex19\index.html
```

## Cách sử dụng (Usage)

Mở trang trên máy tính để xem ảnh và đọc bài viết. Thu hẹp cửa sổ để quan sát cách hai cột chuyển thành một cột. Muốn thử đúng từng kích thước trong Chrome, nhấn `F12`, sau đó nhấn `Ctrl + Shift + M` và chọn **Responsive**.

## Kiểm tra giao diện

| Chiều rộng cửa sổ | Kết quả mong đợi |
| --- | --- |
| 1024 px | Ảnh rộng 300 px, cao 225 px. Tiêu đề màu vàng đồng có bóng kép. Khung viền cam nét đứt chứa hai đoạn văn với **Phan Thiết** và **Hòn Rơm** được tô đỏ. |
| 721 px | Ảnh và nội dung vẫn nằm cạnh nhau, cách nhau 28 px. |
| 720 px | Ảnh nằm giữa trang, phía trên tiêu đề và nội dung. |
| 320 px | Ảnh thu về 288 × 216 px, giữ tỉ lệ 4:3. Trang không cần cuộn ngang. |

## Cấu trúc thư mục

| Tệp | Vai trò |
| --- | --- |
| [index.html](index.html) | Chứa tiêu đề, ảnh và hai đoạn văn giới thiệu địa danh. |
| [css/style.css](css/style.css) | Định dạng lưới, màu sắc, bóng đổ, đường viền và bố cục màn hình nhỏ. |
| [images/muine.jpg](images/muine.jpg) | Ảnh gốc dùng trong bài viết. |
| [images/mui-ne-page.png](images/mui-ne-page.png) | Ảnh chụp giao diện dùng trong README. |

## Tác giả và liên hệ (Author / Contact)

- **Lê Quang Minh** · MSSV 2551261055 · Môn CSE122
- GitHub [@lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
