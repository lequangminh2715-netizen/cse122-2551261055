# Bài 24 – Bảng giá khoá học

Trang giúp người học so sánh giá và quyền lợi của ba gói Starter, Pro và Team. Gói Pro nằm ở giữa và được đánh dấu **Phổ biến nhất**.

| Gói | Học phí | Quyền lợi |
| --- | ---: | --- |
| Starter | 0 đ | 12 bài HTML/CSS, video hướng dẫn và hỗ trợ qua email |
| Pro | 499.000 đ/tháng | 30 bài HTML/CSS/JS, Bootstrap 6, chấm bài và phản hồi, hỗ trợ 1-1 |
| Team | 1.200.000 đ/tháng | Mọi quyền lợi gói Pro, dự án nhóm và mentor riêng |

## Demo

### Máy tính · 1280 px · Chế độ sáng

![Ba gói có nút thẳng hàng, gói Pro ở giữa có viền chàm và được nâng lên 10 px](images/desktop.png)

### Điện thoại · 390 px · Chế độ tối

<img src="images/mobile.png" width="300" alt="Starter, Pro và Team xếp dọc, gói Pro giữ viền chàm">

## Cài đặt và cách chạy (Installation)

[index.html](index.html) đã có tên, giá, danh sách quyền lợi và nút minh họa cho từng gói. Mở tệp trực tiếp trong trình duyệt để xem nội dung. Bootstrap 6 là một nội dung học của gói Pro. Trang không nạp thư viện ngoài.

Từ thư mục gốc của dự án, có thể mở bài bằng PowerShell.

```powershell
Start-Process .\ex24\index.html
```

## Sử dụng và kiểm tra (Usage)

1. Mở trang ở chiều rộng từ 769 px. Ba thẻ cao bằng nhau, thẻ Pro có viền chàm 2 px và được nâng 10 px. Ba nút nằm trên cùng một hàng.
2. Thu hẹp xuống 768 px hoặc nhỏ hơn. Các gói xếp thành một cột và thẻ Pro trở về vị trí bình thường.
3. Nhấn Tab để kiểm tra viền tiêu điểm trên từng nút. Các nút chỉ minh họa giao diện, chưa thực hiện đăng ký hay thanh toán.

4. Đổi chế độ màu của hệ thống để xem bảng giá ở nền sáng và tối. Bật giảm chuyển động để tắt hiệu ứng co nút khi nhấn.

## Ghi chú kỹ thuật

- [index.html](index.html) dùng ba thẻ `article` có tên truy cập gắn với tiêu đề từng gói. Các nút có `aria-disabled="true"` để trình đọc màn hình thông báo rằng chức năng chưa khả dụng.
- [css/style.css](css/style.css) dùng CSS Grid với `repeat(3, 1fr)`. Mỗi thẻ dùng Flexbox dọc. Danh sách quyền lợi có `flex: 1` để chiếm khoảng trống phía trên nút.
- Thẻ `.plan.hot` có viền `#4f46e5` và bóng chàm. Khi nâng thẻ lên 10 px, CSS giảm đệm dưới tương ứng để nút **Đăng ký ngay** vẫn ngang hàng với hai nút còn lại.
- Hai ảnh trong [images/](images/) chỉ dùng cho README. Trang bảng giá chạy ngoại tuyến bằng HTML và CSS thuần.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)

[Quay lại danh mục 30 bài tập](../README.md)
