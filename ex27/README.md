# Bài 27 – Danh lam thắng cảnh

## Demo

### Máy tính · 1280 px

![Thẻ Đồng bằng sông Cửu Long được nâng nhẹ khi rê chuột, mục Kinh nghiệm du lịch đang mở](images/desktop.png)

### Điện thoại · 390 px

<img src="images/mobile.png" width="320" alt="Hộp thoại Hang Sơn Đoòng hiển thị lịch trình 4 ngày và giá vé tour minh họa">

## Giao diện và tương tác

Ba thẻ địa danh dùng chung hộp thoại `#md`. Khi mở hộp thoại, sự kiện `show.bs.dialog` lấy tên và thông tin từ nút **Chi tiết**. Hai mục hỏi đáp dùng `details` cùng tên để mỗi lần chỉ mở một mục.

Mỗi nút **Chi tiết** lưu tên địa danh trong `data-title`, lịch trình và giá vé trong `data-info`. Các mức giá chỉ là dữ liệu mẫu để kiểm tra giao diện. Khoảng tiền trong mục **Chi phí dự kiến** là ví dụ chung theo đề, không áp dụng cho tour thám hiểm Sơn Đoòng.

## Cài đặt và sử dụng (Installation / Usage)

Mở [index.html](index.html) bằng trình duyệt có kết nối Internet để tải CSS và JavaScript dạng module của Bootstrap 6.0.0-alpha.2 từ jsDelivr. Giữ hai thư mục `css/` và `images/` cạnh tệp HTML. Không cần cài thêm thư viện.

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Thử chiều rộng 575, 576 và 1024 px | Lưới lần lượt có một, hai và ba cột. |
| Dùng Tab để chọn từng nút **Chi tiết**, sau đó nhấn Enter | Nút có viền tiêu điểm. Hộp thoại hiện đúng tên, lịch trình và giá vé minh họa của thẻ đã chọn. |
| Đóng hộp thoại bằng nút **Đóng**, dấu × hoặc Esc | Hộp thoại đóng và có thể chọn địa danh khác. |
| Mở **Chi phí dự kiến** | Mục **Kinh nghiệm du lịch** tự thu lại. |
| Rê chuột lên một thẻ rồi bật giảm chuyển động của hệ thống | Thẻ nâng 4 px khi rê chuột và trở về vị trí ban đầu khi bật giảm chuyển động. |

## Hiển thị trên các thiết bị

[css/style.css](css/style.css) đặt ảnh cao 175 px và dùng `object-fit: cover` để giữ tỉ lệ. Flexbox căn các nút **Chi tiết** sát đáy thẻ. Trên màn hình rộng tối đa 576 px, nút và tiêu đề câu hỏi cao ít nhất 44 px để dễ chạm. Trang đổi màu theo chế độ sáng hoặc tối của thiết bị.

Ảnh Sơn Đoòng tải ngay với `fetchpriority="high"`. Hai ảnh còn lại dùng `loading="lazy"`. Cả ba ảnh đều dùng `decoding="async"`.

Mỗi nút **Chi tiết** có tên truy cập riêng gồm cả tên địa danh. Các thuộc tính `aria-haspopup="dialog"` và `aria-controls="md"` cho biết nút mở hộp thoại nào. Hiệu ứng nâng thẻ chỉ áp dụng khi thiết bị hỗ trợ rê chuột bằng con trỏ chính xác và người dùng không yêu cầu giảm chuyển động.

## Tác giả và liên hệ (Author / Contact)

Lê Quang Minh · MSSV 2551261055 · CSE122 · [GitHub @lequangminh2715-netizen](https://github.com/lequangminh2715-netizen)
