# Catatan desain dan audit

Tujuan utama layar depan adalah membantu orang yang baru datang memilih ibadah. Pembanding yang dipelajari:

- https://jpcc.org/jpcckids dan https://www.life.church/kids/ untuk pemisahan kelompok usia dan informasi sebelum kedatangan.
- https://www.framer.com/marketplace/templates/steeple-church/ untuk hubungan antara media, kegiatan dan pelayanan. Foto dokumenter memenuhi layar, dengan kontrol manual agar orang bisa membaca tanpa dikejar waktu.
- https://github.com/ngwessels/opensource-church-websites sebagai direktori pembanding open source.
- https://github.com/miqdadbadjuber/anti-slop untuk peninjauan visual, bahasa, kode dan perilaku mobile.

## Laporan revisi editorial

- Arah visual (PASS). Judul Newsreader dan teks DM Sans tegak memakai warna tanah dari foto senja. Sapaan di tengah mengikuti posisi kelompok di bukit. Foto memudar ke warna kertas agar kontrol punya latar terang. Lapisan bawah gelap untuk jam ibadah. Simbol salib dengan sinar pagi dipakai kembali di panel doa.
- Tata letak (PASS). Agenda mengelompokkan jam menurut hari. Foto kapel dan panduan kunjungan tetap di sisi kiri pada layar besar. Undangan makan bersama menjadi jeda visual sebelum daftar isi khotbah. Formulir doa diutamakan di atas layanan lain pada ponsel.
- Gerak (PASS). Foto berganti atas permintaan, garis posisi dan panel samping mengikuti tindakan pembaca. Preferensi pengurangan gerakan dihormati.
- Pengujian (PARTIAL). Chromium pada 320, 390, 768, 1024, 1366 dan 1440 piksel tanpa overflow horizontal halaman utama. Skenario interaksi desktop dan ponsel simulasi mencakup menu, dialog, filter, jadwal pribadi, unduhan ICS, pencarian, catatan, simulasi persembahan dan tiga foto utama. Belum diuji pada Safari fisik, pembaca layar atau pengukuran kontras setiap piksel.
- Kejujuran konten (PASS). Contoh lokasi dan kegiatan, batas fitur, lisensi font dan sumber foto didokumentasikan. Tidak ada data donasi atau testimoni rekaan.
