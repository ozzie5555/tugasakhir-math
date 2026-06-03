# Lingkaran - Materi Pembelajaran Matematika Kelas XI

Panduan pembelajaran interaktif dan komprehensif tentang konsep lingkaran untuk siswa Kelas XI SMA.

---

## [i] Informasi Proyek

**Penulis:** Krisna Mandala Putra  
**Kelas:** XI SIJA 2  
**Sekolah:** SMKN 8 Semarang

---

## [o] Deskripsi

Aplikasi web edukatif yang menyajikan materi lingkaran dengan struktur pembelajaran yang terukur, meliputi:

- Pengertian dan definisi lingkaran
- Unsur-unsur lingkaran (pusat, jari-jari, diameter, dll)
- Rumus-rumus penting
- Persamaan lingkaran (bentuk standar dan umum)
- Kedudukan titik dan garis terhadap lingkaran
- Garis singgung lingkaran
- Contoh soal dengan pembahasan langkah demi langkah
- Latihan soal interaktif dengan jawaban
- Ringkasan materi

---

## [*] Fitur Utama

- **Antarmuka Responsif:** Desain modern yang beradaptasi sempurna di desktop, tablet, dan mobile
- **Navigasi Halus:** Menu navigasi yang memudahkan perpindahan antar topik
- **Konten Interaktif:** Latihan soal dengan tombol untuk menampilkan/menyembunyikan jawaban
- **Visualisasi Diagram:** SVG diagram untuk membantu pemahaman visual
- **Tipografi Profesional:** Menggunakan font Google (Lora & DM Sans) untuk keterbacaan optimal
- **Palet Warna Konsisten:** Skema warna yang dirancang khusus untuk kenyamanan membaca

---

## [>] Teknologi

- **Frontend:** HTML5, CSS3, JavaScript ES6
- **Styling:** CSS Variables, CSS Grid, Flexbox
- **Ikon:** Font Awesome 6.4.0
- **Font:** Google Fonts (Lora, DM Sans)

---

## [^] Struktur File

```
mtk-project/
├── index.html          Halaman utama HTML
├── styles.css          Stylesheet lengkap
├── script.js           Fungsi JavaScript
└── README.md           Dokumentasi proyek
```

---

## [=] Instalasi & Penggunaan

### Metode 1: Buka Langsung
Buka file `index.html` di browser favorit Anda melalui File Explorer atau drag-drop ke browser.

### Metode 2: Menggunakan Web Server (Disarankan)
```bash
# Jika menggunakan Python 3
python -m http.server 8000

# Jika menggunakan Python 2
python -m SimpleHTTPServer 8000

# Jika menggunakan Node.js
npx http-server
```

Kemudian akses `http://localhost:8000` di browser Anda.

---

## [+] Format CSS

Proyek ini menggunakan CSS Variables untuk konsistensi:

```css
:root {
  --navy: #0f2a47;
  --blue: #1d5fa8;
  --accent: #e07b39;
  --teal: #107a6f;
  /* dan lainnya... */
}
```

Tema dapat dikustomisasi dengan mengubah nilai variabel di `styles.css`.

---

## [*] Fungsionalitas JavaScript

### toggleNav()
Mengaktifkan/menonaktifkan menu navigasi mobile.

### toggleAnswer(btn)
Menampilkan/menyembunyikan jawaban pada soal latihan.

### Scroll Event Listener
Menyorot tautan navigasi yang aktif berdasarkan posisi scroll.

---

## [~] Catatan Penting

- Semua konten telah dioptimalkan untuk aksesibilitas
- Responsive design telah diuji di berbagai ukuran layar
- Kompatibel dengan browser modern (Chrome, Firefox, Safari, Edge)
- File CSS dan JavaScript sudah dipisahkan untuk maintainability yang lebih baik

---

## [!] Lisensi

Proyek ini dibuat untuk keperluan pendidikan di SMKN 8 Semarang.

---

**Dibuat dengan perhatian terhadap detail dan standar web development profesional.**
