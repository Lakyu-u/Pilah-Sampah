# 🗑️ Pilah-Sampah — Web Game Interactive

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JS" />
  <img src="https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Apps Script" />
  <img src="https://img.shields.io/badge/Google%20Forms-7248B7?style=for-the-badge&logo=google-forms&logoColor=white" alt="Google Forms" />
</p>

---

## 📌 Tentang Project

**Pilah-Sampah** adalah game edukasi edukatif berbasis web yang dirancang khusus untuk meningkatkan kesadaran memilah sampah (Organik, Anorganik, B3, dan Residu). Game ini dibangun dengan antarmuka yang sangat responsif, energetik dengan nuansa visual **BIGBANG MADE Series** (Merah, Kuning, Biru Tua), serta dilengkapi efek suara interaktif.

Project ini mengombinasikan **Frontend HTML/CSS/JS murni** yang disajikan melalui **Google Apps Script (GAS) Web App**, dan terintegrasi secara *real-time* ke **Google Forms** sebagai backend penyimpan skor & papan peringkat.

---

## ✨ Fitur Utama

- 🎨 **BIGBANG Pop-Art Visual Theme**: Tampilan kontras tinggi dengan typography tebal dan efek glowing yang *eye-catching*.
- 📱 **100% Mobile Responsive (Fit Viewport)**: Menggunakan manipulasi CSS dvh & `safe-area-inset` sehingga pas di berbagai layar HP (iOS Safari / Android Chrome) tanpa hambatan *scroll/overflow*.
- 🔊 **Voiceover & Dynamic BGM**: Dilengkapi fitur Web Speech API yang mengucapkan balasan suara saat jawaban Benar/Salah, dipadu lagu latar BGM berulang.
- ⚡ **Drag & Drop Multi-Touch Control**: Mekanisme seret item sampah yang smooth ke 4 jenis tong sampah dengan efek *highlight glowing*.
- 📊 **Real-time Score Submission**: Terhubung otomatis menyetor Nama, Departemen, dan Skor pengguna ke Google Form/Sheets saat sesi permainan berakhir.
- 🏆 **Global Leaderboard**: Fitur Papan Skor langsung di dalam game yang dipanggil via server-side Apps Script.

---

## 🛠️ Arsitektur & Teknologi

1. **Frontend**: HTML5, CSS3 Grid/Flexbox, Vanilla JavaScript (Pointer Events & SpeechSynthesis API).
2. **Hosting & Script**: Google Apps Script (`doGet()` Web App Delivery).
3. **Database Skor**: Google Forms & Google Sheets (`fetch` via headless `no-cors` request).
4. **Assets**: External MP3 BGM hosted via GitHub Raw.

---

## 🚀 Cara Menjalankan Project (Deployment)

1. **Google Apps Script (Backend)**:
   - Buat project baru di [script.google.com](https://script.google.com).
   - Buat file `Code.gs` dan tambahkan fungsi `doGet()` untuk memuat HTML.
   - Buat file `Index.html` dan masukkan kode antarmuka game.
   - Klik **Deploy** ➔ **New deployment** ➔ Pilih type **Web app**.
   - Set *Who has access* ke **Anyone**.

2. **Google Forms (Storage)**:
   - Hubungkan URL Form Response dan Entry ID (`entry.XXXXX`) pada variabel JS di `Index.html` untuk menyimpan data nama, departemen, dan skor pemain.

---

<p align="center">
  <i>Dikembangkan dengan semangat edukasi kebersihan lingkungan! ♻️</i>
</p>