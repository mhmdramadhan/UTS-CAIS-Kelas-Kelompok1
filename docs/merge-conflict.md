# Dokumentasi Simulasi dan Penyelesaian Merge Conflict

Dokumen ini mencatat bukti pelaksanaan **Bagian D.5 (Simulasi dan Penyelesaian Merge Conflict)** pada proyek **CAIS**.

## 1. Skenario Konflik
Konflik disimulasikan dengan mengubah **baris yang sama** pada file yang sama (`README.md`, bagian `## Status Proyek`) melalui dua branch terpisah yang bercabang dari commit `main` yang sama:

- **Branch 1 (`conflict-branch-a`, commit `ec65094`)** mengubah baris status menjadi:
  ```text
  Versi 1.0-A: Modul login dan dashboard telah terintegrasi ke branch main.
  ```
- **Branch 2 (`conflict-branch-b`, commit `b9b0319`)** mengubah baris yang sama menjadi:
  ```text
  Versi 1.0-B: Seluruh modul (beranda, login, dashboard, dan data mahasiswa) telah terintegrasi.
  ```

## 2. Kronologi Terjadinya Konflik
1. Branch `conflict-branch-a` digabungkan terlebih dahulu ke `main` tanpa kendala.
2. Saat menjalankan `git merge conflict-branch-b` di branch `main`, Git mendeteksi dua perubahan berbeda pada baris yang sama sehingga memunculkan pesan:
   ```text
   Auto-merging README.md
   CONFLICT (content): Merge conflict in README.md
   Automatic merge failed; fix conflicts and then commit the result.
   ```
3. Git menandai bagian yang berkonflik di dalam `README.md` dengan *conflict markers*:
   ```markdown
   <<<<<<< HEAD
   Versi 1.0-A: Modul login dan dashboard telah terintegrasi ke branch main.
   =======
   Versi 1.0-B: Seluruh modul (beranda, login, dashboard, dan data mahasiswa) telah terintegrasi.
   >>>>>>> conflict-branch-b
   ```

## 3. Penyebab Merge Conflict
Merge conflict terjadi karena **dua branch berbeda memodifikasi baris yang sama pada file yang sama (`README.md`)** sejak titik percabangan (*common ancestor*) terakhir, sehingga Git tidak dapat memutuskan secara otomatis versi mana yang harus dipertahankan.

## 4. Langkah Penyelesaian (Solusi)
1. Membuka file `README.md` yang berkonflik dan membandingkan perubahan dari `HEAD` (`conflict-branch-a`) dan `conflict-branch-b`.
2. Menggabungkan informasi yang relevan menjadi satu kalimat final yang akurat:
   ```text
   Versi 1.0: Seluruh modul (beranda, login, dashboard, dan data mahasiswa) telah terintegrasi ke branch main dan siap didemonstrasikan.
   ```
3. Menghapus seluruh penanda konflik (`<<<<<<< HEAD`, `=======`, `>>>>>>> conflict-branch-b`).
4. Memeriksa kembali isi file `README.md` agar tidak ada sisa penanda konflik atau kesalahan format.
5. Menandai file selesai diperbaiki dengan `git add README.md` lalu menyimpannya dengan commit penyelesaian (`6b5d52f`):
   ```bash
   git commit -m "fix: selesaikan merge conflict pada README.md dari conflict-branch-b"
   ```
