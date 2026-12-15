const formThem = document.getElementById('formThem');
const nhapViec = document.getElementById('nhapViec');
const danhSach = document.getElementById('danhSach');
const chanTrang = document.getElementById('chanTrang');

const congViec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

function hienThi() {
  danhSach.innerHTML = '';

  congViec.forEach((viec, index) => {
    const li = document.createElement('li');
    if (viec.done) {
      li.classList.add('done');
    }

    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';

    li.addEventListener('click', () => {
      congViec[index].done = !congViec[index].done;
      hienThi();
    });

    nutXoa.addEventListener('click', (e) => {
      e.stopPropagation();
      congViec.splice(index, 1);
      hienThi();
    });

    li.append(oKiem, tenViec, nutXoa);
    danhSach.appendChild(li);
  });

  const chuaXong = congViec.filter((v) => !v.done).length;
  chanTrang.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

formThem.addEventListener('submit', (e) => {
  e.preventDefault();
  const ten = nhapViec.value.trim();
  if (!ten) return;

  congViec.push({ ten, done: false });
  nhapViec.value = '';
  nhapViec.focus();
  hienThi();
});

hienThi();
