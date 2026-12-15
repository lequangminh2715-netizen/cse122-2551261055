const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const elBanPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let ketQuaHienTai = "0";
let vuaBang = false;

const SO = "0123456789";
const PHEP_TINH = "+−×÷";

function dinhDang(s) {
    return s
        .replace(/([+−×÷])/g, " $1 ")
        .replace(/\s*([()])\s*/g, "$1")
        .replace(/\s+/g, " ")
        .trim();
}

function soDep(n) {
    const lam = Math.round(n * 1e10) / 1e10;
    return String(lam).replace("-", "−");
}

function tinhGiaTri(s) {
    let bieuThucDayDu = s;
    let soMo = 0;

    for (const kyTu of bieuThucDayDu) {
        if (kyTu === "(") soMo++;
        if (kyTu === ")") soMo--;
        if (soMo < 0) return null;
    }

    bieuThucDayDu += ")".repeat(soMo);

    let viTri = 0;
    const hienTai = () => bieuThucDayDu[viTri];

    function apPhanTram(v) {
        while (hienTai() === "%") {
            viTri++;
            v /= 100;
        }
        return v;
    }

    function docHang() {
        const kyTu = hienTai();

        if (kyTu === "(") {
            viTri++;
            const v = docBieuThuc();
            if (v === null || hienTai() !== ")") return null;
            viTri++;
            return apPhanTram(v);
        }

        if ((kyTu >= "0" && kyTu <= "9") || kyTu === ".") {
            const batDau = viTri;
            let soCham = 0;

            while (viTri < bieuThucDayDu.length) {
                const c = bieuThucDayDu[viTri];
                if (c >= "0" && c <= "9") {
                    viTri++;
                } else if (c === ".") {
                    soCham++;
                    if (soCham > 1) return null;
                    viTri++;
                } else {
                    break;
                }
            }

            const so = parseFloat(bieuThucDayDu.slice(batDau, viTri));
            if (Number.isNaN(so)) return null;
            return apPhanTram(so);
        }

        return null;
    }

    function docDonVi() {
        const kyTu = hienTai();

        if (kyTu === "−") {
            viTri++;
            const v = docDonVi();
            return v === null ? null : -v;
        }
        if (kyTu === "+") {
            viTri++;
            return docDonVi();
        }
        return docHang();
    }

    function docNhanChia() {
        let v = docDonVi();
        if (v === null) return null;

        while (hienTai() === "×" || hienTai() === "÷") {
            const phep = bieuThucDayDu[viTri];
            viTri++;
            const r = docDonVi();
            if (r === null) return null;
            if (phep === "÷" && r === 0) return null;
            v = phep === "×" ? v * r : v / r;
        }

        return v;
    }

    function docBieuThuc() {
        let v = docNhanChia();
        if (v === null) return null;

        while (hienTai() === "+" || hienTai() === "−") {
            const phep = bieuThucDayDu[viTri];
            viTri++;
            const r = docNhanChia();
            if (r === null) return null;
            v = phep === "+" ? v + r : v - r;
        }

        return v;
    }

    const kq = docBieuThuc();
    if (kq === null || viTri !== bieuThucDayDu.length) return null;
    if (!Number.isFinite(kq)) return null;
    return kq;
}

function capNhatManHinh() {
    elPhepTinh.textContent = dinhDang(bieuThuc);

    if (bieuThuc === "") {
        elKetQua.textContent = "0";
        ketQuaHienTai = "0";
        return;
    }

    const kq = tinhGiaTri(bieuThuc);
    if (kq !== null) {
        ketQuaHienTai = soDep(kq);
        elKetQua.textContent = ketQuaHienTai;
    }
}

function laSo(kyTu) {
    return SO.includes(kyTu);
}

function laPhepTinh(kyTu) {
    return PHEP_TINH.includes(kyTu);
}

function demKyTu(kyTu) {
    let dem = 0;
    for (const c of bieuThuc) {
        if (c === kyTu) dem++;
    }
    return dem;
}

function xoaHet() {
    bieuThuc = "";
    ketQuaHienTai = "0";
    vuaBang = false;
    elPhepTinh.textContent = "";
    elKetQua.textContent = "0";
}

function tinhKetQua() {
    if (bieuThuc === "") return;

    const kq = tinhGiaTri(bieuThuc);
    if (kq === null) {
        elKetQua.textContent = "Lỗi";
        return;
    }

    elPhepTinh.textContent = dinhDang(bieuThuc);
    ketQuaHienTai = soDep(kq);
    elKetQua.textContent = ketQuaHienTai;
    vuaBang = true;
}

function nhap(giaTri) {
    if (giaTri === "C") {
        xoaHet();
        return;
    }

    if (giaTri === "=") {
        tinhKetQua();
        return;
    }

    if (vuaBang) {
        const batDauMoi = laSo(giaTri) || giaTri === "." || giaTri === "(";
        bieuThuc = batDauMoi ? "" : ketQuaHienTai;
        vuaBang = false;
    }

    const cuoi = bieuThuc[bieuThuc.length - 1] ?? "";

    if (laSo(giaTri)) {
        bieuThuc += giaTri;
    } else if (giaTri === ".") {
        const doanCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
        if (doanCuoi.includes(".")) return;
        bieuThuc += doanCuoi === "" ? "0." : ".";
    } else if (laPhepTinh(giaTri)) {
        if (bieuThuc === "") {
            if (giaTri !== "−") return;
            bieuThuc += giaTri;
        } else if (laPhepTinh(cuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + giaTri;
        } else if (cuoi === "(") {
            if (giaTri !== "−") return;
            bieuThuc += giaTri;
        } else {
            bieuThuc += giaTri;
        }
    } else if (giaTri === "(") {
        if (bieuThuc === "" || laPhepTinh(cuoi) || cuoi === "(") {
            bieuThuc += giaTri;
        } else {
            return;
        }
    } else if (giaTri === ")") {
        if (demKyTu("(") <= demKyTu(")") || laPhepTinh(cuoi) || cuoi === "(" || cuoi === "") {
            return;
        }
        bieuThuc += giaTri;
    } else if (giaTri === "%") {
        if (laSo(cuoi) || cuoi === ")" || cuoi === "%") {
            bieuThuc += giaTri;
        } else {
            return;
        }
    }

    capNhatManHinh();
}

elBanPhim.addEventListener("click", (suKien) => {
    const nut = suKien.target.closest("button[data-gia-tri]");
    if (!nut) return;
    nhap(nut.dataset.giaTri);
});
