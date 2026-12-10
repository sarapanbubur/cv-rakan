# Personal Digital CV — Rakan Hafizh Atafka

Website Personal Digital CV modern minimalis bertema **Dark Navy & Obsidian Telemetry** untuk **Rakan Hafizh Atafka** (Teknik Telekomunikasi — Networking, Cybersecurity, IoT, dan Otomotif). Dibangun dengan HTML5 semantik, CSS3 modular, dan JavaScript modern tanpa dependency berat agar sangat cepat dan siap dideploy ke **Vercel** melalui **GitHub**.

---

## Struktur Folder

```text
personal-digital-cv/
├── index.html                  # Halaman utama (8 section lengkap + modal interaktif)
├── vercel.json                 # Konfigurasi routing & security headers untuk Vercel
├── .gitignore                  # Daftar file/folder yang diabaikan Git
├── README.md                   # Dokumentasi proyek & panduan deploy
├── assets/
│   ├── docs/
│   │   └── CV-Rakan-Hafizh-Atafka.pdf   # File CV PDF siap unduh
│   └── images/
│       ├── profile.svg                  # Ilustrasi/placeholder foto profil
│       ├── project-networking.svg       # Visual proyek Networking
│       ├── project-cybersecurity.svg    # Visual proyek Cybersecurity
│       ├── project-iot.svg              # Visual proyek IoT
│       └── project-automotive.svg       # Visual proyek Otomotif
├── css/
│   ├── style.css               # Design system, layout responsif, tipografi, komponen
│   └── animations.css          # Animasi scroll-reveal, efek hover, reduced-motion
└── js/
    ├── data.js                 # Pusat data CV (mudah diubah tanpa menyentuh HTML)
    ├── canvas.js               # Latar belakang jaringan sinyal interaktif (Canvas)
    └── main.js                 # Logika render dinamis, scroll-spy, filter, modal, form
```

---

## Fitur Utama

1. **8 Seksi Lengkap**: Home / Personal Profile, About Me, Education, Skills, Experience, Projects, Certificates, dan Contact.
2. **Desain Dark Navy & Minimalist Tech**: Tipografi `Space Grotesk`, `Plus Jakarta Sans`, dan `JetBrains Mono` dengan efek kaca modern dan latar kanvas jaringan sinyal.
3. **Animasi Scroll & Interaksi**:
   - Scroll-reveal halus menggunakan `IntersectionObserver`.
   - Skill progress bar teranimasi saat muncul di viewport.
   - Filter kategori proyek (`Networking`, `Cybersecurity`, `IoT`, `Otomotif`).
   - Modal detail untuk meninjau arsitektur proyek dan kredensial sertifikasi.
   - Navigasi desktop sticky + telemetry rail + drawer menu responsif untuk smartphone.
4. **Tombol Download CV**: Mengunduh file CV PDF langsung dari `assets/docs/CV-Rakan-Hafizh-Atafka.pdf`.
5. **Formulir Kontak & Copy Email**: Validasi form di sisi klien + tombol salin email satu klik dengan notifikasi toast.

---

## Cara Kustomisasi Data Placeholder

1. **Ubah Profil, Pendidikan, Skill, Pengalaman, Proyek, dan Sertifikat**:
   Buka file `js/data.js` lalu sesuaikan data bertanda *Placeholder* (nama kampus, IPK, pengalaman magang, ID sertifikat, tautan GitHub/LinkedIn, serta alamat email).
2. **Ganti Foto Profil**:
   Simpan foto asli Anda ke `assets/images/profile.jpg` (rasio 1:1 disarankan), lalu ubah atribut `src` pada tag `<img>` di bagian `#home` pada `index.html`.
3. **Ganti File CV PDF**:
   Timpa file `assets/docs/CV-Rakan-Hafizh-Atafka.pdf` dengan dokumen CV terbaru Anda (gunakan nama file yang sama atau perbarui `cvPath` di `js/data.js`).

---

## Cara Unggah ke GitHub & Deploy ke Vercel

### 1. Push ke GitHub
```bash
git init
git add .
git commit -m "feat: initial personal digital cv for Rakan Hafizh Atafka"
git branch -M main
git remote add origin https://github.com/<username>/personal-digital-cv.git
git push -u origin main
```

### 2. Deploy ke Vercel
- Login ke [vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
- Klik **Add New Project** → pilih repositori `personal-digital-cv`.
- Pengaturan Build:
  - **Framework Preset**: `Other` (Static Site)
  - **Build Command**: *(kosongkan)*
  - **Output Directory**: `.` *(atau biarkan default)*
- Klik **Deploy**. Website otomatis online dengan HTTPS dan konfigurasi `vercel.json` aktif.
