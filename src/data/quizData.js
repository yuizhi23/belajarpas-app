export const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: 'Memahami Bab Baru',
    encouragement: 'Langkah awal yang seru!',
    question:
      'Saat pertama kali mempelajari materi baru yang cukup rumit (misalnya untuk UTS atau SNBT), cara mana yang paling cepat membuatmu paham?',
    options: [
      {
        id: '1a',
        style: 'visual',
        text: 'Melihat diagram, grafik, mind map, atau menonton video yang penuh ilustrasi visual.',
      },
      {
        id: '1b',
        style: 'auditori',
        text: 'Mendengarkan penjelasan guru/dosen, podcast edukasi, atau diskusi bareng teman.',
      },
      {
        id: '1c',
        style: 'kinestetik',
        text: 'Langsung mencoba latihan soal, simulasi, atau mempraktikkan contoh kasusnya.',
      },
    ],
  },
  {
    id: 2,
    category: 'Kebiasaan Mencatat',
    encouragement: 'Bagus, lanjut terus!',
    question: 'Bagaimana tampilan catatan belajar yang paling nyaman kamu baca ulang?',
    options: [
      {
        id: '2a',
        style: 'kinestetik',
        text: 'Catatan ringkas berisi poin-poin langkah kerja atau contoh soal yang kutulis ulang sambil berpikir aktif.',
      },
      {
        id: '2b',
        style: 'visual',
        text: 'Rapi dengan warna stabilo berbeda, panah penghubung, kotak penting, atau sketsa kecil.',
      },
      {
        id: '2c',
        style: 'auditori',
        text: 'Aku jarang mencatat detail — lebih suka merekam suara penjelasan atau membacanya keras-keras.',
      },
    ],
  },
  {
    id: 3,
    category: 'Menghafal Istilah & Rumus',
    encouragement: 'Keren, hampir setengah jalan!',
    question:
      'Besok ada kuis dadakan yang butuh hafalan istilah atau rumus penting. Strategi andalanmu adalah...',
    options: [
      {
        id: '3a',
        style: 'auditori',
        text: 'Mengulang-ulang materi dengan suara lantang, membuat jembatan keledai berirama, atau menjelaskannya ke diri sendiri.',
      },
      {
        id: '3b',
        style: 'kinestetik',
        text: 'Menulis ulang rumusnya berkali-kali di kertas coretan sambil berjalan mondar-mandir atau memakai flashcard fisik.',
      },
      {
        id: '3c',
        style: 'visual',
        text: 'Menempelkan ringkasan/sticky notes di dinding atau membayangkan posisi rumus itu di halaman buku.',
      },
    ],
  },
  {
    id: 4,
    category: 'Suasana di Kelas / Kuliah',
    encouragement: 'Setengah jalan terlewati!',
    question: 'Di kelas atau ruang kuliah, momen mana yang paling membuatmu tetap fokus?',
    options: [
      {
        id: '4a',
        style: 'visual',
        text: 'Saat pengajar menampilkan slide yang rapi, bagan alur, atau menggambar konsep di papan tulis.',
      },
      {
        id: '4b',
        style: 'kinestetik',
        text: 'Saat ada sesi praktik, studi kasus langsung, eksperimen lab, atau kerja proyek.',
      },
      {
        id: '4c',
        style: 'auditori',
        text: 'Saat pengajar bercerita dengan intonasi menarik dan membuka sesi tanya-jawab interaktif.',
      },
    ],
  },
  {
    id: 5,
    category: 'Mengingat Informasi',
    encouragement: 'Pola belajarmu mulai terlihat!',
    question: 'Ketika mencoba mengingat kembali materi saat ujian, apa yang biasanya pertama kali muncul di kepalamu?',
    options: [
      {
        id: '5a',
        style: 'kinestetik',
        text: 'Ingatan tentang pengalaman saat mengerjakan soal serupa atau praktik yang pernah kulakukan.',
      },
      {
        id: '5b',
        style: 'auditori',
        text: 'Suara guru/dosen saat menjelaskan, atau kalimat yang pernah kuucapkan saat berdiskusi.',
      },
      {
        id: '5c',
        style: 'visual',
        text: 'Gambaran letak teks, warna stabilo, tabel, atau diagram dari buku dan catatanku.',
      },
    ],
  },
  {
    id: 6,
    category: 'Belajar Kelompok',
    encouragement: 'Tinggal 2 pertanyaan lagi!',
    question: 'Saat ikut belajar kelompok menjelang ujian, peran apa yang paling cocok untukmu?',
    options: [
      {
        id: '6a',
        style: 'auditori',
        text: 'Menjadi moderator diskusi, saling menjelaskan konsep secara lisan, atau sesi tebak-tebakan soal.',
      },
      {
        id: '6b',
        style: 'visual',
        text: 'Membuat rangkuman visual bersama, mind map di kertas besar, atau merapikan slide presentasi.',
      },
      {
        id: '6c',
        style: 'kinestetik',
        text: 'Mengerjakan paket latihan soal bareng, simulasi ujian pakai timer, atau mempraktikkan proyek.',
      },
    ],
  },
  {
    id: 7,
    category: 'Menghadapi Soal Sulit',
    encouragement: 'Satu langkah lagi sebelum hasil!',
    question: 'Jika kamu mentok di satu soal atau konsep yang susah dipahami, apa yang biasanya langsung kamu lakukan?',
    options: [
      {
        id: '7a',
        style: 'visual',
        text: 'Mencari video penjelasan di YouTube atau menggambar ulang hubungan antar konsepnya.',
      },
      {
        id: '7b',
        style: 'kinestetik',
        text: 'Membongkar soalnya langkah demi langkah, mencoba beberapa variasi angka/kasus sampai ketemu polanya.',
      },
      {
        id: '7c',
        style: 'auditori',
        text: 'Bertanya langsung ke teman/mentor agar dijelaskan secara lisan, atau membaca soalnya pelan-pelan dengan bersuara.',
      },
    ],
  },
  {
    id: 8,
    category: 'Gangguan Konsentrasi',
    encouragement: 'Pertanyaan terakhir!',
    question: 'Hal apa yang paling cepat memecah fokusmu saat sedang serius belajar?',
    options: [
      {
        id: '8a',
        style: 'kinestetik',
        text: 'Harus duduk diam terlalu lama mendengarkan ceramah panjang tanpa ada aktivitas praktik.',
      },
      {
        id: '8b',
        style: 'visual',
        text: 'Meja belajar yang berantakan, tampilan slide penuh teks rapat tanpa visual, atau banyak gerakan di sekitar.',
      },
      {
        id: '8c',
        style: 'auditori',
        text: 'Suara berisik, obrolan orang lain yang tidak relevan, atau suara bising di latar belakang.',
      },
    ],
  },
];

