import { getSession, getPendaftar, escapeHtml, namaSesi, SESI, initNav } from './common.js';

initNav();
const session = getSession();
const root = document.getElementById('konten');

if (!session) {
  // Kondisi sesi tidak tersedia / kedaluwarsa
  root.innerHTML = `<div class="alert bad">Sesi tidak ditemukan atau sudah berakhir. Silakan masuk kembali.</div>
    <a class="btn" href="login.html">Ke halaman masuk</a>`;
} else {
  const mine = getPendaftar().filter((p) => p.email === session.email);
  const info = (id) => SESI.find((s) => s.id === id);
  root.innerHTML = `<p>Masuk sebagai <strong>${escapeHtml(session.email)}</strong>. Sesi berakhir ${new Date(session.exp).toLocaleTimeString('id-ID')}.</p>` +
    (mine.length ? `<div class="sesi-grid">${mine.map((p) => `
      <article class="card">
        <h3>${escapeHtml(p.nama)}</h3>
        <p><strong>Sesi:</strong> ${namaSesi(p.sesi)} — ${info(p.sesi)?.waktu ?? ''}</p>
        <p><strong>Lokasi:</strong> ${info(p.sesi)?.lokasi ?? '-'}</p>
        <p><strong>Kategori menu:</strong> ${escapeHtml(p.menu)}</p>
        <p><strong>Telepon:</strong> ${escapeHtml(p.telepon)}</p>
        <p><strong>Alergi/catatan:</strong> ${escapeHtml(p.alergi)}</p>
      </article>`).join('')}</div>`
    : `<div class="note">Belum ada pendaftaran untuk email ini. Daftar di <a href="index.html#daftar">halaman utama</a> dengan email <code>${escapeHtml(session.email)}</code>.</div>`);
}