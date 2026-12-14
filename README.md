# BelajarPas — Kuis Gaya Belajar (AI Product & Web Developer Demo)

Aplikasi web interaktif dan landing page konversi mobile-first untuk **BelajarPas — Kuis Gaya Belajar** (Visual, Auditori, Kinestetik) bagi siswa SMA & mahasiswa.

🔗 **Live Demo:** https://belajarpas-app-three.vercel.app

## Fitur Utama
- **Landing Page Konversi (3B+)**: Hero interaktif dengan pratinjau 3 gaya belajar, checklist masalah interaktif, manfaat, cara kerja 3 langkah, FAQ accordion, dan sticky CTA khusus mobile.
- **Kuis 8 Pertanyaan V-A-K (3A)**: Progress bar per langkah, navigasi mundur, dan shortcut keyboard (`A`/`B`/`C`).
- **Formulir Lead Capture (Mode Dummy)**: Input nama, email, dan status (Siswa SMA/SMK atau Mahasiswa) dengan validasi sebelum menampilkan hasil.
- **Halaman Hasil Personal**:
  - Grafik Radar Segitiga SVG & grafik batang persentase (Visual, Auditori, Kinestetik).
  - 3 tab interaktif: Checklist 5 Tips Praktis, Strategi Harian & H-2 Ujian, dan Rekomendasi Tools.
  - **AI Study Coach**: Generator rencana belajar personal berdasarkan gaya belajar, mata pelajaran/kuliah tersulit, dan target waktu ujian.
  - **Unduh Kartu Hasil (PNG 1080×1350)**: Ekspor kartu hasil siap bagikan ke media sosial menggunakan HTML5 Canvas.
- **Marketing & Tracking Inspector (Simulasi Bagian 2)**: Panel real-time untuk memantau funnel event Meta Pixel (`PageView`, `ViewContent`, `StartQuiz`, `QuizCompleted`, `Lead`, `CompleteRegistration`), menyalin snippet `fbq()`, serta menguji preset parameter UTM (Instagram Ads, Facebook Ads, WhatsApp).

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- Lucide React Icons
- Vercel (Hosting & HTTPS)

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
