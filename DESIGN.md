# Catatan desain dan audit

Tujuan utama layar depan adalah membantu orang yang baru datang memilih ibadah. Pembanding yang dipelajari:

- https://jpcc.org/jpcckids dan https://www.life.church/kids/ untuk pemisahan kelompok usia dan informasi sebelum kedatangan.
- https://www.framer.com/marketplace/templates/steeple-church/ untuk hubungan antara media, kegiatan dan pelayanan. Foto dokumenter memenuhi layar, dengan kontrol manual agar orang bisa membaca tanpa dikejar waktu.
- https://github.com/ngwessels/opensource-church-websites sebagai direktori pembanding open source.
- https://github.com/miqdadbadjuber/anti-slop untuk peninjauan visual, bahasa, kode dan perilaku mobile.

## Laporan

- Hard gate — PARTIAL. Navigasi, filter, detail kegiatan, dialog, simpan/hapus, unduhan ICS dan TXT serta simulasi diuji di Chromium pada 390 dan 1440 px. Lebar halaman awal diperiksa juga di 320 dan 768 px. Belum ada pengukuran kontras per piksel untuk semua foto, pengujian setiap kombinasi kontrol, Safari fisik atau pembaca layar.
- Purpose — PASS. DM Sans tebal dan rapat menjaga sapaan dua baris. Aksen hijau limau menghubungkan simbol salib, garis sapaan dan tindakan utama. Lapisan gelap memisahkan teks dari cahaya panggung. Jadwal mengikuti pola warta jemaat dengan tanggal dan jam sejajar. Latar kertas dan ruang antarbagian membedakan fungsi tanpa deretan kartu.
- Liveliness — PASS. Gerak sedang, kepadatan tinggi di jadwal, rendah di sambutan. Crossfade mengikuti pilihan foto dan sapuan jari, panel dari samping menjaga posisi baca, reduced motion mematikan transisi.
- Honesty — PASS. Tidak ada angka pencapaian, testimoni, rekening atau alamat karangan yang ditawarkan sebagai data resmi. Halaman mencantumkan status demo dan sumber materi pihak ketiga.
