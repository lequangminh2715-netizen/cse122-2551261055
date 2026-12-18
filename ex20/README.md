# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh

Trang cho phép thử 13 hiệu ứng trên cùng một ảnh hoa hồng bằng CSS3 và SVG. Các nút radio dùng chung tên để mỗi lần chỉ chọn một hiệu ứng. CSS dùng `:has()` và `:checked` để đổi cách hiển thị ảnh.

![Ảnh hoa hồng ở chế độ Gray với 13 nút điều khiển](images/effects.png)

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, `bai20.html` trong đề được nộp dưới tên [`ex20/index.html`](index.html). Mở tệp này bằng trình duyệt hỗ trợ CSS `:has()`. Không cần cài thư viện hoặc khởi động máy chủ.

Nếu chưa có dự án, dùng PowerShell trên Windows để tải và mở bài.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex20\index.html
```

## Cách sử dụng (Usage)

Khi mở trang, ảnh có màu xám và nút **Gray** sáng xanh. Bấm một nút hoặc nhấn **Tab** để vào nhóm nút rồi dùng các phím mũi tên để đổi hiệu ứng. Hiệu ứng mới thay thế hiệu ứng trước đó.

| Nút | Kết quả trên ảnh |
| --- | --- |
| Gray, Xray, Invert | Chuyển sang thang xám, âm bản đen trắng tương phản cao hoặc đảo màu. |
| Flip H, FlipV | Lật trái phải hoặc lật trên dưới. |
| Glow, Shadow, Bold Shadow, DropShadow | Tạo quầng sáng, bóng mềm, bóng đậm nhiều lớp hoặc bóng màu lệch khỏi ảnh. |
| Blur, Wave | Blur làm mờ ảnh bằng CSS. Wave dùng bộ lọc SVG để tạo gợn sóng. |
| Mask, Alpha | Làm mờ dần ra viền hoặc giảm độ đục của toàn ảnh. |

## Kiểm tra nhanh

1. Chọn **Flip H** rồi **Blur**. Ảnh trở về hướng ban đầu và chỉ còn hiệu ứng mờ.
2. Chọn **Wave** rồi **Gray**. Các đường nét hết gợn sóng và chỉ nút **Gray** sáng xanh.
3. Thu hẹp cửa sổ xuống 375 px. Các nút xuống dòng và vẫn có thể chọn bằng bàn phím.
4. Chọn **Mask** rồi **Alpha**. Với Mask, phần tâm ảnh vẫn rõ và viền mờ dần. Với Alpha, toàn bộ ảnh có độ đục 45%.

Khi thiết bị bật tùy chọn giảm chuyển động, trang bỏ hiệu ứng chuyển tiếp. Người dùng vẫn chọn được cả 13 chế độ.

## Cấu trúc thư mục

- [index.html](index.html) chứa khung ảnh, các nút và bộ lọc SVG `song`.
- [css/style.css](css/style.css) định dạng giao diện, hiệu ứng và bố cục màn hình nhỏ.
- [images/hoahong.gif](images/hoahong.gif) là ảnh gốc. [images/effects.png](images/effects.png) là ảnh chụp giao diện.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
