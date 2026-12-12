# Jawaban Pertanyaan Uraian (Bagian G)

**UTS Praktikum Collaborative Computing — TA 2026/2027**

---

### 1. Apa perbedaan `commit`, `push`, `pull`, dan `clone`?
- **`clone`**: Menyalin (*mengunduh*) seluruh repository dari server remote (misalnya GitHub) beserta seluruh riwayat commit dan branch-nya ke komputer lokal untuk pertama kali.
- **`commit`**: Menyimpan snapshot perubahan yang sudah di-stage (`git add`) ke dalam riwayat repository **lokal** beserta pesan perubahan. Operasi ini belum mengirim perubahan ke GitHub.
- **`push`**: Mengunggah (*mengirim*) commit yang ada di branch repository **lokal** ke repository **remote** (GitHub) agar bisa diakses oleh anggota tim lain.
- **`pull`**: Mengambil (*fetch*) perubahan terbaru dari repository **remote** dan langsung menggabungkannya (*merge*) ke branch yang sedang aktif di komputer lokal.

---

### 2. Mengapa branch digunakan saat mengembangkan fitur secara paralel?
Branch digunakan agar setiap anggota tim dapat bekerja secara **terisolasi dan bersamaan** tanpa saling mengganggu stabilitas kode utama (`main`). Manfaat utamanya:
- Branch `main` tetap stabil dan selalu siap dijalankan/didemonstrasikan.
- Setiap fitur (`feature-login`, `feature-dashboard`, `feature-mahasiswa`) memiliki riwayat commit terpisah sehingga mudah ditelusuri dan diuji.
- Meminimalkan risiko kode setengah jadi merusak pekerjaan anggota lain sebelum siap diintegrasikan.

---

### 3. Apa fungsi Pull Request dan code review sebelum merge?
- **Pull Request (PR)** berfungsi sebagai mekanisme pengajuan penggabungan perubahan dari branch fitur ke branch tujuan (`main`), sekaligus menjadi ruang diskusi terdokumentasi atas perubahan kode (*diff*).
- **Code review** oleh anggota lain sebelum merge berfungsi untuk:
  - Memastikan kualitas kode (struktur, penamaan variabel/file, keterbacaan).
  - Mendeteksi bug, broken link, atau ketidaksesuaian fungsi lebih dini.
  - Berbagi pemahaman (*knowledge sharing*) antaranggota tim sehingga semua anggota memahami perubahan yang masuk ke `main`.

---

### 4. Apa penyebab merge conflict dan bagaimana langkah penyelesaiannya?
- **Penyebab**: Terjadi ketika dua branch berbeda melakukan perubahan pada **baris yang sama di file yang sama** (atau satu branch mengubah file sementara branch lain menghapusnya), sehingga Git tidak dapat menggabungkan secara otomatis.
- **Langkah Penyelesaian**:
  1. Identifikasi file yang berkonflik menggunakan `git status`.
  2. Buka file tersebut dan periksa bagian yang ditandai oleh conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
  3. Diskusikan/putuskan perubahan mana yang dipertahankan atau digabungkan, lalu edit file hingga bersih dan **hapus seluruh penanda konflik**.
  4. Uji file/aplikasi untuk memastikan tidak ada error setelah penggabungan.
  5. Jalankan `git add <file>` lalu `git commit` untuk menyelesaikan proses merge.

---

### 5. Bagaimana tim mengintegrasikan frontend dan modul anggota lain tanpa menimpa pekerjaan?
Tim mencegah saling menimpa pekerjaan dengan beberapa praktik kolaboratif:
1. **Pemisahan struktur file modular**: Memisahkan halaman (`pages/login.html`, `pages/dashboard.html`, `pages/mahasiswa.html`), CSS (`css/login.css`, `css/dashboard.css`, `css/mahasiswa.css`), dan JavaScript (`js/login.js`, `js/dashboard.js`, `js/mahasiswa.js`) sehingga setiap anggota mengedit file berbeda.
2. **Pembagian tugas yang jelas di workspace (Trello)** untuk memastikan tidak ada dua orang mengerjakan modul yang sama.
3. **Penggunaan branch terpisah per fitur** dan rutin melakukan `git pull origin main` sebelum merge/PR agar selalu sinkron dengan perubahan terbaru.
4. **Integrasi melalui Pull Request & Code Review** untuk mengecek seluruh perubahan (*diff*) sebelum masuk ke branch `main`.