export const LEARNING_STYLES = {
  visual: {
    id: 'visual',
    name: 'Visual',
    shortLabel: 'Si Arsitek Peta Pikiran',
    badge: 'Tipe Pemikir Gambar & Pola',
    tagline: 'Otakmu paling cepat menyerap informasi lewat mata — warna, bagan, struktur, dan ilustrasi.',
    sampleHack: 'Ubah 1 bab panjang jadi Mind Map 1 halaman dengan maksimal 3 warna stabilo.',
    color: {
      primary: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      bar: 'bg-indigo-600',
      hex: '#4f46e5',
      badgeBg: 'bg-indigo-100 text-indigo-800',
      gradient: 'from-indigo-600 via-blue-600 to-violet-600',
    },
    description:
      'Kamu cenderung memahami konsep secara utuh ketika bisa "melihat" hubungannya. Teks panjang yang monoton sering membuatmu cepat lelah, tetapi begitu diubah menjadi mind map, tabel perbandingan, atau diagram alur, materi langsung menempel kuat di ingatan.',
    characteristics: [
      'Mudah mengingat letak informasi di halaman catatan atau warna stabilo tertentu.',
      'Lebih nyaman belajar di tempat yang rapi secara visual dan minim distraksi pandangan.',
      'Cepat menangkap pola dari grafik, infografis, dan video pembelajaran.',
    ],
    tips: [
      {
        title: 'Ubah Bab Panjang Jadi Mind Map 1 Halaman',
        detail:
          'Sebelum menghafal detail, petakan kerangka besar satu bab dalam satu lembar diagram bercabang agar otakmu melihat gambaran utuhnya.',
      },
      {
        title: 'Gunakan Sistem Color-Coding yang Konsisten',
        detail:
          'Pakai maksimal 3 warna stabilo (kuning = definisi, biru = rumus/data, hijau = contoh) supaya mata cepat memindai saat review H-1 ujian.',
      },
      {
        title: 'Ganti Teks Rapat dengan Tabel Perbandingan',
        detail:
          'Untuk materi teori atau sejarah, rangkum persamaan dan perbedaannya dalam tabel 2–3 kolom agar lebih mudah diingat secara fotografis.',
      },
      {
        title: 'Manfaatkan Video Animasi & Sketsa Sendiri',
        detail:
          'Saat mentok pada konsep abstrak, cari video animasi 5–10 menit lalu gambar ulang alurnya dengan versimu sendiri.',
      },
      {
        title: 'Tempel Ringkasan Kunci di Area Pandang',
        detail:
          'Tempel sticky notes berisi rumus atau kosakata penting di dekat meja belajar agar otakmu memprosesnya berulang secara alami.',
      },
    ],
    routine: {
      daily: 'Sisihkan 15 menit setelah kelas untuk merapikan catatan menjadi diagram alur atau kotak poin berwarna.',
      examPrep: 'Review menggunakan mind map dan tabel perbandingan H-2 sebelum ujian; hindari membaca buku teks mentah dari awal.',
    },
    tools: ['Excalidraw / Miro (Mind Map)', 'Notion (Tabel & Toggle)', 'Canva / GoodNotes', 'YouTube Edukasi Visual'],
  },
  auditori: {
    id: 'auditori',
    name: 'Auditori',
    shortLabel: 'Si Narator Konsep',
    badge: 'Tipe Pemikir Suara & Diskusi',
    tagline: 'Otakmu paling tajam saat mendengar, berbicara, berdiskusi, dan merangkai konsep lewat kata-kata.',
    sampleHack: 'Tutup buku, lalu jelaskan ulang 1 sub-bab dengan suara lantang (Teknik Feynman).',
    color: {
      primary: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      bar: 'bg-amber-500',
      hex: '#d97706',
      badgeBg: 'bg-amber-100 text-amber-800',
      gradient: 'from-amber-500 via-orange-500 to-rose-500',
    },
    description:
      'Kamu menyerap materi paling efektif melalui pendengaran dan penjelasan verbal. Membaca diam-diam terlalu lama bisa terasa membosankan, tetapi begitu kamu mendiskusikannya atau menjelaskannya ulang dengan suara sendiri, konsep langsung terasa klik.',
    characteristics: [
      'Cepat menangkap inti materi dari penjelasan lisan guru/dosen dibanding membaca buku teks sendirian.',
      'Sering mengingat materi melalui intonasi, ritme kalimat, atau percakapan saat belajar bareng.',
      'Sangat sensitif terhadap kebisingan latar yang mengganggu fokus belajar.',
    ],
    tips: [
      {
        title: 'Terapkan Teknik Feynman Secara Lisan',
        detail:
          'Setelah membaca satu sub-bab, tutup bukumu dan jelaskan ulang materinya dengan suara lantang seolah sedang mengajari teman.',
      },
      {
        title: 'Rekam Ringkasan Suara 3 Menit (Voice Note)',
        detail:
          'Rekam poin penting pelajaran dengan suaramu sendiri, lalu dengarkan ulang saat perjalanan ke sekolah/kampus atau sebelum tidur.',
      },
      {
        title: 'Buat Kelompok Diskusi & Sesi Tanya-Jawab',
        detail:
          'Ajak 1–2 teman untuk saling melempar pertanyaan lisan. Mendengar dan menjawab langsung memperkuat memori jangka panjangmu.',
      },
      {
        title: 'Gunakan Mnemonik Berirama untuk Hafalan',
        detail:
          'Ubah daftar istilah sulit menjadi singkatan, rima, atau kalimat unik yang enak diucapkan agar lebih mudah dipanggil saat ujian.',
      },
      {
        title: 'Kendalikan Lingkungan Suara dengan Noise Control',
        detail:
          'Jika suasana ramai, gunakan earphone dengan instrumental tenang/lo-fi tanpa lirik agar otak tidak terpecah oleh obrolan sekitar.',
      },
    ],
    routine: {
      daily: 'Buat rekaman suara 2–3 menit berisi intisari materi hari ini segera setelah selesai jam pelajaran/kuliah.',
      examPrep: 'Adakan sesi kuis tanya-jawab lisan bareng teman H-2 ujian dan putar ulang voice note rangkumanmu.',
    },
    tools: ['Voice Memos / Recorder', 'Podcast Edukasi', 'Discord / Study Group Voice', 'Text-to-Speech Reader'],
  },
  kinestetik: {
    id: 'kinestetik',
    name: 'Kinestetik',
    shortLabel: 'Si Eksekutor Praktik',
    badge: 'Tipe Pemikir Praktik & Aksi',
    tagline: 'Otakmu paling cepat paham saat tangan ikut bekerja — langsung praktik, eksperimen, dan latihan soal.',
    sampleHack: 'Mulai langsung dari 2 contoh soal dulu, baru buka teori untuk menambal yang salah.',
    color: {
      primary: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      bar: 'bg-emerald-600',
      hex: '#059669',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    },
    description:
      'Kamu belajar paling maksimal melalui pengalaman langsung ("learning by doing"). Duduk diam berjam-jam hanya membaca teori membuat energimu cepat habis, tetapi begitu kamu langsung mengerjakan studi kasus, simulasi, atau latihan soal, pemahamanmu melesat jauh.',
    characteristics: [
      'Lebih cepat paham saat langsung mencoba soal/proyek dibanding membaca teori panjang di awal.',
      'Sulit fokus jika harus duduk statis terlalu lama tanpa jeda gerak.',
      'Ingatan paling kuat menempel pada hal yang pernah ditulis ulang, dipraktikkan, atau dialami.',
    ],
    tips: [
      {
        title: 'Balik Urutannya: Mulai dari Contoh Soal & Praktik',
        detail:
          'Jangan habiskan 1 jam hanya membaca bab. Lihat 2–3 contoh soal lebih dulu, kerjakan, lalu baru kembali ke teori untuk menambal bagian yang keliru.',
      },
      {
        title: 'Gunakan Sesi Pomodoro 25/5 dengan Jeda Gerak',
        detail:
          'Belajar fokus 25 menit lalu bangun 5 menit untuk stretching atau jalan sebentar. Ini menjaga energimu tetap stabil tanpa gelisah.',
      },
      {
        title: 'Pakai Flashcard Fisik & Kertas Coretan Aktif',
        detail:
          'Tulis pertanyaan di sisi depan dan jawaban di sisi belakang kartu. Memegang, membalik, dan menyortir kartu melibatkan memori motorikmu.',
      },
      {
        title: 'Hubungkan Teori dengan Studi Kasus Nyata',
        detail:
          'Setiap mempelajari konsep baru, tanyakan: "Di dunia nyata ini dipakai untuk apa?" lalu buat mini-proyek atau simulasi kecil.',
      },
      {
        title: 'Belajar Sambil Berdiri atau Ganti Posisi Berkala',
        detail:
          'Sesekali baca ringkasan sambil berdiri atau jalan pelan di kamar saat menghafal — gerakan ringan justru membantu otak kinestetik tetap fokus.',
      },
    ],
    routine: {
      daily: 'Kerjakan minimal 3–5 soal latihan aktif atau buat catatan coretan tangan setiap selesai 1 sesi belajar 25 menit.',
      examPrep: 'Lakukan simulasi ujian memakai timer sungguhan H-2 ujian, lalu bedah ulang soal-soal yang salah.',
    },
    tools: ['Anki / Quizlet (Active Recall)', 'Timer Pomodoro', 'Kertas Coretan & Flashcard Fisik', 'Platform Latihan Soal Interaktif'],
  },
};

