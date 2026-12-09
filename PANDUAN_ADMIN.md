# 📖 Buku Panduan Penggunaan Dashboard Admin
### Website Undangan Digital Pernikahan Meli & Acok

Selamat datang di Buku Panduan Penggunaan Dashboard Admin Undangan Digital! Buku panduan ini disusun untuk membantu calon mempelai dan pengelola undangan dalam mengelola data tamu, menyebarkan undangan personal via WhatsApp & Instagram, hingga merekap konfirmasi kehadiran tamu (RSVP) secara praktis dan otomatis.

---

## 📌 Daftar Isi
1. [Bab 1: Cara Akses & Masuk Dashboard (Login PIN)](#bab-1-cara-akses--masuk-dashboard-login-pin)
2. [Bab 2: Mengenal Tata Letak & Statistik Dashboard](#bab-2-mengenal-tata-letak--statistik-dashboard)
3. [Bab 3: Cara Menambahkan Tamu Undangan (Manual & Excel)](#bab-3-cara-menambahkan-tamu-undangan-manual--excel)
4. [Bab 4: Cara Menyebarkan Undangan (WhatsApp & Instagram)](#bab-4-cara-menyebarkan-undangan-whatsapp--instagram)
5. [Bab 5: Mengubah Format Teks Pesan Undangan](#bab-5-mengubah-format-teks-pesan-undangan)
6. [Bab 6: Melihat Rekap Kehadiran Tamu (Data RSVP)](#bab-6-melihat-rekap-kehadiran-tamu-data-rsvp)
7. [Bab 7: Tanya Jawab & Tips Penting (FAQ)](#bab-7-tanya-jawab--tips-penting-faq)

---

## Bab 1: Cara Akses & Masuk Dashboard (Login PIN)

Buka browser (Chrome, Safari, dsb.) di HP atau laptop, lalu buka tautan:
> **`https://meliwedding.vercel.app/admin`** *(TODO: Ganti dengan domain live)*

- Ketik **4 digit PIN** melalui keypad di layar atau keyboard: **`1371`** *(dapat diubah lewat variabel `NEXT_PUBLIC_ADMIN_PIN`)*.
- Sistem otomatis memverifikasi begitu 4 digit terisi (tanpa perlu tekan Enter).
- Sesi login tersimpan otomatis di perangkat Anda. Gunakan tombol **Keluar** jika ingin mengunci kembali dashboard.

---

## Bab 2: Mengenal Tata Letak & Statistik Dashboard

- **Menu Bar Atas**: Tombol **Lihat Web** (membuka tampilan undangan asli di tab baru) dan **Keluar**.
- **Statistik Pengiriman Undangan**: Menampilkan **Total Tamu**, **Sudah Kirim**, **Belum Kirim**, dan persentase progres.
- **Statistik RSVP**: Menampilkan **Total RSVP**, **Akan Hadir** (total estimasi orang/porsi), dan **Berhalangan**.
- **Tab Navigasi Mobile**: Beralih cepat antara **Kelola Tamu** dan **Respon RSVP** dengan satu sentuhan.

---

## Bab 3: Cara Menambahkan Tamu Undangan (Manual & Excel)

1. **Input Manual (Satu per Satu)**: Ketik nama tamu → klik **`+ Tambah`**.
2. **Impor Excel / CSV (`.xlsx`, `.xls`, `.csv`)**:
   - Klik **`Upload Excel`** → klik **`Unduh Contoh (.xlsx)`** jika belum punya formatnya.
   - Isi daftar nama di kolom `Nama Tamu`, simpan, lalu unggah kembali.
   - Sistem otomatis melewati nama duplikat yang sudah terdaftar.
3. **Tempel Daftar Nama (*Paste* dari WhatsApp/Notes)**:
   - Buka modal **`Upload Excel`** → pilih tab **`Tempel Daftar Nama`**.
   - Tempel daftar bernomor (`1. Budi`, `2. Siti`, dst.) → sistem otomatis membersihkan nomor urut dan mendeteksi duplikat.

---

## Bab 4: Cara Menyebarkan Undangan (WhatsApp & Instagram)

- **Badge Status Pengiriman** (`Belum Terkirim` / `Sudah Terkirim`): Berubah otomatis saat dikirim, atau ketuk kapan saja untuk ubah manual.
- **Kirim WA**: Membuka aplikasi WhatsApp dengan pesan personal yang sudah berisi nama tamu & link unik, lalu otomatis menandai tamu sebagai *Sudah Terkirim*.
- **Kirim IG**:
  - Jika username IG sudah disimpan: pesan otomatis disalin (*auto-copy*) dan langsung membuka ruang DM 1-on-1 Instagram tamu (`https://ig.me/m/username`). Anda tinggal tekan lama → **Paste** → Kirim.
  - Jika belum disimpan: muncul popup untuk mengisi `@username` IG tamu (bisa disimpan atau langsung buka DM umum).
- **Salin Teks / Salin Link**: Menyalin pesan lengkap atau tautan saja untuk dikirim ke Telegram, SMS, atau Email.
- **Tip**: Gunakan filter **`Belum`** agar hanya menampilkan tamu yang belum dikirimi undangan.

---

## Bab 5: Mengubah Format Teks Pesan Undangan

1. Klik **`Edit Teks WA`**.
2. Ubah kata-kata sesuai keinginan, pastikan tetap menyertakan variabel **`{nama}`** dan **`{link}`** (tersedia tombol sisip cepat).
3. Cek tampilan di tab **`Pratinjau`**, lalu klik **`Simpan Format`**.
4. Klik **`Kembalikan Default`** kapan saja untuk kembali ke redaksi awal.

---

## Bab 6: Melihat Rekap Kehadiran Tamu (Data RSVP)

- Gunakan filter **`Semua`**, **`Hadir`**, atau **`Batal`**.
- Setiap kartu RSVP menampilkan nama tamu, jumlah orang, alamat/domisili, dan waktu konfirmasi.
- Gunakan tombol ikon tempat sampah (`🗑️`) untuk menghapus RSVP satuan, atau **`Kosongkan RSVP`** untuk mereset seluruh data uji coba.
- Menghapus nama di Daftar Tamu otomatis membersihkan data RSVP miliknya jika namanya cocok.

---

## Bab 7: Tanya Jawab & Tips Penting (FAQ)

- **Apakah fitur Kirim IG aman?** 100% aman. Dashboard tidak pernah meminta login atau password Instagram Anda; hanya menyalin teks dan membuka link DM resmi Meta (`ig.me`).
- **Apakah data hilang jika browser ditutup?** Tidak. Data tersimpan di cloud database Supabase dan bisa diakses bersamaan dari HP mempelai pria & wanita dengan PIN `1371`.

Semoga seluruh rangkaian acara pernikahan Meli & Acok berjalan lancar, penuh berkah, dan bahagia selamanya! 💐💍✨
