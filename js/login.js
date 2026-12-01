import { setSession, getSession, initNav } from './common.js';

initNav();
if (getSession()) location.replace('dashboard.html');

const DEMO = { email: 'peserta@kampus.test', password: 'masak123' };
const msg = document.getElementById('msg');

// Simulasi pemanggilan API login (async/await). Hanya untuk belajar, TIDAK aman.
const loginApi = (email, password) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (email === DEMO.email && password === DEMO.password) resolve(setSession(email));
    else reject(new Error('Email atau kata sandi salah.'));
  }, 900);
});

document.getElementById('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target.email.value.trim().toLowerCase();
  const password = e.target.password.value;
  const btn = document.getElementById('btn-login');
  if (!email || !password) { msg.className = 'alert bad'; msg.textContent = 'Email dan kata sandi wajib diisi.'; return; }
  btn.disabled = true; btn.textContent = 'Memeriksa...';
  try {
    await loginApi(email, password);
    msg.className = 'alert ok'; msg.textContent = 'Berhasil masuk. Mengalihkan...';
    setTimeout(() => (location.href = 'dashboard.html'), 500);
  } catch (err) {
    msg.className = 'alert bad'; msg.textContent = err.message;
    btn.disabled = false; btn.textContent = 'Masuk';
  }
});