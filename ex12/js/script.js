let gio = new Date().getHours();
let loiChao;

if (gio < 12) {
    loiChao = "Chào buổi sáng!";
} else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
} else {
    loiChao = "Chào buổi tối!";
}

document.getElementById("loi-chao").textContent = loiChao;
const danhSachThu = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy"
];

document.getElementById("formlich").addEventListener("submit", function(event) {
    event.preventDefault();

    let ngay = Number(document.getElementById("nhap-ngay").value);
    let thang = Number(document.getElementById("nhap-thang").value);
    let nam = Number(document.getElementById("nhap-nam").value);

    let lich = new Date(nam, thang - 1, ngay);

    if (
        lich.getDate() !== ngay ||
        lich.getMonth() !== thang - 1 ||
        lich.getFullYear() !== nam
    ) {
        alert("Ngày tháng năm không hợp lệ!");
        return;
    }

    document.getElementById("ngay").textContent = ngay;
    document.getElementById("thang").textContent = "Tháng " + thang;
    document.getElementById("nam").textContent = nam;
    document.getElementById("thu").textContent = danhSachThu[lich.getDay()];
});