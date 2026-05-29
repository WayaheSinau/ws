# WayaheSinau (StudyCenter)

WayaheSinau adalah platform belajar berbasis web untuk siswa. Aplikasi ini menyediakan manajemen tugas, pencarian materi instan (dengan konteks akademik siswa), serta fitur baca PDF dengan coretan (canvas) yang tersimpan di browser.

## Fitur Utama

### 1. Dashboard & Manajemen Tugas
- Kelola daftar tugas (tambah/hapus) beserta deadline.
- Kalender tugas untuk memvisualisasikan tanggal deadline.
- Tombol aksi pada tiap tugas:
  - **Cari Materi**: membuka modal rekomendasi pencarian (YouTube, Google Scholar, Google Search).
  - **Baca & Coret PDF**: membuka reader PDF multi-halaman untuk coretan.

### 2. Pencarian Materi Instan (berbasis konteks)
Saat user klik **Cari Materi**, query pencarian otomatis ditambahkan dengan konteks akademik user:
- **Kelas**
- **Semester**
- **Kurikulum**

Sehingga pencarian YouTube/Scholar/Google lebih relevan.

### 3. Pengaturan Data Akademik (Profile)
- User dapat mengatur: NIS, Kelas, Semester, Kurikulum, dan Sekolah.
- Perubahan disimpan di `localStorage` dan langsung mempengaruhi query pencarian materi agar hasil pencarian materi dapat lebih akurat dan relevan.

### 4. PDF Reader + Coret (Canvas)
- Upload PDF di `reader_canvas.html`.
- Setiap halaman ditampilkan sebagai canvas (Fabric.js) dengan background dari PDF (per halaman).
- Mode coret: **Select / Draw / Erase**.
- Warna dan ukuran kuas bisa diubah.
- Hasil coretan disimpan ke browser melalui **IndexedDB** (flatten menjadi gambar per halaman).

## Cara Menjalankan

### Opsi A (paling mudah): jalankan sebagai file statis
Karena project ini adalah aplikasi front-end murni (HTML/JS), kamu bisa:
1. Buka file `index.html` di browser.
2. Pastikan akses file `reader_canvas.html`, `login.html`, dan asset CDN berjalan via internet.

> Catatan: disarankan pakai Live Server (VSCode) agar tidak ada masalah path.

### Opsi B: pakai VSCode Live Server
1. Install extension **Live Server**.
2. Klik kanan `index.html` → **Open with Live Server**.
3. Buka halaman yang muncul di browser.

## Cara Menggunakan

### 1. Login / Register
- Buka `login.html`.
- Register akun atau gunakan akun yang sudah ada di `localStorage`.

### 2. Set Pengaturan Akademik
- Klik tombol **gear** di dashboard.
- Isi/update:
  - NIS
  - Kelas
  - Semester
  - Kurikulum
  - Sekolah
- Klik **Simpan Perubahan**.

### 3. Kelola Tugas
- Tambahkan tugas pada kolom input.
- Opsional isi deadline.

### 4. Cari Materi
- Klik **Cari Materi** pada tugas tertentu.
- Pilih jalur:
  - Google Scholar
  - YouTube Edukasi
  - Google Search

Query otomatis menyertakan kelas/semester/kurikulum user.

### 5. Baca & Coret PDF
- Klik **Baca & Coret PDF**.
- Di halaman reader:
  - Upload PDF.
  - Coret menggunakan mode Draw / Erase.
  - Klik **Simpan Hasil Coretan** untuk menyimpan ke IndexedDB.

## Struktur File Penting
- `index.html` : Dashboard (tugas, kalender, modal cari materi)
- `login.html` : Login/Register (localStorage)
- `reader_canvas.html` : PDF reader + coret canvas + simpan IndexedDB
- `workspace.html` : workspace canvas (versi/fitur lain, berbasis Fabric.js)
- `document_reader.js` : skrip pembaca dokumen (jika dipakai)

## Catatan Teknis
- Penyimpanan hasil coretan memakai **IndexedDB** karena payload bisa besar.
- Data user (akun & session) memakai **localStorage**.
- Pencarian materi memakai URL query ke layanan pihak ketiga.

---
Jika ingin pengembangan lanjutan (mis. export menjadi file PDF biner, sinkronisasi akun server, DOCX support), bisa ditambahkan sesuai rencana di `TODO.md`.

## Catatan OpenRouter API Key (AI Chat)
- `index.html` **tidak lagi menyimpan** OpenRouter API key di kode.
- Saat tombol **Kirim** ditekan dan API key belum ada/valid, aplikasi akan menampilkan popup untuk memasukkan API key.
- API key yang tersimpan akan digunakan via `localStorage` sehingga user cukup memasukkan **sekali saja**.



