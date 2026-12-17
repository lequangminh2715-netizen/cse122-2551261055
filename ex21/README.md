# Bài 21 – Cổng thông tin bài tập Lập trình Web

Trang dùng CSS Grid để chia nội dung thành bốn vùng gồm đầu trang, menu, bài tập và quảng cáo.

## Giai đoạn đầu

Bản hiện tại có [index.html](index.html) và [css/style.css](css/style.css). HTML dùng các thẻ `header`, `nav`, `main` và `aside`. CSS đặt từng vùng bằng `grid-template-areas`.

## Cài đặt và cách chạy (Installation)

Theo quy chuẩn nộp bài, tệp `bai21.html` trong đề được nộp dưới tên `ex21/index.html`. Mở trực tiếp [index.html](index.html) bằng trình duyệt hoặc chạy lệnh sau trong PowerShell từ thư mục gốc của dự án.

```powershell
Start-Process .\ex21\index.html
```

## Cách sử dụng và kiểm tra (Usage)

- Ở chiều rộng 1024 px, đầu trang trải trên cả ba cột. Menu rộng 200 px, vùng quảng cáo rộng 160 px và bài tập chiếm phần còn lại.
- Thu hẹp cửa sổ xuống 768 px. Bốn vùng xếp dọc theo thứ tự đầu trang, menu, bài tập và quảng cáo.
- Chọn **Ngôn ngữ HTML** để chuyển tới mục **Bài tập HTML cơ bản**.

## Phần còn lại

Cần bổ sung `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif` và `Qcao02.gif` trong `images/`. Khi thiếu ảnh, đầu trang dùng nền đỏ. Liên kết **Ngôn ngữ JavaScript** trỏ tới `ex17/index.html`, hiện chưa có trên nhánh `main`.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
