const form = document.getElementById('frmClb');
const confirmation = document.getElementById('ketQua');

function clearConfirmation() {
  confirmation.classList.add('d-none');
  confirmation.textContent = '';
}

form.addEventListener('input', (event) => {
  clearConfirmation();
  event.target.setCustomValidity('');
});

form.addEventListener('reset', () => {
  clearConfirmation();
  for (const input of form.querySelectorAll('input[type="text"]')) {
    input.setCustomValidity('');
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const input of form.querySelectorAll('input[type="text"]')) {
    if (!input.value.trim()) {
      input.setCustomValidity('Vui lòng nhập nội dung khác khoảng trắng.');
    }
  }

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const hoTen = data.get('fullName').trim();
  const maSv = data.get('studentId').trim();
  confirmation.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${data.get('className')}) | Kỹ năng: ${data.get('kn')}`;
  confirmation.classList.remove('d-none');
});
