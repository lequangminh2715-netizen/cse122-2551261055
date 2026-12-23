# Bài 29 – Bảng kết quả học tập

Trang hiển thị kết quả của 5 sinh viên trong học kỳ 2 năm 2026. Bài thực hành sử dụng bảng, huy hiệu và thanh phân trang của Bootstrap 6.0.0-alpha.2.

## Demo

### Máy tính · 1280 px

![Bảng điểm học kỳ 2 với sáu cột và trang 1 được chọn](images/desktop.png)

### Điện thoại · 375 px

![Bảng cuộn ngang trong khung, thanh phân trang nằm giữa](images/mobile.png)

## Cấu trúc

[index.html](index.html) đã có tiêu đề, huy hiệu học kỳ và bảng 6 cột. Đầu bảng dùng `data-bs-theme="dark"`. Các dòng có màu nền xen kẽ và được tô nổi khi rê chuột. Huy hiệu hiển thị cả màu và chữ để phân biệt **Đạt** với **Thi lại**.

[css/style.css](css/style.css) được nạp sau Bootstrap, giới hạn chiều rộng khung, giữ bảng rộng tối thiểu 640 px và điều chỉnh khoảng đệm trên điện thoại. JavaScript dạng module trong HTML cập nhật trang đang chọn và các nút điều hướng.

## Cài đặt và cách chạy (Installation)

Mở trực tiếp [index.html](index.html) trong trình duyệt. Cần kết nối Internet để tải CSS và JavaScript dạng module của Bootstrap từ jsDelivr. Không cần cài thư viện trên máy.

Từ thư mục gốc của dự án, có thể mở trang bằng PowerShell.

```powershell
Start-Process .\ex29\index.html
```

## Cách kiểm tra (Usage)

1. Ở chiều rộng 1280 px, kiểm tra cả 6 cột hiển thị cùng lúc và thanh phân trang nằm giữa bên dưới bảng.
2. Đối chiếu 4 huy hiệu **Đạt** màu xanh và 1 huy hiệu **Thi lại** màu vàng ở dòng Phạm Minh Dũng, điểm trung bình 4.2.
3. Thu hẹp cửa sổ xuống 375 px. Cuộn ngang trong bảng để xem cột **Trạng thái**. Tiêu đề và thanh phân trang vẫn nằm trong chiều rộng trang.
4. Bấm **2**, sau đó **Sau** để đến trang 3. Nút **Sau** bị khóa ở trang cuối. Bấm **Trước** rồi chọn **1** để kiểm tra nút **Trước** bị khóa ở trang đầu.
5. Dùng Tab để di chuyển và Enter để chọn trang. Chỉ một mục được tô xanh và có `aria-current="page"` tại mỗi thời điểm.
6. Ở 375 px, nhấn Tab đến khi bảng có viền xanh. Dùng phím mũi tên trái và phải để xem các cột mà không cuộn cả trang.
7. Khi dùng trình đọc màn hình, chọn trang **2** và kiểm tra thông báo “Trang 2 trên 3.” Chọn lại trang hiện tại sẽ không phát thêm thông báo.

## Phạm vi phân trang

Đề cung cấp một bộ dữ liệu gồm 5 sinh viên. Phân trang minh họa cách chuyển trạng thái giữa ba số trang. Các dòng dữ liệu giữ nguyên khi chuyển trang.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
