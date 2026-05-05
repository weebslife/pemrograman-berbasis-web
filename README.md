# SITTA - Sistem Informasi Tracking dan Transaksi Bahan Ajar

Aplikasi web untuk manajemen bahan ajar Universitas Terbuka (UT). Sistem ini memungkinkan pengelolaan stok bahan ajar, tracking pengiriman, dan manajemen profil pengguna.

![SITTA Logo](assets/img/ut-logo.png)

---

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Teknologi](#-teknologi)
- [Persyaratan Sistem](#-persyaratan-sistem)
- [Cara Setup & Instalasi](#-cara-setup--instalasi)
- [Cara Menjalankan Aplikasi](#-cara-menjalankan-aplikasi)
- [Struktur Folder](#-struktur-folder)
- [Akun Default](#-akun-default)
- [Screenshot](#-screenshot)
- [Lisensi & Copyright](#-lisensi--copyright)

---

## ✨ Fitur Utama

### 1. **Autentikasi Pengguna**
- Login dengan validasi user
- Registrasi user baru
- Lupa password dengan reset password
- Auto-redirect untuk user yang sudah login
- Logout dengan konfirmasi

### 2. **Dashboard**
- Greeting berdasarkan waktu (Pagi/Siang/Sore/Malam)
- Menu navigasi ke berbagai fitur
- Informasi role dan lokasi user

### 3. **Manajemen Bahan Ajar**
- Lihat daftar bahan ajar dengan cover image
- Tambah bahan ajar baru dengan upload gambar
- Edit bahan ajar yang sudah ada
- Hapus bahan ajar custom
- Auto resize & compress gambar (max 800x800px, quality 70%)
- Statistik: Total bahan ajar, total stok, data custom
- Status stok: Aman (hijau), Sedang (orange), Rendah (merah)
- Badge "BARU" untuk data custom
- Reset semua data custom

### 4. **Tracking Pengiriman**
- Cari pengiriman berdasarkan nomor resi
- Lihat detail pengiriman (pengirim, penerima, alamat)
- Status pengiriman dengan progress bar
- Timeline pengiriman dengan timestamp
- Status badge: Delivered, In Transit, Pending

### 5. **Profil Pengguna**
- Lihat informasi profil lengkap
- Edit profil (nama, email, lokasi)
- Ubah password dengan validasi
- Avatar dengan inisial nama

### 6. **Fitur Tambahan**
- Responsive design (mobile & desktop)
- Hamburger menu untuk mobile
- Sticky navbar
- Custom alert/confirm/prompt (tidak pakai browser default)
- Data persistence dengan localStorage
- WCAG AA compliant (accessibility)
- Font Awesome icons
- Smooth animations & transitions

---

## 🛠 Teknologi

- **HTML5** - Struktur halaman
- **CSS3** - Styling & responsive design
- **JavaScript (Vanilla)** - Logika aplikasi
- **localStorage** - Penyimpanan data di browser
- **Font Awesome 6.5.1** - Icon library

**Tidak ada framework atau library JavaScript** (React, Vue, Angular, jQuery, dll.)

---

## 💻 Persyaratan Sistem

### Software yang Dibutuhkan:
1. **Visual Studio Code** (atau code editor lainnya)
   - Download: https://code.visualstudio.com/

2. **Extension Live Server** (untuk VSCode)
   - Untuk menjalankan aplikasi di local server

3. **Browser Modern**
   - Google Chrome (recommended)
   - Mozilla Firefox
   - Microsoft Edge
   - Safari

---

## 🚀 Cara Setup & Instalasi

### Langkah 1: Install Visual Studio Code
1. Download VSCode dari https://code.visualstudio.com/
2. Install sesuai sistem operasi Anda (Windows/Mac/Linux)
3. Buka VSCode setelah instalasi selesai

### Langkah 2: Install Extension Live Server
1. Buka VSCode
2. Klik icon **Extensions** di sidebar kiri (atau tekan `Ctrl+Shift+X`)
3. Ketik **"Live Server"** di search box
4. Cari extension oleh **Ritwick Dey**
5. Klik tombol **Install**
6. Tunggu hingga instalasi selesai

![Live Server Extension](https://raw.githubusercontent.com/ritwickdey/vscode-live-server/master/images/Screenshot/vscode-live-server-animated-demo.gif)

### Langkah 3: Download/Clone Project
1. Download project ini atau clone dari repository
2. Extract file ZIP (jika download)
3. Simpan di folder yang mudah diakses

### Langkah 4: Buka Project di VSCode
1. Buka VSCode
2. Klik **File** → **Open Folder**
3. Pilih folder project SITTA
4. Klik **Select Folder**

---

## ▶️ Cara Menjalankan Aplikasi

### Metode 1: Menggunakan Live Server (Recommended)

1. Pastikan Anda sudah membuka folder project di VSCode
2. Buka file `index.html` di VSCode
3. Klik kanan pada file `index.html`
4. Pilih **"Open with Live Server"**
5. Browser akan otomatis terbuka di `http://127.0.0.1:5500/`
6. Aplikasi siap digunakan!

**Atau:**
- Klik tombol **"Go Live"** di status bar VSCode (pojok kanan bawah)

### Metode 2: Buka Langsung di Browser

1. Buka folder project
2. Double-click file `index.html`
3. File akan terbuka di browser default

**⚠️ Catatan:** Beberapa fitur mungkin tidak berfungsi dengan baik jika dibuka langsung tanpa server (file:// protocol). Gunakan Live Server untuk hasil terbaik.

---

## 📁 Struktur Folder

```
SITTA/
├── assets/
│   ├── css/
│   │   └── style.css              # Semua styling aplikasi
│   ├── img/
│   │   ├── ut-logo.png            # Logo Universitas Terbuka
│   │   ├── kepemimpinan.jpg       # Cover bahan ajar
│   │   ├── manajemen_keuangan.jpg
│   │   ├── mikrobiologi.jpg
│   │   ├── paud_perkembangan.jpeg
│   │   ├── pengantar_komunikasi.jpg
│   │   └── PKN.jpg
│   └── js/
│       ├── data.js                # Data dummy (users, bahan ajar, tracking)
│       ├── login.js               # Logika login, register, forgot password
│       ├── dashboard.js           # Logika dashboard
│       ├── bahan-ajar.js          # Logika manajemen bahan ajar
│       ├── tracking.js            # Logika tracking pengiriman
│       ├── profile.js             # Logika profil user
│       └── custom-alert.js        # Custom alert/confirm/prompt
├── dashboard/
│   └── index.html                 # Halaman dashboard
├── bahan-ajar/
│   └── index.html                 # Halaman informasi bahan ajar
├── tracking/
│   └── index.html                 # Halaman tracking pengiriman
├── profile/
│   └── index.html                 # Halaman profil user
├── index.html                     # Halaman login (entry point)
└── README.md                      # Dokumentasi ini
```

---

## 👤 Akun Default

Gunakan salah satu akun berikut untuk login:

### Admin
- **Email:** `admin@ut.ac.id`
- **Password:** `admin123`
- **Role:** Admin
- **Lokasi:** Jakarta

**Atau buat akun baru** melalui menu **Daftar** di halaman login.

---

## 📸 Screenshot

### Halaman Login
![Login Page](assets/img/screenshots/login.png)
*Halaman login dengan form email dan password, serta opsi lupa password dan daftar*

### Dashboard
![Dashboard](assets/img/screenshots/dashboard.png)
*Dashboard utama dengan greeting dan menu navigasi ke berbagai fitur*

### Informasi Bahan Ajar
![Bahan Ajar](assets/img/screenshots/bahan-ajar.png)
*Halaman manajemen bahan ajar dengan statistik, grid card, dan fitur CRUD*

### Tracking Pengiriman
![Tracking](assets/img/screenshots/tracking.png)
*Halaman tracking dengan detail pengiriman, status, dan timeline perjalanan*

### Profil User
![Profile](assets/img/screenshots/profile.png)
*Halaman profil user dengan informasi akun dan opsi edit profil/ubah password*

---

## 🎨 Fitur Desain

- **Color Scheme:**
  - Primary: Yellow (#F9DD00)
  - Secondary: Blue Tosca (#094594)
  - Text: Dark Gray (#1a1a1a, #2d2d2d, #4a4a4a)

- **Typography:**
  - Font: Segoe UI
  - Base size: 16px (desktop), 14px (mobile)
  - Line height: 1.5-1.6

- **Responsive Breakpoint:**
  - Mobile: ≤1080px
  - Desktop: >1080px
  - Max content width: 768px

- **Accessibility:**
  - WCAG AA compliant colors
  - Keyboard navigation support
  - Focus indicators
  - Required field markers (*)

---

## 🔧 Troubleshooting

### Masalah: Live Server tidak muncul
**Solusi:**
1. Pastikan extension Live Server sudah terinstall
2. Restart VSCode
3. Buka file HTML, lalu klik kanan → Open with Live Server

### Masalah: Data tidak tersimpan
**Solusi:**
1. Pastikan menggunakan Live Server (bukan file:// protocol)
2. Cek apakah localStorage diaktifkan di browser
3. Cek console browser untuk error (F12 → Console)

### Masalah: Gambar tidak muncul
**Solusi:**
1. Pastikan path gambar benar
2. Cek folder `assets/img/` ada dan berisi gambar
3. Refresh browser (Ctrl+F5)

### Masalah: Styling tidak muncul
**Solusi:**
1. Cek apakah file `assets/css/style.css` ada
2. Clear browser cache (Ctrl+Shift+Delete)
3. Hard refresh (Ctrl+F5)

---

## 📝 Catatan Penting

1. **Data Storage:**
   - Semua data disimpan di localStorage browser
   - Data akan hilang jika localStorage dibersihkan
   - Tidak ada database backend

2. **Upload Gambar:**
   - Gambar di-convert ke base64
   - Auto resize ke max 800x800px
   - Auto compress dengan quality 70%
   - Ukuran file max 5MB (sebelum kompresi)

3. **Browser Compatibility:**
   - Chrome 90+ ✅
   - Firefox 88+ ✅
   - Edge 90+ ✅
   - Safari 14+ ✅
   - IE 11 ❌ (tidak support)

4. **Routing:**
   - Menggunakan folder-based routing
   - URL: `/dashboard/`, `/bahan-ajar/`, `/tracking/`, `/profile/`
   - Tidak ada `.html` di URL

---

## 🤝 Kontribusi

Project ini dibuat untuk tujuan pembelajaran. Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📄 Lisensi & Copyright

**Copyright © 2026 Adin Shobirin**

Project ini dibuat **hanya untuk tujuan pembelajaran dan edukasi**.

### Ketentuan Penggunaan:

✅ **DIPERBOLEHKAN:**
- Menggunakan untuk belajar dan praktek coding
- Memodifikasi kode untuk keperluan pembelajaran
- Menggunakan sebagai referensi tugas kuliah/sekolah
- Sharing untuk teman/komunitas belajar

❌ **TIDAK DIPERBOLEHKAN:**
- Menggunakan untuk keperluan komersial
- Menjual atau memperjualbelikan project ini
- Mengklaim sebagai karya sendiri tanpa atribusi

---

## 📞 Kontak & Support

Jika ada pertanyaan atau masalah:

- **GitHub:** [https://github.com/weebslife](https://github.com/weebslife)
- **Email:** shobirinadin@gmail.com
- **Instagram:** [@adin_shobirin](https://instagram.com/adin_shobirin)
- **Repository:** [SITTA Project](https://github.com/weebslife/sitta-ut)

---

## 🙏 Acknowledgments

- **Universitas Terbuka** - Logo dan branding
- **Font Awesome** - Icon library
- **Visual Studio Code** - Code editor
- **Live Server Extension** - Development server

---

## 📚 Referensi & Resources

- [MDN Web Docs](https://developer.mozilla.org/) - HTML, CSS, JavaScript documentation
- [Font Awesome](https://fontawesome.com/) - Icon library
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) - Accessibility standards
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) - Browser storage

---

**Selamat Belajar! 🚀**

Dibuat dengan ❤️ untuk pembelajaran web development

---

*Last Updated: 2026*
