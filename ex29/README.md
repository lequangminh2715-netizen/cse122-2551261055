# Bài 29 – Bảng kết quả học tập

Trang hiển thị kết quả của 5 sinh viên trong học kỳ 2 năm 2026. Bài thực hành sử dụng bảng, huy hiệu và thanh phân trang của Bootstrap 6.0.0-alpha.2.

## Tiến độ – Khung HTML

[index.html](index.html) đã có tiêu đề, huy hiệu học kỳ và bảng 6 cột. Đầu bảng dùng `data-bs-theme="dark"`. Các dòng có màu nền xen kẽ và được tô nổi khi rê chuột. Huy hiệu hiển thị cả màu và chữ để phân biệt **Đạt** với **Thi lại**.

Thanh phân trang đang ở trạng thái tĩnh. Trang **1** được đánh dấu bằng `aria-current="page"` và nút **Trước** bị vô hiệu hóa. Các mục **2**, **3** và **Sau** chưa chuyển trang.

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

## Phần còn lại

- Tạo và nạp `css/style.css` sau Bootstrap để tinh chỉnh giao diện theo mẫu.
- Bổ sung tương tác chuyển trạng thái trang hiện tại nếu thực hiện phần khuyến khích. Đề chỉ cung cấp dữ liệu cho 5 sinh viên.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
