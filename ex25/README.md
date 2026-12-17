# Bài 25 – CSE.TLU Travel

Trang giới thiệu Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan. Bài thực hành sử dụng **Bootstrap 6.0.0-alpha.2** để tạo thanh điều hướng thu gọn và lưới 12 cột. Mỗi điểm đến chiếm 4 cột trên màn hình rộng và 12 cột trên điện thoại.

![Trang CSE.TLU Travel trên Chrome với thanh điều hướng màu xanh và ba thẻ điểm đến](images/travel.png)

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai25.html` trong đề được nộp dưới tên [`ex25/index.html`](index.html). Mở trực tiếp tệp này bằng trình duyệt. Cần kết nối Internet để tải CSS và JavaScript của Bootstrap từ jsDelivr. Bật JavaScript để sử dụng menu thu gọn.

Nếu chưa có mã nguồn, dùng Git và PowerShell trên Windows để tải dự án và mở trang.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex25\index.html
```

## Cách sử dụng (Usage)

- Chọn **Điểm đến** để chuyển tới ba thẻ địa danh hoặc **Liên hệ** để tới chân trang.
- Dưới 1024 px, nhấn **Menu chính** để mở bảng điều hướng trượt từ bên phải. Nội dung trang giữ nguyên vị trí. Nhấn **Đóng menu** hoặc phím **Esc** để đóng bảng.
- Các nút **Xem thêm** là liên kết minh họa, chưa có trang chi tiết riêng.

## Kiểm tra giao diện

Trong Chrome, nhấn `F12` rồi `Ctrl + Shift + M`, chọn **Responsive** và lần lượt thử các chiều rộng sau.

| Chiều rộng | Thanh điều hướng | Danh sách điểm đến |
| --- | --- | --- |
| 375 px và 767 px | Drawer mở từ bên phải | Ba thẻ xếp dọc, không cần cuộn ngang |
| 768 px và 1023 px | Vẫn dùng nút menu | Ba thẻ nằm cùng một hàng |
| 1024 px và 1280 px | Các liên kết hiện ngang, nút menu ẩn | Ba thẻ nằm cùng một hàng |

Ở cả sáu kích thước, mỗi ảnh cao 180 px. Thuộc tính `object-fit: cover` giữ đúng tỉ lệ ảnh và cắt phần vượt ra ngoài khung.

## Cấu trúc thư mục

| Tệp | Vai trò |
| --- | --- |
| [index.html](index.html) | Nạp Bootstrap, tạo thanh điều hướng, phần giới thiệu, ba thẻ và chân trang. |
| [css/style.css](css/style.css) | Định dạng màu sắc, cách hiển thị menu và kích thước ảnh. |
| [1-vinh-ha-long.jpg](images/1-vinh-ha-long.jpg), [3-thac-ban-gioc.jpg](images/3-thac-ban-gioc.jpg), [4-fansipan.jpg](images/4-fansipan.jpg) | Ảnh gốc của ba điểm đến. |
| [images/travel.png](images/travel.png) | Ảnh chụp giao diện dùng trong README. |

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
