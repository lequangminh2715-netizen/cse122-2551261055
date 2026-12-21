# Bài 24 – Bảng giá khoá học

Trang giúp người học so sánh giá và quyền lợi của ba gói Starter, Pro và Team. Gói Pro nằm ở giữa và được đánh dấu **Phổ biến nhất**.

## Demo

### Máy tính · 1280 px

![Ba gói có nút thẳng hàng, gói Pro ở giữa có viền chàm và được nâng lên 10 px](images/desktop.png)

### Điện thoại · 390 px

<img src="images/mobile.png" width="300" alt="Starter, Pro và Team xếp dọc, gói Pro giữ viền chàm">

## Cách chạy

[index.html](index.html) đã có tên, giá, danh sách quyền lợi và nút minh họa cho từng gói. Mở tệp trực tiếp trong trình duyệt để xem nội dung. Bootstrap 6 là một nội dung học của gói Pro. Trang không nạp thư viện ngoài.

## Kiểm tra giao diện

1. Mở trang ở chiều rộng từ 769 px. Ba thẻ cao bằng nhau, thẻ Pro có viền chàm 2 px và được nâng 10 px. Ba nút nằm trên cùng một hàng.
2. Thu hẹp xuống 768 px hoặc nhỏ hơn. Các gói xếp thành một cột và thẻ Pro trở về vị trí bình thường.
3. Nhấn Tab để kiểm tra viền tiêu điểm trên từng nút. Các nút chỉ minh họa giao diện, chưa thực hiện đăng ký hay thanh toán.

[css/style.css](css/style.css) dùng CSS Grid cho lưới, Flexbox cho từng thẻ và `flex: 1` cho danh sách quyền lợi. Khi thiết bị yêu cầu giảm chuyển động, nút không co lại khi nhấn.
