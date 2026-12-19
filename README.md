# Panduan Mahir I'rob — Aplikasi PWA

Aplikasi belajar i'rab dan baca kitab gundul yang bisa dipasang di layar utama
dan dipakai offline. Berjalan tanpa build: HTML, CSS, dan JavaScript biasa.
Data tersimpan di `localStorage` perangkat pengguna.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Aplikasi utama. CSS, font, dan pop-up instal tertanam di dalamnya. |
| `sw.js` | Service worker untuk mode offline. Harus berupa file terpisah (aturan browser). |
| `manifest.json` | Manifest aplikasi. **Wajib**, dibutuhkan Chrome agar terpasang sebagai aplikasi (bukan pintasan). |
| `icon-192.png`, `icon-512.png` | Ikon aplikasi. |
| `icon-maskable-512.png` | Ikon adaptif Android. |
| `apple-touch-icon.png` | Ikon layar utama iPhone/iPad (180×180). |
| `README.md` | Panduan ini. |

Semua file di atas (kecuali README) wajib diunggah ke akar repo, dalam satu folder yang sama.

## Deploy ke GitHub Pages (drag & drop)

1. Masuk ke GitHub, klik **New repository**, beri nama (mis. `irob`), pilih **Public**, lalu **Create repository**.
2. Di halaman repo, klik **uploading an existing file** (atau *Add file → Upload files*).
3. Tarik semua file dari folder ini ke halaman tersebut, lalu klik **Commit changes**.
   Pastikan `index.html` dan `sw.js` berada di akar repo, bukan di dalam subfolder.
4. Buka **Settings → Pages**. Pada *Build and deployment*, pilih **Deploy from a branch**,
   branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu 1–2 menit. Alamat aplikasi: `https://NAMA-AKUN.github.io/NAMA-REPO/`

Harus lewat **HTTPS** (GitHub Pages sudah otomatis). Service worker tidak aktif
kalau `index.html` dibuka langsung dari penyimpanan HP atau komputer.

## Memperbarui aplikasi

1. Ubah `index.html` sesuai kebutuhan.
2. Naikkan angka `VERSION` di baris pertama `sw.js` (mis. `v1.0.1` → `v1.0.2`).
3. Unggah ulang kedua file ke repo dan *Commit*.

Pengguna yang membuka aplikasi akan langsung menerima versi baru, dan halaman
dimuat ulang otomatis satu kali.

## Cara memasang di perangkat

Pop-up instal muncul otomatis 4 detik setelah aplikasi dibuka, menyesuaikan perangkat:

- **Android Chrome/Edge:** tombol **Instal Sekarang**.
- **Android Samsung Internet/Firefox:** menu ⋮ → Tambahkan ke layar utama.
- **iPhone Safari:** Bagikan → Tambah ke Layar Utama.
- **iPhone Chrome atau browser dalam Instagram/FB/TikTok/WhatsApp:** buka di Safari, dengan tombol **Salin Link**.
- **Laptop:** tombol instal di Chrome/Edge, atau File → Add to Dock di Safari Mac.

Aturan pop-up:

- Tombol **Nanti saja** menyembunyikannya selama 3 hari.
- Tidak muncul kalau aplikasi sudah terpasang.
- Tombol manual **Instal Aplikasi** ada di beranda (dan di header pada layar lebar).

## Mengganti ikon

Ikon sudah tertanam di `index.html`. Kalau ingin mengganti, kirim gambar baru
(PNG persegi, minimal 512×512) dan minta dibuatkan ulang. Setelah itu naikkan
`VERSION` di `sw.js`. Pengguna yang sudah memasang aplikasi perlu menghapus dan
memasangnya lagi agar ikon di layar utama berubah.

## Pemecahan masalah

- **Pop-up instal tidak muncul:** mungkin sedang disembunyikan 3 hari karena "Nanti saja".
  Pakai tombol **Instal Aplikasi** di beranda, atau hapus data situs di browser.
- **Perubahan tidak terlihat:** pastikan `VERSION` di `sw.js` sudah dinaikkan,
  lalu tutup dan buka ulang aplikasi.
- **Tidak bisa offline:** buka aplikasi sekali saat online agar tersimpan.
  Fitur *Uji I'rob Kalimat* tetap butuh internet karena memanggil layanan AI.
- **Halaman 404 setelah deploy:** cek bahwa `index.html` ada di akar repo
  dan GitHub Pages sudah diaktifkan.

## Catatan Netlify (opsional)

Kalau suatu saat deploy ke Netlify, tambahkan `netlify.toml` dengan header
`no-cache` untuk `sw.js` dan manifest. File itu belum disertakan karena
GitHub Pages tidak memakainya.

## Layar masuk (password)

Saat pertama dibuka, aplikasi meminta email dan password. Email boleh diisi apa saja,
yang diperiksa hanya password (huruf besar/kecil tidak berpengaruh). Setelah berhasil
masuk, pengguna tetap masuk di perangkat itu, termasuk saat offline.

Daftar password disimpan dalam bentuk hash SHA-256 di `index.html`, bukan teks biasa.
Untuk mengganti atau menambah password, minta dibuatkan ulang `index.html`, lalu naikkan
`VERSION` di `sw.js`.

Catatan: pengaman ini berjalan di sisi browser, jadi cukup untuk membatasi pengguna
umum, tetapi bukan pengaman tingkat server.
