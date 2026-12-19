const congGat = document.querySelector('.cong-gat');
const trangThai = document.getElementById('trang-thai');

function capNhatTrangThai() {
  const cheDoToi = document.body.classList.contains('toi');
  congGat.setAttribute('aria-checked', String(cheDoToi));
  trangThai.textContent = cheDoToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đã tắt chế độ tối).';
}

congGat.addEventListener('click', () => {
  document.body.classList.toggle('toi');
  capNhatTrangThai();
});

capNhatTrangThai();
