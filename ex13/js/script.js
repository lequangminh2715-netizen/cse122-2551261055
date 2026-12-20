const dongHo = document.querySelector('.dong-ho');
const loiChao = document.getElementById('loi-chao');
const cacCapSo = document.querySelectorAll('.cap-so');
const dauHaiCham = document.querySelectorAll('.hai-cham');
const giamChuyenDong = window.matchMedia('(prefers-reduced-motion: reduce)');

function capNhatDauHaiCham() {
  const nguon = giamChuyenDong.matches ? 'images/colon.svg' : 'images/haicham.gif';
  dauHaiCham.forEach(anh => {
    if (anh.getAttribute('src') !== nguon) anh.src = nguon;
  });
}

function hienChuSo(anh, so) {
  if (anh.alt !== String(so)) {
    anh.src = `images/0${so}.gif`;
    anh.alt = String(so);
  }
}

function chaoTheoGio(gio) {
  if (gio < 5 || gio >= 22) return 'Chúc ngủ ngon';
  if (gio < 11) return 'Chào buổi sáng';
  if (gio < 13) return 'Chào buổi trưa';
  if (gio < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

function capNhat() {
  const now = new Date();
  const thoiGian = [now.getHours(), now.getMinutes(), now.getSeconds()];
  thoiGian.forEach((so, i) => {
    const [chuc, donVi] = cacCapSo[i].children;
    hienChuSo(chuc, Math.floor(so / 10));
    hienChuSo(donVi, so % 10);
  });
  dongHo.setAttribute('aria-label', thoiGian.map(so => String(so).padStart(2, '0')).join(':'));
  const chao = chaoTheoGio(thoiGian[0]);
  if (loiChao.textContent !== chao) loiChao.textContent = chao;
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) capNhat();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) capNhat();
});
giamChuyenDong.addEventListener('change', capNhatDauHaiCham);

capNhatDauHaiCham();
capNhat();
setInterval(capNhat, 1000);
