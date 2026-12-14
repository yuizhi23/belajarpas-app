import { useState, useEffect } from 'react';
import { Sparkles, Wand2, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

const SUBJECTS = [
  'Matematika / Kalkulus',
  'Biologi / IPA',
  'Ekonomi / Akuntansi',
  'Sejarah / Hukum',
  'Bahasa Inggris',
  'Pemrograman / IT',
];

const TIMEFRAMES = [
  { id: 'besok', label: 'Besok Ujian (SKS)' },
  { id: 'seminggu', label: 'Persiapan 7 Hari' },
  { id: 'rutin', label: 'Belajar Rutin' },
];

function generateStudyPlan(styleId, subject, timeframe, userName) {
  const styleStrategies = {
    visual: {
      besok: [
        `Buat Mind Map 1 halaman untuk 3 bab terpenting di ${subject} — pakai 3 warna stabilo (kuning = konsep inti, biru = rumus/fakta, hijau = contoh).`,
        `Tonton 2 video ringkasan visual/animasi (${subject}) berdurasi 5–8 menit di kecepatan 1.25x, lalu gambar ulang diagramnya tanpa melihat layar.`,
        `Sebelum tidur, foto mind map-mu dan pindai selama 5 menit agar memori fotografismu mengunci pola utamanya.`,
      ],
      seminggu: [
        `Hari 1–2: Petakan silabus ${subject} menjadi tabel perbandingan dan diagram alur di Notion/Excalidraw.`,
        `Hari 3–5: Ubah setiap sub-bab menjadi 1 lembar sketsa visual + tempel sticky notes rumus/istilah kunci di dekat meja belajarmu.`,
        `Hari 6–7: Review cepat semua mind map sambil mengerjakan 1 paket latihan soal dan tandai kesalahan dengan warna merah.`,
      ],
      rutin: [
        `Setiap selesai kelas ${subject}, luangkan 15 menit mengubah catatan mentah menjadi diagram alur atau tabel ringkas.`,
        `Gunakan sistem color-coding yang sama sepanjang semester agar mata langsung mengenali pola materi saat review.`,
        `Setiap akhir pekan, rangkum 1 minggu materi ke dalam 1 kanvas visual ukuran A4.`,
      ],
    },
    auditori: {
      besok: [
        `Baca ringkasan ${subject} dengan suara lantang, lalu tutup buku dan jelaskan ulang konsepnya selama 3 menit seolah mengajari teman (Teknik Feynman).`,
        `Rekam 3 voice note singkat (masing-masing 2 menit) berisi poin paling rawan lupa di ${subject}, lalu putar ulang saat bersiap tidur & pagi hari.`,
        `Ajak 1 teman call/voice note 15 menit untuk saling melempar pertanyaan cepat seputar ${subject}.`,
      ],
      seminggu: [
        `Hari 1–2: Dengarkan ulang rekaman kuliah atau podcast/video penjelasan ${subject} sambil mencatat kata kunci utamanya.`,
        `Hari 3–5: Buat jembatan keledai berirama untuk hafalan ${subject} dan rekam ringkasan lisan di akhir setiap sesi belajar.`,
        `Hari 6–7: Adakan sesi diskusi tanya-jawab lisan bareng teman untuk menguji seberapa lancar kamu menjelaskan konsep tanpa teks.`,
      ],
      rutin: [
        `Setelah jam pelajaran/kuliah ${subject}, rekam ringkasan suara 2 menit tentang "3 hal terpenting hari ini".`,
        `Belajar di tempat tenang atau gunakan musik instrumental tanpa lirik agar fokus pendengaranmu tidak terpecah.`,
        `Biasakan membaca soal cerita ${subject} pelan-pelan dengan bersuara saat latihan agar otak cepat menangkap polanya.`,
      ],
    },
    kinestetik: {
      besok: [
        `Langsung kerjakan 5–8 soal latihan ${subject} dari tahun sebelumnya dulu — jangan habiskan waktu membaca teori dari halaman 1.`,
        `Gunakan timer Pomodoro 25 menit fokus latihan soal + 5 menit berdiri/stretching agar energimu tetap tajam tanpa gelisah.`,
        `Tulis ulang langkah penyelesaian soal yang sempat salah di kertas coretan sambil berdiri atau berjalan pelan.`,
      ],
      seminggu: [
        `Hari 1–2: Kumpulkan bank soal / studi kasus ${subject}, lalu kerjakan 3 contoh soal pertama sambil membuka panduan.`,
        `Hari 3–5: Buat 15–20 flashcard fisik (pertanyaan di depan, jawaban di belakang) dan latih active recall setiap sore.`,
        `Hari 6–7: Lakukan 2x simulasi ujian ${subject} pakai timer sungguhan, lalu bedah dan kerjakan ulang semua soal yang keliru.`,
      ],
      rutin: [
        `Setiap mempelajari teori baru di ${subject}, langsung praktikkan ke minimal 2 contoh soal atau simulasi nyata.`,
        `Bagi waktu belajar menjadi blok pendek 25 menit dengan jeda gerak 5 menit supaya otak tidak cepat jenuh.`,
        `Gunakan kertas coretan aktif atau papan tulis kecil untuk menguraikan konsep langkah demi langkah dengan tangan sendiri.`,
      ],
    },
  };

  const steps = styleStrategies[styleId]?.[timeframe] || styleStrategies.visual.rutin;
  const tfLabel = TIMEFRAMES.find((t) => t.id === timeframe)?.label || 'Belajar Rutin';

  return {
    header: `Rencana Belajar Personal untuk ${userName} — ${subject} (${tfLabel})`,
    steps,
  };
}

export default function AiStudyCoach({ styleId, styleName, userName, onTrackEvent }) {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [customSubject, setCustomSubject] = useState('');
  const [timeframe, setTimeframe] = useState('seminggu');
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState(null);
  const [visibleSteps, setVisibleSteps] = useState(0);

  const activeSubject = customSubject.trim() || subject;

  useEffect(() => {
    if (!plan || visibleSteps >= plan.steps.length) return undefined;
    const timer = setTimeout(() => {
      setVisibleSteps((prev) => prev + 1);
    }, 320);
    return () => clearTimeout(timer);
  }, [plan, visibleSteps]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setPlan(null);
    setVisibleSteps(0);

    onTrackEvent?.('GenerateAIStudyPlan', {
      style: styleName,
      subject: activeSubject,
      timeframe,
    });

    setTimeout(() => {
      const generated = generateStudyPlan(styleId, activeSubject, timeframe, userName);
      setPlan(generated);
      setIsGenerating(false);
      setVisibleSteps(1);
    }, 600);
  };

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <Wand2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
              AI Study Coach — Generator Rencana Belajar
            </h3>
            <p className="text-xs text-slate-500">
              Sesuaikan strategi tipe <strong>{styleName}</strong> dengan mata pelajaran tersulitmu
            </p>
          </div>
        </div>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
          AI Personalizer
        </span>
      </div>

      {/* Subject chips */}
      <div className="mt-4">
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
          <span>Pilih Mata Pelajaran / Kuliah:</span>
        </label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SUBJECTS.map((subj) => {
            const selected = !customSubject.trim() && subject === subj;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => {
                  setSubject(subj);
                  setCustomSubject('');
                }}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  selected
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                {subj}
              </button>
            );
          })}
        </div>
        <input
          type="text"
          value={customSubject}
          onChange={(e) => setCustomSubject(e.target.value)}
          placeholder="Atau ketik mata pelajaran/kuliah lain (misal: Fisika, Statistika)..."
          className="mt-2.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:text-sm"
        />
      </div>

      {/* Timeframe selector */}
      <div className="mt-4">
        <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <Clock className="h-3.5 w-3.5 text-indigo-600" />
          <span>Target Waktu:</span>
        </label>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.id}
              type="button"
              onClick={() => setTimeframe(tf.id)}
              className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-all ${
                timeframe === tf.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        disabled={isGenerating}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-sm transition-all hover:bg-slate-800 disabled:opacity-60 sm:text-sm"
      >
        <Sparkles className={`h-4 w-4 text-amber-400 ${isGenerating ? 'animate-spin' : ''}`} />
        <span>
          {isGenerating
            ? 'Meracik Rencana Belajar Personal...'
            : `Buat Rencana Belajar ${activeSubject} (${styleName})`}
        </span>
      </button>

      {/* Streamed AI Plan Output */}
      {plan && (
        <div className="animate-fade-in-up mt-4 rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-extrabold text-indigo-700 sm:text-sm">{plan.header}</p>
          <ul className="mt-3 space-y-2.5">
            {plan.steps.slice(0, visibleSteps).map((step, i) => (
              <li
                key={i}
                className="animate-fade-in-up flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
