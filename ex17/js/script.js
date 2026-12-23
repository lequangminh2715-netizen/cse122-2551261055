function checkName(value) {
  const name = value.trim().normalize();
  if (!name) return 'Vui lòng nhập họ và tên';
  return [...name].length < 2 ? 'Họ và tên phải có ít nhất 2 ký tự' : '';
}

function checkEmail(value, input) {
  const email = value.trim();
  if (!email) return 'Vui lòng nhập email';
  if (email.endsWith('@')) return 'Email không hợp lệ (thiếu tên miền)';
  const pattern = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
  return !input.validity.typeMismatch && pattern.test(email)
    ? ''
    : 'Email không hợp lệ (ví dụ an.nv@tlu.edu.vn)';
}

const form = document.querySelector('.thedk');
const password = document.getElementById('password');
const confirmation = document.getElementById('confirm');

const checks = {
  name: checkName,
  email: checkEmail,
  password(value) {
    if (!value) return 'Vui lòng nhập mật khẩu';
    return [...value].length < 6 ? 'Mật khẩu phải có ít nhất 6 ký tự' : '';
  },
  confirm(value) {
    if (!value) return 'Vui lòng xác nhận mật khẩu';
    return value === password.value ? '' : 'Mật khẩu xác nhận không khớp';
  }
};
