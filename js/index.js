import { SESI, MENU, getPendaftar, savePendaftar, escapeHtml, namaSesi, initNav } from './common.js';

initNav();
const $ = (id) => document.getElementById(id);
const form = $('form-daftar');

const sisaKuota = (id) => {
  const s = SESI.find((x) => x.id === id);
  return s.kuota - getPendaftar().filter((p) => p.sesi === id).length;
};

function renderSesi() {
  $('sesi-grid').innerHTML = SESI.map((s) => `
    <article class="card">
      <h3>${s.nama}</h3>
      <p>${s.waktu}</p><p>${s.lokasi}</p>
      <p class="kuota">Sisa kuota: ${sisaKuota(s.id)} dari ${s.kuota}</p>
    </article>`).join('');
  $('pilih-sesi').innerHTML = '<option value="">-- Pilih sesi --</option>' +
    SESI.map((s) => `<option value="${s.id}">${s.nama} (${s.waktu})</option>`).join('');
}
function renderMenu() {
  $('menu-list').innerHTML = MENU.map((m) => `<li>${m}</li>`).join('');
  $('pilih-menu').innerHTML = MENU.map((m) => `<label><input type="radio" name="menu" value="${m}"> ${m}</label>`).join('');
}
function renderTabel() {
  const list = getPendaftar();
  $('tbody').innerHTML = list.length
    ? list.map((p, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(p.nama)}</td><td>${namaSesi(p.sesi)}</td><td>${escapeHtml(p.menu)}</td></tr>`).join('')
    : '<tr><td colspan="4">Belum ada pendaftar. Jadilah yang pertama!</td></tr>';
}

function setErr(name, msg) {
  const el = $('err-' + name);
  if (el) el.textContent = msg;
  const target = name === 'menu' ? $('pilih-menu-wrap') : form.elements[name];
  target?.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

const validators = {
  nama: (v) => (!v.trim() ? 'Nama wajib diisi.' : v.trim().length < 3 ? 'Nama minimal 3 karakter.' : ''),
  email: (v) => (!v.trim() ? 'Email wajib diisi.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Format email tidak valid.' : ''),
  telepon: (v) => (!v.trim() ? 'Nomor telepon wajib diisi.' : !/^(\+62|62|0)8[0-9]{8,11}$/.test(v.replace(/[\s-]/g, '')) ? 'Gunakan nomor Indonesia, contoh 081234567890.' : ''),
  umur: (v) => (!v ? 'Tanggal lahir wajib diisi.' : new Date(v) > new Date() ? 'Tanggal lahir tidak boleh di masa depan.' : ''),
  sesi: (v) => (!v ? 'Pilih salah satu sesi.' : sisaKuota(v) <= 0 ? 'Sesi ini sudah penuh, pilih sesi lain.' : ''),
  menu: (v) => (!v ? 'Pilih satu kategori menu.' : ''),
  setuju: (_, f) => (f.elements.setuju.checked ? '' : 'Anda harus menyetujui ketentuan.')
};

function validateAll() {
  let ok = true;
  for (const [name, fn] of Object.entries(validators)) {
    const msg = fn(form.elements[name].value ?? '', form);
    setErr(name, msg);
    if (msg) ok = false;
  }
  return ok;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = $('feedback');
  if (!validateAll()) {
    box.className = 'alert bad';
    box.textContent = 'Pendaftaran belum terkirim. Periksa kolom yang bertanda merah.';
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  const btn = $('btn-kirim');
  btn.disabled = true; btn.textContent = 'Mengirim...';
  await new Promise((r) => setTimeout(r, 800)); // simulasi pengiriman
  const d = Object.fromEntries(new FormData(form));
  const list = getPendaftar();
  list.push({ id: Date.now(), nama: d.nama.trim(), email: d.email.trim().toLowerCase(), telepon: d.telepon, lahir: d.umur, sesi: d.sesi, menu: d.menu, alergi: d.alergi || '-' });
  savePendaftar(list);
  box.className = 'alert ok';
  box.textContent = `Terima kasih, ${d.nama.trim()}! Anda terdaftar di sesi ${namaSesi(d.sesi)} dengan menu ${d.menu}.`;
  form.reset();
  btn.disabled = false; btn.textContent = 'Daftar sekarang';
  renderSesi(); renderTabel();
});
form.addEventListener('input', (e) => { if (e.target.name && validators[e.target.name]) setErr(e.target.name, ''); });

$('btn-reset').addEventListener('click', () => {
  if (confirm('Hapus semua data pendaftaran demo di browser ini?')) {
    localStorage.removeItem('kk_pendaftar'); renderSesi(); renderTabel();
  }
});

renderSesi(); renderMenu(); renderTabel();