export const LANDING_FAQS = [
  {
    q: 'Apakah kuis BelajarPas benar-benar gratis dan tanpa login?',
    a: 'Ya, 100% gratis dan tidak perlu membuat akun atau kata sandi. Kamu cukup menjawab 8 pertanyaan singkat lalu mengisi nama & email agar hasil personalmu langsung muncul.',
  },
  {
    q: 'Berapa lama waktu yang dibutuhkan untuk menyelesaikan kuis?',
    a: 'Rata-rata hanya 1,5 sampai 2 menit. Setiap pertanyaan dirancang singkat dan langsung menggambarkan situasi belajar sehari-hari siswa SMA dan mahasiswa.',
  },
  {
    q: 'Bagaimana jika skor gaya belajarku seimbang di dua tipe?',
    a: 'Tidak masalah! BelajarPas akan menampilkan persentase lengkap ketiga gaya belajarmu (Visual, Auditori, Kinestetik) beserta catatan khusus jika kamu termasuk tipe pembelajar kombinasi.',
  },
  {
    q: 'Apakah nama dan email yang saya isi disimpan ke database?',
    a: 'Pada versi demo ini, isian nama dan email bersifat dummy di browser kamu saja (tidak disimpan ke server/database), sekaligus memperlihatkan simulasi pelacakan event Lead.',
  },
];
