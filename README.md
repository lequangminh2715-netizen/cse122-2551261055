# CSE122 – Thực hành Lập trình Web

Kho bài tập của **Lê Quang Minh · MSSV 2551261055** gồm 30 thư mục thực hành HTML, CSS và JavaScript. Mỗi bài có trang chính `index.html`. Các liên kết dưới đây mở thư mục mã nguồn và README của từng bài nếu có.

## Danh mục bài tập

| Bài 01–10 | Bài 11–20 | Bài 21–30 |
| --- | --- | --- |
| [01 · Bốn mùa](ex01/) | [11 · Thư viện ảnh Việt Nam](ex11/) | [21 · Cổng bài tập Web](ex21/) |
| [02 · Khám phá Trung Hoa](ex02/) | [12 · Lịch vạn niên](ex12/) | [22 · Chuyển chế độ sáng và tối](ex22/) |
| [03 · Di sản Vịnh Hạ Long](ex03/) | [13 · Đồng hồ LED](ex13/) | [23 · Thư viện ảnh Hover Zoom](ex23/) |
| [04 · Thành phố Đà Nẵng](ex04/) | [14 · Sáu kỳ quan thiên nhiên](ex14/) | [24 · Bảng giá khoá học](ex24/) |
| [05 · Hoa tươi Nhân Ái](ex05/) | [15 · Máy tính bỏ túi](ex15/) | [25 · Trang chủ CSE.TLU Travel](ex25/) |
| [06 · Các món ngon Hà Nội](ex06/) | [16 · Danh sách việc cần làm](ex16/) | [26 · Đăng ký câu lạc bộ](ex26/) |
| [07 · Khuyến mãi Double Rich](ex07/) | [17 · Đăng ký tài khoản](ex17/) | [27 · Danh lam thắng cảnh](ex27/) |
| [08 · Trang tin theo chuyên mục](ex08/) | [18 · Bông điên điển](ex18/) | [28 · Trình chiếu ảnh và tab](ex28/) |
| [09 · Hồ sơ cá nhân](ex09/) | [19 · Du lịch Mũi Né](ex19/) | [29 · Bảng kết quả học tập](ex29/) |
| [10 · Biểu mẫu liên hệ](ex10/) | [20 · Hiệu ứng ảnh CSS và SVG](ex20/) | [30 · Bảng điều khiển quản trị](ex30/) |

## Cài đặt và chạy (Installation / Usage)

Nếu đã có mã nguồn, mở trực tiếp `index.html` của bài cần xem trong trình duyệt. Ví dụ, mở [bài 24](ex24/index.html) để xem bảng giá hoặc đọc [README bài 24](ex24/README.md) để xem ảnh demo. Bài này chạy ngoại tuyến.

Nếu chưa có mã nguồn, dùng Git để tải dự án. Các lệnh dưới đây chạy trong PowerShell.

```powershell
git clone https://github.com/lequangminh2715-netizen/cse122-2551261055.git
Set-Location cse122-2551261055
Start-Process .\ex24\index.html
```

### Chạy máy chủ cục bộ

Nếu đã cài Node.js và npm, chạy lệnh sau từ thư mục chứa [package.json](package.json).

```powershell
npm start
```

Lệnh này gọi `npx serve .`. Lần đầu, npm có thể yêu cầu tải gói `serve`. Mở địa chỉ HTTP mà terminal hiển thị, thường là [localhost:3000](http://localhost:3000/). Đây là máy chủ phát triển trên máy của bạn. Nếu cổng 3000 đang được dùng, thay bằng cổng thực tế trong các ví dụ [bài 19](http://localhost:3000/ex19/) và [bài 24](http://localhost:3000/ex24/). Nhấn **Ctrl+C** để dừng máy chủ.

## Cấu trúc thư mục

```text
cse122-2551261055/
├── README.md
├── package.json
├── ex01/ … ex18/
├── ex19/
│   ├── index.html
│   ├── css/style.css
│   ├── images/
│   │   ├── muine.jpg
│   │   └── mui-ne-page.png
│   └── README.md
├── ex20/ … ex23/
├── ex24/
│   ├── index.html
│   ├── css/style.css
│   ├── images/
│   │   ├── desktop.png
│   │   └── mobile.png
│   └── README.md
└── ex25/ … ex30/
```

Tuỳ yêu cầu, mỗi bài có thể có thêm `css/style.css`, `js/script.js` và `images/`. Giữ nguyên đường dẫn tương đối khi sao chép bài. Các bài 25–30 tải Bootstrap 6.0.0-alpha.2 từ jsDelivr nên cần kết nối Internet. Bật JavaScript để dùng biểu mẫu, hộp thoại, trình chiếu và tab tương tác.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
