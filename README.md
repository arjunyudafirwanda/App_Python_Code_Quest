# Python Code Quest v1.0

**Dibuat dan dikembangkan oleh:** Arjun Yuda Firwanda
**Hak cipta:** © 2026 Arjun Yuda Firwanda. All rights reserved.

**Python Code Quest** adalah game edukasi berbasis web untuk peserta didik SMP usia 13–16 tahun. Pemain belajar dasar pemrograman Python melalui tantangan menyusun kode, memprediksi output, dan memperbaiki bug.

## Fitur utama

- 20 misi dalam 5 zona pembelajaran.
- Tipe tantangan interaktif:
  - **Code Builder** — pilih dan susun baris kode ke editor.
  - **Output Predictor** — prediksi hasil eksekusi kode.
  - **Bug Hunter** — pilih perbaikan dari potongan kode yang bermasalah.
- Nama dan usia pemain, dengan pemetaan kelas VII–IX.
- Progres, skor, riwayat misi, streak, dan checkpoint tersimpan per kombinasi nama + usia.
- Misi terbuka secara berurutan. Misi yang selesai dapat ditinjau kembali tanpa memperoleh skor dua kali.
- Dark mode dan light mode.
- Layout responsif untuk desktop, tablet, dan ponsel.
- Tidak membutuhkan server, database, login online, maupun API eksternal.

## Cara menjalankan di Visual Studio Code

1. Ekstrak folder `Python_Code_Quest_v1.0`.
2. Buka folder tersebut melalui **File → Open Folder** di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server**.
4. Klik **Go Live** atau buka `index.html` melalui browser.
5. Masukkan nama dan usia 13–16 tahun untuk mulai bermain.

Aplikasi juga dapat dibuka langsung dengan klik dua kali `index.html`. Live Server disarankan selama proses pengembangan.

## Struktur folder

```text
Python_Code_Quest_v1.0/
├── index.html
├── README.md
├── PANDUAN_MISI.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── app.js
    │   └── missions.js
    └── images/
        ├── logo.svg
        └── favicon.svg
```

## Sistem skor

| Kondisi                                                         | Skor dasar |
| --------------------------------------------------------------- | ---------: |
| Benar pada percobaan pertama                                    |        100 |
| Benar pada percobaan kedua                                      |         70 |
| Benar pada percobaan ketiga                                     |         40 |
| Benar pada percobaan keempat dan seterusnya                     |         20 |
| Bonus setiap 3 misi berturut-turut benar pada percobaan pertama |        +25 |

Jika semua 20 misi diselesaikan dengan benar pada percobaan pertama, skor maksimal adalah **2.150 poin** (2.000 poin dasar + 150 poin bonus streak). Setiap tiga jawaban salah sejak checkpoint terakhir akan mengurangi skor hingga maksimal 20 poin. Skor tidak pernah menjadi negatif.

Bintang misi: 3 bintang untuk benar pada percobaan pertama, 2 bintang untuk percobaan kedua, dan 1 bintang untuk percobaan ketiga atau lebih.

## Penyimpanan progres

Data pemain disimpan pada `localStorage` browser menggunakan kunci `python-code-quest-profiles-v1`. Setiap kombinasi nama (dinormalisasi menjadi huruf kecil) dan usia memiliki profil terpisah. Tema disimpan pada `python-code-quest-theme`.

Data hanya berada di browser/perangkat yang digunakan. Menghapus data situs atau localStorage browser dapat menghapus progres. Tidak ada data yang dikirim ke server.

## Mengubah konten misi

Bank misi berada di `assets/js/missions.js`, sedangkan pengelolaan layar, skor, penyimpanan, dan interaksi berada di `assets/js/app.js`. Gaya visual berada di `assets/css/style.css`.

Untuk misi bertipe `arrange`, `solution` berisi urutan ID baris yang benar. Untuk misi bertipe `predict` atau `debug`, `answer` berisi indeks jawaban benar (dimulai dari 0).

## Deploy ke GitHub Pages

1. Buat repository GitHub baru, misalnya `App_Python_Code_Quest`.
2. Unggah seluruh isi folder proyek, dengan `index.html` berada di root repository.
3. Buka **Settings → Pages**.
4. Pada bagian Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu simpan.
6. Tunggu proses deploy selesai, kemudian buka URL GitHub Pages yang diberikan GitHub.

## Catatan teknis

- Dibangun menggunakan HTML5, CSS3, dan JavaScript vanilla.
- Google Fonts digunakan sebagai peningkatan tampilan opsional. Jika tidak tersedia, browser menggunakan font fallback.
- Tidak ada eksekusi Python sungguhan di browser. Tantangan output dan debugging menggunakan simulasi pembelajaran berbasis skenario/kunci jawaban yang disiapkan pada bank misi.

## Kredit dan hak cipta

Python Code Quest dikembangkan oleh **Arjun Yuda Firwanda**. Hak cipta © 2026 Arjun Yuda Firwanda. Seluruh hak dilindungi.
