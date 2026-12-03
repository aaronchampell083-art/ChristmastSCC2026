WEBSITE UNDANGAN + PEMBAYARAN NATAL SCC 2026

FILE UTAMA
- index.html: halaman undangan utama (Heavenly & Spiritual).
- pembayaran.html: laman tambahan khusus informasi pembayaran.
- style.css dan script.js: desain dan interaksi undangan utama.
- payment.css: gaya khusus laman pembayaran.
- assets/logo-scc.png dan assets/logo-salib-merpati.png: logo PNG transparan.

CARA PAKAI
Ekstrak ZIP, lalu buka index.html. Pada navigasi tersedia menu Pembayaran; tombol di bagian RSVP juga mengarah ke laman pembayaran. Di pembayaran.html tersedia tautan kembali ke undangan.

MENAMBAHKAN QR NANTI
Di pembayaran.html cari elemen <div class="qr-placeholder">. Ganti seluruh isi elemen itu dengan:
<img src="assets/qr-pembayaran.png" alt="QR pembayaran Natal SCC 2026">
Simpan gambar QR sebagai assets/qr-pembayaran.png. Tambahkan aturan CSS:
.qr-placeholder { border: 0; background: #fff; }
.qr-placeholder img { width: 100%; height: 100%; object-fit: contain; }

Catatan: nominal dan detail rekening/merchant belum dicantumkan karena belum diberikan.
