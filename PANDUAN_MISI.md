# Panduan 20 Misi — Python Code Quest

**Disusun oleh:** Arjun Yuda Firwanda
**© 2026 Arjun Yuda Firwanda. All rights reserved.**

Panduan ini dapat digunakan guru/mentor untuk mendampingi peserta didik. Setiap zona berisi empat misi.

## Zona 1 — Python Foundations

| Misi                       | Fokus                  | Inti pembelajaran                                                       |
| -------------------------- | ---------------------- | ----------------------------------------------------------------------- |
| 01. Hello, Python!         | `print()` dan komentar | Menyusun komentar serta perintah untuk menampilkan teks.                |
| 02. Read the Output        | Urutan operasi         | `2 + 3 * 4` menghasilkan `14` karena perkalian dikerjakan lebih dahulu. |
| 03. Fix the Print Function | Debugging sintaks      | Memperbaiki salah eja `prnt()` menjadi `print()`.                       |
| 04. Store Your Name        | Variabel               | Menyimpan teks ke variabel dan menampilkan nilainya.                    |

**Refleksi zona:** Apa fungsi `print()`? Apa perbedaan komentar dengan perintah yang dieksekusi? Mengapa nama variabel dapat digunakan kembali?

## Zona 2 — Data & Expressions

| Misi                    | Fokus      | Inti pembelajaran                                                     |
| ----------------------- | ---------- | --------------------------------------------------------------------- |
| 05. Shopping Calculator | Aritmetika | Harga 12.000 × jumlah 3 menghasilkan 36.000.                          |
| 06. Make a Profile Card | F-string   | Menyisipkan variabel ke dalam teks menggunakan `f"...{variabel}..."`. |
| 07. Number or Text?     | Tipe data  | Menggunakan `int()` untuk mengubah string angka menjadi integer.      |
| 08. Compare the Values  | Boolean    | Ekspresi `10 > 7` menghasilkan `True`.                                |

**Refleksi zona:** Mengapa `"80"` berbeda dengan `80`? Apa keluaran operator perbandingan?

## Zona 3 — Decisions & Loops

| Misi                  | Fokus               | Inti pembelajaran                                                 |
| --------------------- | ------------------- | ----------------------------------------------------------------- |
| 09. Pass or Practice? | `if` dan `else`     | Memilih cabang program berdasarkan nilai dan batas ketuntasan.    |
| 10. Repeat with For   | `for` dan `range()` | `range(1, 4)` menghasilkan urutan 1, 2, 3.                        |
| 11. The Missing Colon | Debugging kondisi   | Menambahkan titik dua setelah kondisi `if` dan menjaga indentasi. |
| 12. While Countdown   | `while`             | Mengulang selama kondisi benar dan memperbarui variabel kontrol.  |

**Refleksi zona:** Apa perbedaan `for` dan `while`? Mengapa indentasi dan titik dua penting pada Python?

## Zona 4 — Lists & Functions

| Misi                 | Fokus                | Inti pembelajaran                                                  |
| -------------------- | -------------------- | ------------------------------------------------------------------ |
| 13. Pick from a List | List dan indeks      | Indeks dimulai dari 0; `buah[1]` mengambil item kedua.             |
| 14. Add a New Item   | `append()`           | Menambahkan item ke bagian akhir list.                             |
| 15. Build a Function | Fungsi dan parameter | Mendefinisikan fungsi menggunakan `def`, parameter, dan titik dua. |
| 16. Count the Items  | `len()`              | Menghitung jumlah elemen list.                                     |

**Refleksi zona:** Mengapa indeks pertama adalah 0? Kapan fungsi membantu membuat program lebih terstruktur?

## Zona 5 — Debug & Build

| Misi                       | Fokus                           | Inti pembelajaran                                                               |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------- |
| 17. Repair the Total       | Operator `+=`                   | Memperbarui nilai variabel dengan menambahkan nilai baru.                       |
| 18. Odd or Even Detector   | Modulo dan kondisi              | Bilangan genap memiliki sisa pembagian 0 ketika dibagi 2.                       |
| 19. Function in Action     | `return` dan pemanggilan fungsi | Fungsi `luas(5, 3)` mengembalikan hasil 15.                                     |
| 20. Mini Project: Checkout | Integrasi konsep                | Menggabungkan variabel, perkalian, dan f-string untuk menghitung total belanja. |

**Refleksi akhir:** Bagaimana cara menemukan bug? Mengapa menguji output penting? Konsep Python apa yang paling membantu saat membangun program checkout?

---

## Kunci ringkas fasilitator

- Misi 01: `# Program pertamaku` → `print("Hello, Python!")`.
- Misi 02: `14`.
- Misi 03: `print("Belajar Python!")`.
- Misi 04: komentar → `nama = "Naya"` → `print(nama)`.
- Misi 05: `36000`.
- Misi 06: definisikan `nama`, definisikan `usia`, lalu tampilkan dengan f-string.
- Misi 07: `nilai = int("80")`; `print(nilai + 5)` menghasilkan 85.
- Misi 08: `True`.
- Misi 09: definisikan nilai, `if nilai >= 75:`, isi if, `else:`, isi else.
- Misi 10: `1`, `2`, `3`.
- Misi 11: `if suhu > 30:` lalu baris isi dengan indentasi.
- Misi 12: `1`, `2`, `3`.
- Misi 13: `mangga`.
- Misi 14: buat list → `append()` → `print()`.
- Misi 15: `def sapa(nama):` diikuti blok fungsi berindentasi.
- Misi 16: `3`.
- Misi 17: `total += 5`.
- Misi 18: kondisi `angka % 2 == 0`.
- Misi 19: `15`.
- Misi 20: harga → jumlah → total hasil perkalian → print dengan f-string.

## Rekomendasi pendampingan

1. Minta peserta didik menjelaskan alasan memilih urutan baris kode, bukan sekadar menekan tombol sampai benar.
2. Saat menggunakan Output Predictor, minta peserta didik menelusuri nilai variabel dan operasi satu per satu.
3. Saat Bug Hunter, ajak peserta didik mengidentifikasi jenis kesalahan: salah nama fungsi, tipe data, tanda baca, indentasi, atau operator.
4. Setelah misi selesai, gunakan quick tip dan solution reference untuk diskusi singkat.
5. Ajak peserta didik membuat variasi dari Mini Project Checkout, misalnya mengganti harga, jumlah, atau menambahkan biaya tambahan.
