# 🏥 Aplikasi Estimasi Biaya Pengantaran Jenazah - RSPAL dr. Ramelan

Aplikasi *web-based* responsif yang dibangun khusus untuk menghitung kalkulasi dan estimasi biaya pengantaran jenazah dari **RSPAL dr. Ramelan Surabaya** (Rumah Sakit TNI AL dr. Ramelan) menuju ke seluruh kota, kecamatan, dan desa/kelurahan di wilayah Jawa Timur.

## ✨ Fitur Utama
* **Tanpa Framework / Serverless**: Dibangun 100% menggunakan HTML, CSS, Vanilla JavaScript, dan `data_jenazah.js` statis yang berarti sangat cepat, ringan, aman, dan bisa di-host gratis di *GitHub Pages*.
* **Auto-Kalkulasi Pintar**: Otomatis memperhitungkan jarak tempuh yang dipilih, *base rate* per kilometer, elemen biaya tambahan akses desa (+15%), serta elemen tarif gerbang tol terbaru seluruh Jatim.
* **Smart UI dengan `Choices.js`**: Pilihan dropdown bertingkat (Wilayah -> Kecamatan -> Kelurahan) yang mendukung input pencarian otomatis (Searchable Dropdown).
* **Riwayat Pencarian (Recent Searches)**: Menyimpan 3 history navigasi rute terakhir yang diakses pengguna per sesi browser menggunakan `LocalStorage`. Tersedia *"One-click fast mapping"* untuk menggunakan langsung rute lamanya alih-alih mencari opsi dari nol.
* **Fitur Cetak (Printable)**: Antarmuka akan secara otomatis mengganti mode dan ukuran font menyesuaikan ukuran kertas cetak standar (menghilangkan tombol/header yang mengganggu) dan membubuhi *Timestamp* pada bagian hasil estimasi.
* **Light / Dark Mode Presets**: Algoritma bebas ganti tema Mode Gelap dan Terang menyesuaikan standar lingkungan (*Color Accessibility*).
* **Integrasi Google Maps API 🗺️**: Terhubung sempurna dengan protokol Rute Google. Satu klik tombol di rute pilihan akan membuka tab Peta baru sebagai acuan jalan Ambulans.

## 💻 Tech Stack
* **HTML5 & CSS3** (Dilengkapi CSS Variables & Native Media Queries responsivitas standar *Mobile-first*).
* **Vanilla JavaScript (ES6)** (Mekanisme logic Array Matrix filtering dan DOM manipulation efisien yang terpisah dalam `app.js`).
* **[Choices.js](https://github.com/Choices-js/Choices)** Plugin external dipanggil via JS-Delivr CDN memoles interface standard `<select>`.
* **Google Fonts**: Menggunakan tipografi *DM Sans* untuk legibilitas maksimal.

## 🗂 Struktur Repositori
```text
/
├── index.html            // Struktur UI kerangka Web App 
├── data_jenazah.js       // Pusat Array Index jarak, biaya, serta array Kota statis
├── css/
│   └── style.css         // Seluruh Styling Ruleset Dark Mode, Choice.js Custom CSS
└── js/
    └── app.js            // Otak seluruh Kalkulasi Matematika dan Injeksi Visual
```

## 🚀 Cara Menjalankan Secara Lokal (Local Deployment)

Saking ringannya aplikasi modular ini, ada dua cara termudah:
1. **Cara Klasik (Tanpa Install):** Ekstrak dan buka folder projek web jenazah HTML ini, lalu *Double-click* file `index.html`. Browser default (Chrome/Edge/Safari/Firefox) di PC/Laptop Anda akan langsung merespon.
2. **Cara Development:** Import lokasi folder projek ini menggunakan editor code seperti *Visual Studio Code*. Lalu pasang dan gunakan esktensi server **[Live Server]**.

## 🌐 Cara Publikasi ke GitHub Pages
Karena website ini seratus persen Web 2.0 Client-side statis, hosting di GitHub merupakan opsi platform gratis dan terbaik.
1. `Fork` atau tambahkan folder ini lalu buat Repositori Git *Public* baru di akun GitHub Anda dan komit semua file _root_.
2. Buka Tab **Settings** repositori akun Anda.
3. Di sidebar menu sisi kiri, arahkan dan klik label **Pages** (atau *GitHub Pages*).
4. Pada bagian *Build & deployment* -> *Source*, ubah opsi ke **Deploy from a branch**. Arahkan drop-down branch-nya ke nama `main` (atau _master_) dan folder ke `/(root)`. Lalu klik tombol **Save**.
5. Biarkan *GitHub Action Status* memverifikasi halamannya ± 1-2 Menit. 
6. Di halaman Pages tersebut, GitHub akan memberikan link publik berwarna biru. *(Contoh: `https://username.github.io/repo-jenazah-rsal`)* — Aplikasi kini hidup secara daring!

## 📞 Info Kontak Darurat Resmi RSPAL Ramelan
* **Call Center IGD / Pelayanan Ambulans Sentral**: (031) 829-2227
* **Layanan WhatsApp Live (RSAL)**: 0857-0435-7357

---
_Aplikasi kalkulator medis & logistik ini dibangun sepenuhnya difokuskan untuk membantu masyarakat umum, meningkatkan transparansi fasilitas, maupun mengotomatisasi perhitungan petugas loket operasional secara efisien dan cepat di lingkungan RSPAL dr. Ramelan Surabaya._
