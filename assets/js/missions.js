window.PYTHON_MISSIONS = [
  {
    id: 1,
    zone: 1,
    title: "Hello, Python!",
    skill: "OUTPUT PERTAMA",
    type: "arrange",
    story:
      "Kamu baru masuk ke Python Lab. Terminal belum menampilkan apa pun. Tugas pertamamu adalah membuat komputer menyapa dunia.",
    task: "Susun baris kode agar terminal menampilkan teks Hello, Python!",
    lines: [
      { id: "a", text: 'print("Hello, Python!")' },
      { id: "b", text: "# Program pertamaku" },
      { id: "c", text: 'nama = "Coder"' },
    ],
    solution: ["b", "a"],
    hint: "Komentar diawali tanda #. Fungsi print() digunakan untuk menampilkan teks ke terminal.",
    explanation:
      "Python mengeksekusi perintah dari atas ke bawah. Baris komentar tidak dijalankan, sedangkan print() menampilkan teks di dalam tanda kutip.",
    solutionText: '# Program pertamaku\nprint("Hello, Python!")',
  },
  {
    id: 2,
    zone: 1,
    title: "Read the Output",
    skill: "MEMBACA EKSPRESI",
    type: "predict",
    story:
      "Terminal menampilkan sebuah ekspresi matematika. Sebelum tombol Run ditekan, seorang coder yang teliti sudah bisa memperkirakan hasilnya.",
    task: "Apa output dari potongan kode Python berikut?",
    code: "print(2 + 3 * 4)",
    options: ["20", "14", "24", "Error"],
    answer: 1,
    hint: "Perkalian dikerjakan sebelum penjumlahan.",
    explanation:
      "Python mengikuti urutan operasi matematika. Perkalian 3 × 4 dihitung lebih dahulu, lalu ditambah 2. Hasilnya 14.",
    solutionText: "print(2 + 3 * 4)\n# Output: 14",
  },
  {
    id: 3,
    zone: 1,
    title: "Fix the Print Function",
    skill: "DEBUGGING SINTAKS",
    type: "debug",
    story:
      "Robot lab tidak bisa mengirim pesan karena ada satu huruf yang hilang pada nama fungsi. Temukan perbaikannya.",
    task: "Pilih perbaikan yang membuat kode dapat menampilkan Belajar Python!",
    code: 'prnt("Belajar Python!")',
    options: [
      'print("Belajar Python!")',
      'Print("Belajar Python!")',
      'echo("Belajar Python!")',
      'show["Belajar Python!"]',
    ],
    answer: 0,
    hint: "Python menggunakan nama fungsi print dengan huruf kecil dan ejaan yang tepat.",
    explanation:
      "Nama fungsi Python bersifat case-sensitive. Fungsi bawaan untuk menampilkan keluaran adalah print(), bukan Print() atau prnt().",
    solutionText: 'print("Belajar Python!")',
  },
  {
    id: 4,
    zone: 1,
    title: "Store Your Name",
    skill: "VARIABEL & KOMENTAR",
    type: "arrange",
    story:
      "Sistem profil lab perlu menyimpan nama coder, kemudian menampilkannya. Gunakan variabel untuk menyimpan data.",
    task: "Susun kode agar variabel nama dibuat lalu nilainya ditampilkan.",
    lines: [
      { id: "a", text: 'nama = "Naya"' },
      { id: "b", text: "print(nama)" },
      { id: "c", text: "# Menyimpan nama pemain" },
      { id: "d", text: "print(usia)" },
    ],
    solution: ["c", "a", "b"],
    hint: "Buat komentar, isi variabel nama, kemudian tampilkan variabel tersebut.",
    explanation:
      "Variabel adalah tempat untuk menyimpan nilai. Nama variabel ditulis tanpa tanda kutip ketika dipanggil di dalam print().",
    solutionText: '# Menyimpan nama pemain\nnama = "Naya"\nprint(nama)',
  },
  {
    id: 5,
    zone: 2,
    title: "Shopping Calculator",
    skill: "OPERASI ARITMETIKA",
    type: "predict",
    story:
      "Toko digital sedang menghitung total belanja. Setiap item memiliki harga dan jumlah yang disimpan di dalam variabel.",
    task: "Berapa total belanja yang ditampilkan kode berikut?",
    code: "harga = 12000\njumlah = 3\nprint(harga * jumlah)",
    options: ["15.000", "24.000", "36.000", "120.003"],
    answer: 2,
    hint: "Operator * berarti perkalian. Kalikan harga dengan jumlah barang.",
    explanation:
      "Variabel harga bernilai 12.000 dan jumlah bernilai 3. Operasi 12.000 × 3 menghasilkan 36.000.",
    solutionText:
      "harga = 12000\njumlah = 3\nprint(harga * jumlah)\n# Output: 36000",
  },
  {
    id: 6,
    zone: 2,
    title: "Make a Profile Card",
    skill: "F-STRING",
    type: "arrange",
    story:
      "Kamu diminta membuat kartu profil sederhana. Nama dan usia harus disimpan terlebih dahulu, lalu ditampilkan dalam satu kalimat.",
    task: "Susun kode untuk menampilkan output: Halo Raka, usia kamu 14 tahun.",
    lines: [
      { id: "a", text: 'nama = "Raka"' },
      { id: "b", text: "usia = 14" },
      { id: "c", text: 'print(f"Halo {nama}, usia kamu {usia} tahun.")' },
      { id: "d", text: "print(nama + usia)" },
    ],
    solution: ["a", "b", "c"],
    hint: "F-string diawali huruf f sebelum tanda kutip. Variabel di dalam teks ditulis memakai kurung kurawal {}.",
    explanation:
      "F-string memudahkan penyisipan nilai variabel ke dalam teks. Urutannya: definisikan nama dan usia, lalu panggil keduanya di dalam f-string.",
    solutionText:
      'nama = "Raka"\nusia = 14\nprint(f"Halo {nama}, usia kamu {usia} tahun.")',
  },
  {
    id: 7,
    zone: 2,
    title: "Number or Text?",
    skill: "TIPE DATA",
    type: "debug",
    story:
      "Program kasir mengalami masalah saat menjumlahkan nilai. Ternyata angka disimpan sebagai teks, bukan bilangan.",
    task: "Pilih versi kode yang benar agar hasil penjumlahan menjadi 85.",
    code: 'nilai = "80"\nprint(nilai + 5)',
    options: [
      "nilai = 80; print(nilai + 5)",
      'nilai = "80"; print(nilai + "5")',
      'nilai = int("80"); print(nilai + 5)',
      "nilai = str(80); print(nilai + 5)",
    ],
    answer: 2,
    hint: "Gunakan int() untuk mengubah teks angka menjadi bilangan bulat.",
    explanation:
      'String dan integer merupakan tipe data berbeda. int("80") mengonversi teks "80" menjadi bilangan 80 sehingga dapat dijumlahkan dengan 5.',
    solutionText: 'nilai = int("80")\nprint(nilai + 5)\n# Output: 85',
  },
  {
    id: 8,
    zone: 2,
    title: "Compare the Values",
    skill: "OPERATOR PERBANDINGAN",
    type: "predict",
    story:
      "Sebuah aplikasi memeriksa apakah jumlah poin pemain sudah lebih dari target minimum. Hasil perbandingan akan berupa Boolean.",
    task: "Apa output dari kode berikut?",
    code: "poin = 10\nprint(poin > 7)",
    options: ["10", "7", "True", "False"],
    answer: 2,
    hint: "Operator > berarti lebih besar dari. Periksa apakah 10 lebih besar daripada 7.",
    explanation:
      "Ekspresi 10 > 7 bernilai benar. Python menampilkan nilai Boolean True dengan huruf T kapital.",
    solutionText: "poin = 10\nprint(poin > 7)\n# Output: True",
  },
  {
    id: 9,
    zone: 3,
    title: "Pass or Practice?",
    skill: "IF & ELSE",
    type: "arrange",
    story:
      "Aplikasi belajar harus menentukan apakah nilai peserta didik sudah mencapai batas ketuntasan 75.",
    task: "Susun blok if-else berikut dengan urutan dan indentasi yang benar.",
    lines: [
      { id: "a", text: "nilai = 82" },
      { id: "b", text: "if nilai >= 75:" },
      { id: "c", text: '    print("Tuntas")' },
      { id: "d", text: "else:" },
      { id: "e", text: '    print("Remedial")' },
      { id: "f", text: 'print("Selesai")' },
    ],
    solution: ["a", "b", "c", "d", "e"],
    hint: "Kondisi if ditulis setelah nilai. Baris di dalam if dan else harus menjorok ke dalam (indentasi).",
    explanation:
      "Struktur if-else memilih satu cabang berdasarkan kondisi. Karena 82 >= 75 bernilai True, program menampilkan Tuntas.",
    solutionText:
      'nilai = 82\nif nilai >= 75:\n    print("Tuntas")\nelse:\n    print("Remedial")',
  },
  {
    id: 10,
    zone: 3,
    title: "Repeat with For",
    skill: "PERULANGAN FOR",
    type: "predict",
    story:
      "Robot perlu menghitung tiga langkah secara otomatis. Daripada menulis print berulang kali, gunakan loop for.",
    task: "Baris angka apa saja yang muncul ketika kode dijalankan?",
    code: "for angka in range(1, 4):\n    print(angka)",
    options: ["0, 1, 2, 3", "1, 2, 3", "1, 2, 3, 4", "Hanya 4"],
    answer: 1,
    hint: "range(1, 4) dimulai dari 1 dan berhenti sebelum 4.",
    explanation:
      "Batas akhir pada range() tidak ikut dicetak. Loop berjalan untuk angka 1, 2, dan 3.",
    solutionText:
      "for angka in range(1, 4):\n    print(angka)\n# Output:\n# 1\n# 2\n# 3",
  },
  {
    id: 11,
    zone: 3,
    title: "The Missing Colon",
    skill: "DEBUGGING IF",
    type: "debug",
    story:
      "Sensor suhu mengirim nilai, tetapi program berhenti karena struktur kondisi tidak lengkap. Perbaiki kesalahan sintaksnya.",
    task: "Manakah kode yang benar untuk memeriksa suhu di atas 30 derajat?",
    code: 'suhu = 32\nif suhu > 30\n    print("Panas")',
    options: [
      'if suhu > 30:\n    print("Panas")',
      'if (suhu > 30)\nprint("Panas")',
      'if suhu = 30:\n    print("Panas")',
      'IF suhu > 30:\n    print("Panas")',
    ],
    answer: 0,
    hint: "Baris kondisi if harus diakhiri tanda titik dua (:), lalu isi blok diberi indentasi.",
    explanation:
      "Python membutuhkan tanda titik dua setelah kondisi if. Baris perintah di dalam blok harus memiliki indentasi.",
    solutionText: 'suhu = 32\nif suhu > 30:\n    print("Panas")',
  },
  {
    id: 12,
    zone: 3,
    title: "While Countdown",
    skill: "PERULANGAN WHILE",
    type: "predict",
    story:
      "Roket mini akan melakukan hitung mundur tiga langkah. While akan terus berjalan selama kondisi masih benar.",
    task: "Apa urutan output dari kode countdown ini?",
    code: "hitung = 1\nwhile hitung <= 3:\n    print(hitung)\n    hitung += 1",
    options: ["3, 2, 1", "1, 2, 3", "1, 2, 3, 4", "Loop tidak berhenti"],
    answer: 1,
    hint: "Setelah mencetak angka, hitung bertambah satu. Loop berhenti saat hitung menjadi 4.",
    explanation:
      "While menguji kondisi sebelum setiap putaran. Nilai 1, 2, dan 3 dicetak. Saat nilai menjadi 4, kondisi hitung <= 3 salah dan loop berhenti.",
    solutionText:
      "hitung = 1\nwhile hitung <= 3:\n    print(hitung)\n    hitung += 1\n# Output: 1, 2, 3",
  },
  {
    id: 13,
    zone: 4,
    title: "Pick from a List",
    skill: "LIST & INDEX",
    type: "predict",
    story:
      "Inventaris lab menyimpan nama alat dalam sebuah list. Kamu diminta mengambil item kedua.",
    task: "Apa output dari kode berikut? Ingat, indeks list dimulai dari nol.",
    code: 'buah = ["apel", "mangga", "jeruk"]\nprint(buah[1])',
    options: ["apel", "mangga", "jeruk", "1"],
    answer: 1,
    hint: "Indeks 0 adalah item pertama, indeks 1 adalah item kedua.",
    explanation:
      "List menggunakan indeks berbasis nol. buah[0] adalah apel, buah[1] adalah mangga, dan buah[2] adalah jeruk.",
    solutionText:
      'buah = ["apel", "mangga", "jeruk"]\nprint(buah[1])\n# Output: mangga',
  },
  {
    id: 14,
    zone: 4,
    title: "Add a New Item",
    skill: "LIST APPEND",
    type: "arrange",
    story:
      "Daftar perlengkapan tim belum memiliki item pisang. Gunakan method append() untuk menambahkan item baru ke akhir list.",
    task: "Susun kode agar list berisi apel dan pisang, lalu tampilkan hasilnya.",
    lines: [
      { id: "a", text: 'buah = ["apel"]' },
      { id: "b", text: 'buah.append("pisang")' },
      { id: "c", text: "print(buah)" },
      { id: "d", text: 'buah.remove("apel")' },
    ],
    solution: ["a", "b", "c"],
    hint: "Mulai dengan membuat list. Gunakan append() untuk menambahkan item, kemudian tampilkan list.",
    explanation:
      "Method append() menambahkan satu item di bagian akhir list. Hasilnya adalah ['apel', 'pisang'].",
    solutionText: 'buah = ["apel"]\nbuah.append("pisang")\nprint(buah)',
  },
  {
    id: 15,
    zone: 4,
    title: "Build a Function",
    skill: "FUNCTION & PARAMETER",
    type: "debug",
    story:
      "Kamu membuat fungsi untuk menyapa anggota tim. Python memberi pesan error karena deklarasi fungsi belum lengkap.",
    task: "Pilih perbaikan fungsi sapa() yang benar.",
    code: 'def sapa(nama)\n    print(f"Halo {nama}!")',
    options: [
      'def sapa(nama):\n    print(f"Halo {nama}!")',
      'function sapa(nama):\n    print(f"Halo {nama}!")',
      'def sapa nama:\n    print(f"Halo {nama}!")',
      'def sapa(nama);\nprint(f"Halo {nama}!")',
    ],
    answer: 0,
    hint: "Deklarasi fungsi Python dimulai dengan def, parameter di dalam kurung, dan diakhiri titik dua.",
    explanation:
      "Fungsi didefinisikan memakai kata kunci def. Parameter ditempatkan di dalam kurung, lalu tanda titik dua mengawali blok fungsi.",
    solutionText: 'def sapa(nama):\n    print(f"Halo {nama}!")\n\nsapa("Naya")',
  },
  {
    id: 16,
    zone: 4,
    title: "Count the Items",
    skill: "FUNGSI LEN()",
    type: "predict",
    story:
      "Gudang digital perlu mengetahui jumlah perangkat yang tercatat. Python menyediakan fungsi len() untuk menghitung panjang list.",
    task: "Berapa nilai yang akan ditampilkan oleh kode ini?",
    code: 'perangkat = ["mouse", "keyboard", "monitor"]\nprint(len(perangkat))',
    options: ["2", "3", "4", "keyboard"],
    answer: 1,
    hint: "Hitung banyak item di dalam list, bukan indeks terakhir.",
    explanation:
      "List tersebut memiliki tiga elemen. Fungsi len() mengembalikan jumlah elemen, sehingga output-nya 3.",
    solutionText:
      'perangkat = ["mouse", "keyboard", "monitor"]\nprint(len(perangkat))\n# Output: 3',
  },
  {
    id: 17,
    zone: 5,
    title: "Repair the Total",
    skill: "DEBUGGING OPERATOR",
    type: "debug",
    story:
      "Skor permainan harus bertambah lima poin, tetapi hasilnya tidak sesuai. Operator penugasan yang digunakan ternyata keliru.",
    task: "Pilih perbaikan agar total berubah dari 10 menjadi 15.",
    code: "total = 10\ntotal =+ 5\nprint(total)",
    options: ["total += 5", "total == 5", "total *= 5", "total =- 5"],
    answer: 0,
    hint: "Operator += menambahkan nilai ke variabel yang sudah ada.",
    explanation:
      "total =+ 5 sama dengan memberi nilai positif 5, bukan menambahkan 5 ke nilai sebelumnya. Gunakan total += 5 agar total menjadi 15.",
    solutionText: "total = 10\ntotal += 5\nprint(total)\n# Output: 15",
  },
  {
    id: 18,
    zone: 5,
    title: "Odd or Even Detector",
    skill: "MODULO & KONDISI",
    type: "arrange",
    story:
      "Mini aplikasi harus menentukan apakah sebuah angka termasuk genap atau ganjil. Operator modulo (%) membantu memeriksa sisa pembagian.",
    task: "Susun kode untuk menampilkan Genap saat angka habis dibagi dua, selain itu tampilkan Ganjil.",
    lines: [
      { id: "a", text: "angka = 8" },
      { id: "b", text: "if angka % 2 == 0:" },
      { id: "c", text: '    print("Genap")' },
      { id: "d", text: "else:" },
      { id: "e", text: '    print("Ganjil")' },
      { id: "f", text: "if angka / 2 == 0:" },
    ],
    solution: ["a", "b", "c", "d", "e"],
    hint: "Modulo menghasilkan sisa pembagian. Jika angka % 2 == 0, angka tersebut genap.",
    explanation:
      "Operator % menghasilkan sisa pembagian. Bilangan genap memiliki sisa 0 ketika dibagi 2. Karena 8 % 2 == 0, output-nya Genap.",
    solutionText:
      'angka = 8\nif angka % 2 == 0:\n    print("Genap")\nelse:\n    print("Ganjil")',
  },
  {
    id: 19,
    zone: 5,
    title: "Function in Action",
    skill: "MEMANGGIL FUNGSI",
    type: "predict",
    story:
      "Kalkulator mini memiliki fungsi luas() yang mengembalikan hasil perkalian panjang dan lebar. Saat fungsi dipanggil, nilai hasilnya ditampilkan.",
    task: "Berapa output dari program berikut?",
    code: "def luas(p, l):\n    return p * l\n\nprint(luas(5, 3))",
    options: ["8", "10", "15", "53"],
    answer: 2,
    hint: "Fungsi menerima p = 5 dan l = 3, lalu mengembalikan hasil perkalian.",
    explanation:
      "Pemanggilan luas(5, 3) mengirim nilai 5 dan 3 ke parameter p dan l. return p * l menghasilkan 15.",
    solutionText:
      "def luas(p, l):\n    return p * l\n\nprint(luas(5, 3))\n# Output: 15",
  },
  {
    id: 20,
    zone: 5,
    title: "Mini Project: Checkout",
    skill: "INTEGRASI KONSEP",
    type: "arrange",
    story:
      "Final challenge! Toko Code Quest membutuhkan program checkout sederhana. Gabungkan variabel, operasi perkalian, dan f-string untuk membuat struk belanja.",
    task: "Susun kode lengkap agar terminal menampilkan Total: Rp30000.",
    lines: [
      { id: "a", text: "harga = 15000" },
      { id: "b", text: "jumlah = 2" },
      { id: "c", text: "total = harga * jumlah" },
      { id: "d", text: 'print(f"Total: Rp{total}")' },
      { id: "e", text: "total = harga + jumlah" },
      { id: "f", text: 'print("total")' },
    ],
    solution: ["a", "b", "c", "d"],
    hint: "Simpan harga dan jumlah, hitung total dengan perkalian, lalu tampilkan menggunakan f-string.",
    explanation:
      "Misi final menggabungkan variabel, operasi aritmetika, dan f-string. Harga 15.000 dikali dua menghasilkan total 30.000.",
    solutionText:
      'harga = 15000\njumlah = 2\ntotal = harga * jumlah\nprint(f"Total: Rp{total}")\n# Output: Total: Rp30000',
  },
];

window.PYTHON_ZONES = [
  {
    id: 1,
    name: "Python Foundations",
    subtitle: "Meet your first lines of code",
    icon: "⌘",
    color: "violet",
    range: "01—04",
  },
  {
    id: 2,
    name: "Data & Expressions",
    subtitle: "Variables, types and operators",
    icon: "◇",
    color: "blue",
    range: "05—08",
  },
  {
    id: 3,
    name: "Decisions & Loops",
    subtitle: "Make your program think",
    icon: "⑂",
    color: "orange",
    range: "09—12",
  },
  {
    id: 4,
    name: "Lists & Functions",
    subtitle: "Organize and reuse your code",
    icon: "▤",
    color: "green",
    range: "13—16",
  },
  {
    id: 5,
    name: "Debug & Build",
    subtitle: "Fix bugs and build a mini app",
    icon: "⚡",
    color: "pink",
    range: "17—20",
  },
];
