# Dapur Kampus — Portal Kelas Memasak
 
- **Nama:** (isi nama lengkap)
- **NIM:** 250040029
- **Kelas:** (isi kelas)
- **URL GitHub Pages:** https://USERNAME.github.io/NAMA-REPO/
## Deskripsi
Portal informasi dan pendaftaran kelas memasak kampus. Pengunjung melihat jadwal, lokasi, dan kategori menu, lalu mendaftar. Peserta dapat masuk (login simulasi) untuk melihat data pendaftarannya. Proyek front-end statis (HTML, CSS, JavaScript native), tanpa backend.
 
**Variasi topik (NIM 250040029 – Kelas memasak):** peserta memilih sesi dan kategori menu; form memeriksa bahwa kedua pilihan sudah ditentukan.
 
## Fitur
- Informasi acara, kartu sesi (waktu, lokasi, sisa kuota), kategori menu, gambar ilustrasi, HTML semantik.
- Form pendaftaran (teks, email, tel, tanggal, select, radio, textarea, checkbox) dengan validasi sisi klien: kolom wajib, format email/telepon, sesi & menu wajib dipilih, sesi penuh ditolak.
- Umpan balik sukses/gagal, data tampil di tabel peserta.
- Login simulasi dengan `async/await`, token dummy di `sessionStorage`, logout, penanganan sesi kosong/kedaluwarsa (30 menit).
- Dashboard peserta (data dari `localStorage`, difilter berdasarkan email login).
- CSS terpisah: box model, Flexbox, Grid, responsif.
## Cara menjalankan
1. Clone repo, buka dengan Live Server (VS Code) atau `python -m http.server` lalu buka `http://localhost:8000` (ES module membutuhkan server, bukan `file://`).
2. Daftar lewat form dengan email `peserta@kampus.test`.
3. Klik **Masuk**, lalu lihat data di Dashboard.
## Kredensial demo
Email `peserta@kampus.test` — kata sandi `masak123` (hanya demo, bukan rahasia).
 
## Pilihan Web Storage dan batasan keamanan
- `localStorage`: data pendaftaran (harus bertahan setelah tab ditutup).
- `sessionStorage`: token dummy (sesi hilang saat tab ditutup).
- **Batasan:** kredensial ada di source code, token dibuat di browser, dan data bisa diubah siapa pun lewat DevTools. Ini hanya untuk pembelajaran; produksi memerlukan server, hashing kata sandi, dan token bertanda tangan (misal JWT/cookie HttpOnly).
## Konsep web
- **Browser & client:** aplikasi pengguna yang meminta dan menampilkan halaman web; client adalah pihak yang mengirim permintaan.
- **Server:** komputer yang menerima permintaan dan mengirim respons (HTML, CSS, JS, data).
- **HTTP/HTTPS:** protokol permintaan–respons; HTTPS menambah enkripsi TLS sehingga data tidak mudah disadap.
- **DNS:** menerjemahkan nama domain (mis. `github.io`) menjadi alamat IP server.
- **Hosting:** layanan yang menyimpan berkas situs agar bisa diakses publik; di sini GitHub Pages.
- **CORS:** aturan browser yang membatasi halaman memanggil sumber dari origin lain kecuali server mengizinkan lewat header `Access-Control-Allow-Origin`. Proyek ini tidak memanggil API eksternal sehingga tidak terkena CORS.
## Rencana commit (min. 5)
1. `chore: init repo dan struktur folder` 2. `feat: halaman informasi dan CSS` 3. `feat: form pendaftaran dan validasi` 4. `feat: login async dan web storage` 5. `docs: README dan publikasi GitHub Pages`
 