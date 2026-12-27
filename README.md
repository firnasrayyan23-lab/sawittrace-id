# SawitTrace ID

Prototipe web pra-pilot **SawitTrace ID** untuk pendataan poligon kebun sawit rakyat (*offline-first*), cek tumpang tindih kawasan hutan, manajemen arsip ICS siap e-STDB & Wajib ISPO 2029 (Perpres No. 16/2025), serta Kartu QR ID Kebun tanpa login.

- **Live Demo:** https://sawittrace-id.vercel.app
- **Fokus Wilayah:** Kalimantan Timur (Kutai Kartanegara, Paser, Kutai Timur, Berau, PPU)

## Fitur Utama
- **Portal Transparansi Publik** — profil klaster koperasi, alur kerja *hybrid ringan* (1 jalur lurus), dan keterkaitan SDGs 8, 12, 13, 15.
- **Dashboard Monitoring ICS** — KPI kesiapan e-STDB, grafik komposisi status, progres per desa, dan log aktivitas.
- **Peta Poligon GIS** — poligon organik multi-titik WGS84 di atas citra satelit Esri + mode **Vektor Offline**, lengkap dengan **gambar poligon bebas di peta**, kalkulasi luas geodesik (Ha), dan cek irisan kawasan hutan.
- **Full CRUD Klaster & Persil** — tambah, edit, hapus klaster koperasi maupun persil kebun, plus tombol **Reset Data Demo**.
- **Import QField Offline & Ekspor GeoJSON/CSV** — simulasi mode offline kebun dengan antrean lokal (`localStorage`) dan ekspor standar terbuka siap unggah ke portal e-STDB.
- **Kartu QR Petani (Read-Only)** — paspor digital dengan QR ISO yang dapat dibuka tanpa login/password.
- **Simulasi Biaya Kolektif** — kalkulator fleksibel mulai dari 0 dengan input angka bebas dan skema co-funding PKS/BPDPKS.

## Menjalankan Secara Lokal
Aplikasi ini 100% statis (HTML, CSS, Vanilla JS + Leaflet + qrcode-generator). Cukup buka `index.html` dengan Live Server atau jalankan:

```bash
npx serve .
```
