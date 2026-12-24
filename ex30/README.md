# Bài 30 – Bảng điều khiển quản trị CSE.TLU Admin

Trang tổng hợp số sinh viên, tình hình nộp bài, điểm trung bình và tiến độ học bốn chương của học phần Web.

## Bố cục và dữ liệu

[index.html](index.html) dùng Bootstrap 6.0.0-alpha.2 để dựng thanh điều hướng, vùng nội dung chính, bốn thẻ thống kê và danh sách tiến độ theo chương. Các liên kết trong menu dẫn đến các vùng trên cùng trang. Dữ liệu là số liệu mẫu. Nút **+ Thêm bài tập** chỉ minh họa giao diện.

| Chỉ số | Giá trị | Thanh tiến độ |
| --- | ---: | ---: |
| Sinh viên | 128 | 80% |
| Đã nộp | 96 | 75% |
| Chưa nộp | 32 | 25% |
| Điểm TB | 7.8 | 78% |

## Cài đặt và cách chạy (Installation)

Mở [index.html](index.html) bằng trình duyệt có kết nối Internet để tải CSS và JavaScript dạng module của Bootstrap từ jsDelivr. Trang không cần ảnh ngoài hoặc thư viện cài trên máy.

Cũng có thể chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex30\index.html
```

## Cách kiểm tra (Usage)

1. Mở trang ở chiều rộng 1280 px. Kiểm tra mục **Tổng quan** được tô xanh và bốn thẻ thống kê nằm trên cùng một hàng.
2. Thu hẹp cửa sổ từ 768 px xuống 767 px. Các thẻ chuyển từ bốn cột sang một cột. Ở 375 px, kiểm tra trang không tràn ngang.
3. Đối chiếu huy hiệu của bốn chương theo thứ tự **Hoàn thành 100%**, **Đang học 85%**, **Đang học 70%** và **Mới mở 50%**.

[css/style.css](css/style.css) đặt thanh bên rộng 230 px từ 768 px trở lên. Trên màn hình nhỏ hơn, menu nằm trên nội dung và chia thành hai cột. Dùng phím Tab để kiểm tra viền trắng quanh liên kết đang nhận tiêu điểm.

## Demo

![Bảng điều khiển ở 1280 px](images/desktop.png)

[Xem trên điện thoại ở 375 px](images/mobile.png) · [Xem chế độ tối](images/dark.png)

## Kiểm tra giao diện

- Bật chế độ tối của hệ điều hành để kiểm tra màu chữ, nền thẻ và thanh bên.
- Bốn thanh tiến độ cao 6 px. Chiều rộng phần màu khớp với giá trị aria-valuenow của từng thanh.
- Tiêu đề và các dòng chương dùng Flexbox để căn hai đầu và tự xuống dòng khi thiếu chỗ.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
