// Data bersama + helper sesi. sessionStorage dipilih untuk token karena sesi hilang saat tab ditutup.
export const SESI = [
  { id: 's1', nama: 'Sabtu Pagi', waktu: 'Sabtu, 6 Des 2026 • 09.00–12.00', lokasi: 'Laboratorium Tata Boga A', kuota: 12 },
  { id: 's2', nama: 'Sabtu Siang', waktu: 'Sabtu, 6 Des 2026 • 13.00–16.00', lokasi: 'Laboratorium Tata Boga A', kuota: 12 },
  { id: 's3', nama: 'Minggu Pagi', waktu: 'Minggu, 7 Des 2026 • 09.00–12.00', lokasi: 'Laboratorium Tata Boga B', kuota: 12 }
];
export const MENU = ['Masakan Nusantara', 'Kue & Roti', 'Vegetarian', 'Seafood'];

const KEY_DATA = 'kk_pendaftar';
const KEY_SESI = 'kk_session';
const TTL = 30 * 60 * 1000;

export const getPendaftar = () => {
  try { return JSON.parse(localStorage.getItem(KEY_DATA)) ?? []; }
  catch { return []; }
};
export const savePendaftar = (list) => localStorage.setItem(KEY_DATA, JSON.stringify(list));

export const getSession = () => {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY_SESI));
    if (!s || Date.now() > s.exp) { sessionStorage.removeItem(KEY_SESI); return null; }
    return s;
  } catch { return null; }
};
export const setSession = (email) => {
  const s = { token: 'dummy.' + btoa(email + ':' + Date.now()), email, exp: Date.now() + TTL };
  sessionStorage.setItem(KEY_SESI, JSON.stringify(s));
  return s;
};
export const logout = () => sessionStorage.removeItem(KEY_SESI);

export const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const namaSesi = (id) => SESI.find((s) => s.id === id)?.nama ?? '-';

// Navigasi: ganti tautan Login/Logout sesuai status sesi
export function initNav() {
  const slot = document.getElementById('auth-link');
  if (!slot) return;
  if (getSession()) {
    slot.innerHTML = '<a href="dashboard.html">Dashboard</a> <button class="btn alt" id="btn-logout" type="button">Keluar</button>';
    document.getElementById('btn-logout').addEventListener('click', () => { logout(); location.href = 'index.html'; });
  } else {
    slot.innerHTML = '<a class="btn" href="login.html">Masuk</a>';
  }
}