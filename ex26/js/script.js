const form = document.getElementById('frmClb');
const confirmation = document.getElementById('ketQua');
const identityFields = [form.elements.hoTen, form.elements.maSv];

function validateIdentity(input) {
  const onlySpaces = input.value.length > 0 && !input.value.trim();
  input.setCustomValidity(onlySpaces ? 'Vui lòng nhập nội dung khác khoảng trắng.' : '');
}

function clearConfirmation() {
  confirmation.classList.add('d-none');
  confirmation.textContent = '';
}

form.addEventListener('input', (event) => {
  clearConfirmation();
  if (identityFields.includes(event.target)) {
    validateIdentity(event.target);
  }
});

form.addEventListener('reset', () => {
  clearConfirmation();
  for (const input of identityFields) {
    input.setCustomValidity('');
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  identityFields.forEach(validateIdentity);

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
