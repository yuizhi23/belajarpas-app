import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Hand,
  Headphones,
  Lightbulb,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import { LEARNING_STYLES, QUIZ_QUESTIONS } from '../data/quizData';
import AiStudyCoach from './AiStudyCoach';
import { downloadResultCardPng } from '../utils/exportCard';

const STYLE_ICONS = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Hand,
};

function VakRadarChart({ counts, dominantHex }) {
  const cx = 110;
  const cy = 112;
  const maxR = 72;
  const maxVal = 8;

  // Triangle vertices: Top = Visual, Bottom-Right = Auditori, Bottom-Left = Kinestetik
  const angles = {
    visual: -Math.PI / 2,
    auditori: Math.PI / 6,
    kinestetik: (5 * Math.PI) / 6,
  };

  const getPoint = (angle, ratio) => {
    const r = Math.max(ratio, 0.14) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const gridLevels = [0.33, 0.66, 1];
  const dataPoints = [
    getPoint(angles.visual, counts.visual / maxVal),
    getPoint(angles.auditori, counts.auditori / maxVal),
    getPoint(angles.kinestetik, counts.kinestetik / maxVal),
  ];

  const polygonStr = dataPoints.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col items-center justify-center">
      <svg viewBox="0 0 220 210" className="h-48 w-52 overflow-visible">
        {/* Background concentric triangles */}
        {gridLevels.map((lvl) => {
          const pts = [
            getPoint(angles.visual, lvl),
            getPoint(angles.auditori, lvl),
            getPoint(angles.kinestetik, lvl),
          ]
            .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
            .join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.2"
            />
          );
        })}

        {/* Axis lines */}
        {Object.values(angles).map((angle, idx) => {
          const [x, y] = getPoint(angle, 1);
          return (
            <line
              key={idx}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonStr}
          fill={dominantHex}
          fillOpacity="0.22"
          stroke={dominantHex}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Data vertices */}
        {dataPoints.map(([x, y], idx) => (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r="4.5"
            fill="#ffffff"
            stroke={dominantHex}
            strokeWidth="2.5"
          />
        ))}

        {/* Labels */}
        <text x={cx} y={24} textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          Visual ({Math.round((counts.visual / maxVal) * 100)}%)
        </text>
        <text x={188} y={168} textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          Auditori ({Math.round((counts.auditori / maxVal) * 100)}%)
        </text>
        <text x={32} y={168} textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          Kinestetik ({Math.round((counts.kinestetik / maxVal) * 100)}%)
        </text>
      </svg>
    </div>
  );
}

export default function QuizFlow({ onTrackEvent, onGoHome }) {
  const [stage, setStage] = useState('questions'); // 'questions' | 'lead' | 'analyzing' | 'result'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // Lead form state (dummy)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('Mahasiswa');
  const [formError, setFormError] = useState('');

  // Result interactive state
  const [resultTab, setResultTab] = useState('tips'); // 'tips' | 'routine' | 'tools'
  const [checkedTips, setCheckedTips] = useState([0]);
  const [copied, setCopied] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  // Keyboard shortcuts (1, 2, 3 or A, B, C) during questions
  useEffect(() => {
    if (stage !== 'questions') return undefined;
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      const map = { '1': 0, a: 0, '2': 1, b: 1, '3': 2, c: 2 };
      if (map[key] !== undefined && currentQuestion?.options[map[key]]) {
        handleSelectOption(currentQuestion.options[map[key]].style);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleSelectOption = (style) => {
    const updated = { ...answers, [currentQuestion.id]: style };
    setAnswers(updated);

    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 200);
    } else {
      onTrackEvent('QuizCompleted', {
        total_questions: QUIZ_QUESTIONS.length,
        next_step: 'lead_capture_form',
      });
      setTimeout(() => {
        setStage('lead');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 240);
    }
  };

  const handleBack = () => {
    if (stage === 'lead') {
      setStage('questions');
      setCurrentIndex(QUIZ_QUESTIONS.length - 1);
      return;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      onGoHome();
    }
  };

  const computeResult = () => {
    const counts = { visual: 0, auditori: 0, kinestetik: 0 };
    Object.values(answers).forEach((style) => {
      if (counts[style] !== undefined) counts[style] += 1;
    });

    const total = QUIZ_QUESTIONS.length;
    const ranked = Object.entries(counts)
      .map(([key, count]) => ({
        key,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);

    const dominantKey = ranked[0].key;
    const isBalanced = ranked[0].count === ranked[1].count;

    return {
      counts,
      dominant: LEARNING_STYLES[dominantKey],
      secondary: LEARNING_STYLES[ranked[1].key],
      isBalanced,
      ranked,
    };
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Silakan masukkan nama panggilan atau nama lengkapmu.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Format email belum valid. Contoh: nama@email.com');
      return;
    }

    setFormError('');
    const result = computeResult();

    // Fire simulated Meta Pixel Lead & CompleteRegistration events
    onTrackEvent('Lead', {
      content_name: 'BelajarPas Quiz Result Unlock',
      education_level: level,
      dominant_style: result.dominant.name,
    });

    setStage('analyzing');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      onTrackEvent('CompleteRegistration', {
        status: 'completed',
        dominant_style: result.dominant.name,
      });
      setStage('result');
    }, 950);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setStage('questions');
    setResultTab('tips');
    setCheckedTips([0]);
    setCopied(false);
    onTrackEvent('StartQuiz', { trigger: 'retake_quiz' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTipCheck = (idx) => {
    setCheckedTips((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleCopySummary = (result) => {
    const summaryText = `Hasil Kuis Gaya Belajar BelajarPas (${name} - ${level}):\n• Gaya Belajar Dominan: ${result.dominant.name} (${result.dominant.shortLabel})\n• Komposisi Skor: ${result.ranked
      .map((r) => `${LEARNING_STYLES[r.key].name} ${r.percent}%`)
      .join(' | ')}\n• Tips Utama: ${result.dominant.tips[0].title}`;

    navigator.clipboard?.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // STAGE 1: 8 QUESTIONS
  if (stage === 'questions') {
    const selectedStyle = answers[currentQuestion.id];

    return (
      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500 sm:text-sm">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{currentIndex === 0 ? 'Kembali' : 'Sebelumnya'}</span>
          </button>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {currentQuestion.encouragement}
          </span>
        </div>

        {/* Step dots + Progress bar */}
        <div className="flex items-center gap-1.5">
          {QUIZ_QUESTIONS.map((q, idx) => (
            <div
              key={q.id}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                idx < currentIndex
                  ? 'bg-indigo-600'
                  : idx === currentIndex
                    ? 'bg-indigo-400'
                    : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-slate-400">
          <span>
            Pertanyaan <strong className="text-slate-700">{currentIndex + 1}</strong> dari{' '}
            {QUIZ_QUESTIONS.length}
          </span>
          <span>{progressPercent}% selesai</span>
        </div>

        <div
          key={currentQuestion.id}
          className="animate-fade-in-up mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/50 sm:p-8"
        >
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {currentQuestion.category}
          </span>

          <h2 className="mt-4 text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedStyle === opt.style;
              const letter = ['A', 'B', 'C'][idx];
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.style)}
                  className={`group flex w-full items-start gap-3.5 rounded-2xl border-2 p-4 text-left transition-all active:scale-[0.99] ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/80 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/80'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                      isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-700'
                    }`}
                  >
                    {isSelected ? <Check className="h-4 w-4" /> : letter}
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px]">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 hidden text-center text-[11px] font-medium text-slate-400 sm:block">
            Tips cepat: Tekan tombol <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px]">A</kbd>,{' '}
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px]">B</kbd>, atau{' '}
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px]">C</kbd> di keyboard untuk menjawab.
          </p>
        </div>
      </section>
    );
  }

  // STAGE 2: DUMMY LEAD CAPTURE FORM
  if (stage === 'lead') {
    return (
      <section className="mx-auto max-w-lg px-4 py-10 sm:px-6 sm:py-14">
        <button
          type="button"
          onClick={handleBack}
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ubah jawaban terakhir</span>
        </button>

        <div className="animate-fade-in-up rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
          <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <Sparkles className="h-6 w-6" />
          </div>

          <div className="mt-4 text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              8/8 Pertanyaan Selesai!
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
              Kartu Gaya Belajarmu Sudah Siap
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Masukkan nama dan email singkat untuk membuka peta skor Visual–Auditori–Kinestetik dan 5 tips belajar personalmu.
            </p>
          </div>

          <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700 sm:text-sm">
                Nama Lengkap / Panggilan <span className="text-rose-500">*</span>
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Dinda Pratama"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-10 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="lead-email" className="block text-xs font-bold text-slate-700 sm:text-sm">
                Alamat Email <span className="text-rose-500">*</span>
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contoh: dinda@email.com"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-10 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                Status Saat Ini
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {['Siswa SMA/SMK', 'Mahasiswa'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLevel(item)}
                    className={`rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      level === item
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {formError && (
              <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-[0.99] sm:text-base"
            >
              <span>Buka Hasil Gaya Belajarku</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>
                <strong>Mode Demo:</strong> Nama dan email bersifat dummy (hanya diproses di browser-mu tanpa database), sekaligus memicu simulasi event Meta Pixel <code>Lead</code>.
              </span>
            </p>
          </form>
        </div>
      </section>
    );
  }

  // STAGE 2.5: ANALYZING MICRO-ANIMATION
  if (stage === 'analyzing') {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
        <h2 className="mt-6 text-xl font-extrabold text-slate-900">
          Menyusun Peta Gaya Belajarmu...
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Memetakan skor Visual, Auditori, dan Kinestetik khusus untuk{' '}
          <strong className="text-slate-800">{name}</strong>.
        </p>
      </section>
    );
  }

  // STAGE 3: PERSONALIZED RESULT PAGE
  const result = computeResult();
  const { counts, dominant, secondary, isBalanced, ranked } = result;
  const DominantIcon = STYLE_ICONS[dominant.id];

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="animate-fade-in-up relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        {/* Subtle celebratory confetti dots */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden">
          {[
            { left: '12%', bg: 'bg-amber-300', delay: '0s' },
            { left: '28%', bg: 'bg-white', delay: '0.15s' },
            { left: '48%', bg: 'bg-emerald-300', delay: '0.05s' },
            { left: '68%', bg: 'bg-amber-200', delay: '0.2s' },
            { left: '84%', bg: 'bg-pink-300', delay: '0.1s' },
          ].map((dot, i) => (
            <span
              key={i}
              style={{ left: dot.left, animationDelay: dot.delay }}
              className={`confetti-dot absolute top-2 h-2.5 w-2.5 rounded-full ${dot.bg}`}
            />
          ))}
        </div>

        {/* Shareable Profile Card Banner */}
        <div
          className={`relative bg-gradient-to-br ${dominant.color.gradient} px-6 py-8 text-white sm:px-10 sm:py-10`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Kartu Gaya Belajar • {level}
            </span>
            <span className="rounded-full bg-black/15 px-3 py-1 text-xs font-medium text-white/90">
              {email}
            </span>
          </div>

          <p className="mt-5 text-sm font-medium text-white/90">
            Halo, <strong className="font-bold text-white">{name}</strong>! Gaya belajar dominanmu adalah:
          </p>

          <div className="mt-2.5 flex items-center gap-4">
            <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-inner backdrop-blur-xs">
              <DominantIcon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {dominant.name}
              </h1>
              <p className="mt-0.5 text-sm font-bold text-white/90">
                {dominant.shortLabel} • {dominant.badge}
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/95 sm:text-base">
            {dominant.tagline}
          </p>

          {isBalanced && (
            <div className="mt-4 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-xs">
              Catatan Kombinasi: Skormu seimbang antara <strong>{dominant.name}</strong> dan{' '}
              <strong>{secondary.name}</strong> — kamu termasuk pembelajar adaptif yang bisa menggabungkan kedua strategi!
            </div>
          )}
        </div>

        <div className="space-y-8 p-6 sm:p-10">
          {/* Radar Chart + Percentage Breakdown Grid */}
          <div className="grid items-center gap-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <VakRadarChart counts={counts} dominantHex={dominant.color.hex} />
            </div>
            <div className="space-y-4 sm:col-span-7">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Rincian Skor Gaya Belajarmu
              </h2>
              {ranked.map((item) => {
                const styleObj = LEARNING_STYLES[item.key];
                return (
                  <div key={item.key}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-800">{styleObj.name}</span>
                      <span className="font-bold text-slate-700">
                        {item.percent}%{' '}
                        <span className="text-xs font-normal text-slate-400">
                          ({item.count}/8)
                        </span>
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200/80">
                      <div
                        className={`h-full rounded-full ${styleObj.color.bar} transition-all duration-700`}
                        style={{ width: `${Math.max(item.percent, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description + Characteristics */}
          <div className={`rounded-2xl border ${dominant.color.border} ${dominant.color.bg} p-5`}>
            <h2 className="text-base font-extrabold text-slate-900">
              Cara Kerja Otak Tipe {dominant.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{dominant.description}</p>
            <ul className="mt-4 space-y-2">
              {dominant.characteristics.map((char) => (
                <li key={char} className="flex items-start gap-2 text-sm text-slate-800">
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${dominant.color.primary}`} />
                  <span>{char}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Tabs: Tips Checklist | Routine | Tools */}
          <div>
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
              {[
                { id: 'tips', icon: Lightbulb, label: '5 Tips Praktis' },
                { id: 'routine', icon: Calendar, label: 'Strategi Harian & Ujian' },
                { id: 'tools', icon: Wrench, label: 'Rekomendasi Tools' },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = resultTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setResultTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {resultTab === 'tips' && (
              <div className="animate-fade-in-up mt-4">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Centang tips yang ingin kamu coba malam ini:</span>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700">
                    {checkedTips.length}/{dominant.tips.length} dipilih
                  </span>
                </div>
                <div className="space-y-3">
                  {dominant.tips.map((tip, idx) => {
                    const isChecked = checkedTips.includes(idx);
                    return (
                      <button
                        key={tip.title}
                        type="button"
                        onClick={() => toggleTipCheck(idx)}
                        className={`flex w-full gap-3.5 rounded-2xl border-2 p-4 text-left transition-all ${
                          isChecked
                            ? 'border-indigo-500 bg-indigo-50/40'
                            : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                            isChecked
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-slate-300 bg-white text-slate-400'
                          }`}
                        >
                          {isChecked ? <Check className="h-3.5 w-3.5" /> : <span className="text-[11px] font-bold">{idx + 1}</span>}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                            {tip.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {tip.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {resultTab === 'routine' && (
              <div className="animate-fade-in-up mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <span className="inline-block rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800">
                    Rutinitas Harian
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {dominant.routine.daily}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <span className="inline-block rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                    Persiapan H-2 Ujian / SNBT
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {dominant.routine.examPrep}
                  </p>
                </div>
              </div>
            )}

            {resultTab === 'tools' && (
              <div className="animate-fade-in-up mt-4">
                <p className="text-xs text-slate-500">
                  Aplikasi dan alat bantu yang paling cocok untuk memaksimalkan gaya belajar{' '}
                  <strong>{dominant.name}</strong>:
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {dominant.tools.map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* AI Study Coach Personalizer */}
          <AiStudyCoach
            styleId={dominant.id}
            styleName={dominant.name}
            userName={name}
            onTrackEvent={onTrackEvent}
          />

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                downloadResultCardPng({
                  name,
                  level,
                  dominant,
                  ranked,
                  learningStyles: LEARNING_STYLES,
                });
                onTrackEvent('DownloadResultCard', { dominant_style: dominant.name });
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition-colors hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" />
              <span>Unduh Kartu Hasil (PNG)</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopySummary(result)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3.5 text-sm font-bold text-indigo-700 transition-colors hover:bg-indigo-100"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Disalin!' : 'Salin Teks'}</span>
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
