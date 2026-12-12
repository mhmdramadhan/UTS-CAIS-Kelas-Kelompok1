# Collaborative Academic Information System (CAIS)

> **UTS Praktikum Collaborative Computing — TA 2026/2027**  
> **Kelas:** SI_C | **Kelompok:** 1  
> **Dosen Pengampu:** Hartanto SN, S.Kom., M.Kom  
> **Dokumentasi (Google Drive):** [Buka Folder Dokumentasi UTS](https://drive.google.com/drive/folders/11P0pbeApfDUq-z_2xMZ--g5-S6ZyQKeq)

## Deskripsi Aplikasi
**Collaborative Academic Information System (CAIS)** adalah prototype aplikasi web informasi akademik sederhana yang dikembangkan secara kolaboratif menggunakan **HTML, CSS, dan JavaScript murni** (tanpa framework). Aplikasi ini menyediakan halaman beranda, autentikasi login sederhana, dashboard ringkasan akademik, serta modul pengelolaan data mahasiswa.

---

## Fitur Utama
1. **Beranda (`index.html`)** — Menampilkan judul sistem, deskripsi singkat, ringkasan modul, dan navigasi terintegrasi ke seluruh halaman.
2. **Halaman Login (`pages/login.html`)** — Form login sederhana (NIM/Username, kata sandi, pilihan peran) dengan validasi input sisi klien, tombol isi akun demo, dan penyimpanan sesi menggunakan `localStorage`.
3. **Dashboard Akademik (`pages/dashboard.html`)** — Menampilkan sapaan pengguna aktif, statistik akademik dinamis (total mahasiswa, jumlah mahasiswa aktif, rata-rata IPK, mata kuliah aktif, semester aktif), jadwal perkuliahan, dan pengumuman akademik.
4. **Modul Data Mahasiswa (`pages/mahasiswa.html`)** — Menampilkan tabel data mahasiswa (5 data contoh awal), fitur pencarian berdasarkan NIM/Nama/Prodi, filter status (`Aktif`/`Cuti`), serta form tambah dan hapus data mahasiswa yang langsung tersinkronisasi dengan Dashboard.

---

## Anggota Kelompok, Peran & Kontribusi

| No | Nama Mahasiswa | NIM / NPM | Peran | Pembagian Modul & Kontribusi | Tautan Commit / Kontribusi |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | M. Ramadhan | `11523011` | Lead Developer & Integrator | Inisialisasi repo & struktur folder, Beranda, `feature-login`, `feature-dashboard`, `feature-mahasiswa`, merge & simulasi conflict, dokumentasi | [`526342d`](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/commit/526342d396d49b8a88ed0cb1f70d7805cb3a8cbc), [`6b5d52f`](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/commit/6b5d52f5b3fe2fa1d1becb9d1b6d984667a9613c), [PR #1](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/pull/1) |
| 2 | Rayhan Yudhistira Adam | `11523023` | Project Manager & Reviewer 1 | Pembuatan & pengelolaan workspace Trello (daftar tugas, PIC, status), Code Review & Approval Pull Request | [`cf2d8d1`](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/commit/cf2d8d15319b5903a514360c991343cfc2c42d8b), [PR #1](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/pull/1), [Trello](https://trello.com/b/0EMDqQ8Q/uts-cais-sic-kelompok-1) |
| 3 | Donni Setiawan | `11523028` | QA & Reviewer 2 | Pengujian alur aplikasi & navigasi, Code Review & Approval Pull Request, verifikasi kontribusi | [`1184007`](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/commit/1184007ea6a68deb126688f0fd7ddc80d1312cc7), [PR #1](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/pull/1) |

---

## Manajemen Proyek & Aturan Komunikasi

- **Workspace Trello**: [UTS-CAIS-SI_C-Kelompok 1](https://trello.com/b/0EMDqQ8Q/uts-cais-sic-kelompok-1)
- **Daftar Tugas Utama di Trello**:
  1. Struktur Halaman & Beranda (`To Do` → `In Progress` → `Done`)
  2. Halaman Login (`To Do` → `In Progress` → `Done`)
  3. Dashboard Akademik (`To Do` → `In Progress` → `Done`)
  4. Modul Data Mahasiswa (`To Do` → `In Progress` → `Done`)
- **Aturan Komunikasi & Kolaborasi Tim**:
  1. Setiap anggota mengerjakan fitur pada branch masing-masing (`feature-login`, `feature-dashboard`, `feature-mahasiswa`) dan tidak melakukan perubahan langsung pada file modul anggota lain tanpa koordinasi.
  2. Perubahan status pekerjaan selalu diperbarui pada board Trello (`To Do`, `In Progress`, `Done`).
  3. Integrasi ke branch `main` dilakukan melalui Pull Request dengan minimal 2 komentar review dan persetujuan (approval) dari anggota lain.
  4. Pesan commit menggunakan format deskriptif (`init:`, `feat:`, `fix:`, `merge:`, `docs:`).

---

## Struktur Folder

```text
UTS-CAIS-Kelas-Kelompok1/
├── index.html                  # Halaman Beranda & navigasi utama
├── README.md                   # Dokumentasi proyek final
├── .gitignore                  # Daftar file yang diabaikan Git
├── css/
│   ├── style.css               # Stylesheet global (variabel, layout, navbar, footer)
│   ├── login.css               # Stylesheet khusus halaman login
│   ├── dashboard.css           # Stylesheet khusus halaman dashboard
│   └── mahasiswa.css           # Stylesheet khusus tabel & form data mahasiswa
├── js/
│   ├── main.js                 # Utilitas global (data mahasiswa default, sesi user, navbar)
│   ├── login.js                # Validasi form login & simulasi autentikasi
│   ├── dashboard.js            # Render statistik akademik, jadwal, dan pengumuman
│   └── mahasiswa.js            # Render tabel mahasiswa, pencarian, filter, tambah & hapus
├── pages/
│   ├── login.html              # Halaman Form Login
│   ├── dashboard.html          # Halaman Dashboard Akademik
│   └── mahasiswa.html          # Halaman Data Mahasiswa
└── docs/
    ├── merge-conflict.md       # Bukti & penjelasan simulasi penyelesaian merge conflict
    └── bukti-gambar/           # Folder bukti gambar pengumpulan (Bagian F)
        ├── README.md           # Checklist & panduan penamaan bukti gambar
        ├── 01-trello-workspace/
        ├── 02-pull-request-review/
        ├── 03-merge-conflict/
        ├── 04-tampilan-web/
        └── 05-kontribusi-commit/
```

---

## Langkah Menjalankan Prototype

### Opsi 1 — Membuka Langsung di Browser
1. Clone repository ini:
   ```bash
   git clone https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1.git
   cd UTS-CAIS-Kelas-Kelompok1
   ```
2. Klik dua kali file `index.html` atau buka melalui browser (Chrome/Firefox/Edge).

### Opsi 2 — Menggunakan Visual Studio Code (Live Server)
1. Buka folder proyek di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**.
3. Klik kanan pada `index.html` → pilih **Open with Live Server**.

### Opsi 3 — Menggunakan Python HTTP Server (Terminal)
```bash
python3 -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser.

---

## Dokumentasi Pendukung
- Dokumentasi Proyek (Google Drive): [Folder Google Drive](https://drive.google.com/drive/folders/11P0pbeApfDUq-z_2xMZ--g5-S6ZyQKeq)
- Pull Request, Code Review & Approval: [Pull Request #1](https://github.com/mhmdramadhan/UTS-CAIS-Kelas-Kelompok1/pull/1)
- Bukti & Penjelasan Merge Conflict: [`docs/merge-conflict.md`](docs/merge-conflict.md)
- Folder Bukti Gambar Pengumpulan (Bagian F): [`docs/bukti-gambar/`](docs/bukti-gambar/README.md)
