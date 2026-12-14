import { useState } from 'react';
import {
  ArrowRight,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  Hand,
  Headphones,
  Link2,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
  BookOpen,
} from 'lucide-react';
import { LANDING_FAQS, LEARNING_STYLES } from '../data/quizData';
import { UTM_PRESETS } from '../utils/tracking';

const PREVIEW_TABS = [
  { key: 'visual', icon: Eye, label: 'Visual', mockScore: 63 },
  { key: 'auditori', icon: Headphones, label: 'Auditori', mockScore: 75 },
  { key: 'kinestetik', icon: Hand, label: 'Kinestetik', mockScore: 68 },
];

const PAIN_POINTS = [
  {
    id: 'blank',
    title: 'Sudah baca berkali-kali, tapi pas ujian tetap blank',
    desc: 'Berjam-jam menatap buku atau slide PDF, tapi inti materinya terasa lewat begitu saja saat soal dibagikan.',
  },
  {
    id: 'bored',
    title: 'Ikut cara belajar teman juara kelas, malah cepat ngantuk',
    desc: 'Metode yang berhasil untuk orang lain belum tentu cocok dengan jalur penyerapan alami otakmu.',
  },
  {
    id: 'notes',
    title: 'Waktu habis cuma untuk menyalin catatan rapi',
    desc: 'Energi terlanjur habis buat menulis ulang, padahal belum sempat benar-benar paham dan latihan soal.',
  },
];

export default function LandingPage({ onStartQuiz, onApplyUtmPreset, activeUtm }) {
  const [previewStyle, setPreviewStyle] = useState('visual');
  const [checkedPains, setCheckedPains] = useState(['blank']);
  const [openFaq, setOpenFaq] = useState(0);

  const activePreview = LEARNING_STYLES[previewStyle];
  const activeTabMeta = PREVIEW_TABS.find((t) => t.key === previewStyle);

  const togglePain = (id) => {
    setCheckedPains((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const benefits = [
    {
      icon: Brain,
      title: 'Peta Skor Visual, Auditori & Kinestetik',
      desc: 'Lihat komposisi persentase dan grafik radar gaya belajarmu dari 8 skenario belajar nyata.',
    },
    {
      icon: Target,
      title: '5 Tips Praktis + Checklist Malam Ini',
      desc: 'Bukan teori panjang — langsung strategi konkret yang bisa kamu centang & terapkan untuk UTS/UAS/SNBT.',
    },
    {
      icon: Clock,
      title: 'Hemat Waktu Belajar Lebih Efektif',
      desc: 'Berhenti coba-coba metode yang salah. Fokuskan energimu pada cara yang paling cepat menempel di otak.',
    },
    {
      icon: Zap,
      title: 'Gratis, 2 Menit, Tanpa Login',
      desc: 'Langsung jalan di HP atau laptop. Tidak perlu buat akun, password, atau unduh aplikasi tambahan.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Jawab 8 Pertanyaan Singkat',
      desc: 'Pilih kebiasaan belajar yang paling menggambarkan dirimu saat memahami bab baru, mencatat, hingga menghadapi ujian.',
    },
    {
      num: '02',
      title: 'Masukkan Nama & Email',
      desc: 'Isi data singkat agar kartu hasil gaya belajarmu dan rekomendasi tips tampil secara personal.',
    },
    {
      num: '03',
      title: 'Dapatkan Kartu Hasil & Rencana Belajar',
      desc: 'Lihat profil gaya belajar dominanmu lengkap dengan radar skor, 5 tips praktis, strategi H-1 ujian, dan tools.',
    },
  ];

  return (
    <div className="pb-24 md:pb-0">
      {/* Active UTM Banner if present */}
      {activeUtm?.utm_source && (
        <div className="border-b border-emerald-200 bg-emerald-50/95 px-4 py-2 text-center text-xs font-medium text-emerald-900">
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <Link2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Simulasi UTM aktif:</span>
            <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800 shadow-2xs">
              source={activeUtm.utm_source}
            </code>
            {activeUtm.utm_medium && (
              <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800 shadow-2xs">
                medium={activeUtm.utm_medium}
              </code>
            )}
            {activeUtm.utm_campaign && (
              <code className="rounded bg-white px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800 shadow-2xs">
                campaign={activeUtm.utm_campaign}
              </code>
            )}
          </span>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/90 via-white to-slate-50 pt-10 pb-16 sm:pt-18 sm:pb-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-200/35 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="pointer-events-none absolute right-1/3 bottom-0 h-60 w-60 rounded-full bg-emerald-200/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-2xs backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Gratis • 2 Menit • Khusus Siswa SMA & Mahasiswa</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Capek Belajar Berjam-jam Tapi Materi Tetap{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                Susah Masuk?
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Bisa jadi bukan karena kamu kurang pintar — kamu cuma belum tahu{' '}
              <strong className="font-semibold text-slate-900">gaya belajar alami</strong> otakmu.
              Ikuti kuis 8 pertanyaan di{' '}
              <strong className="font-semibold text-slate-900">BelajarPas</strong> untuk menemukan
              apakah kamu tipe <strong>Visual</strong>, <strong>Auditori</strong>, atau{' '}
              <strong>Kinestetik</strong>, lengkap dengan tips belajar praktis.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onStartQuiz('hero_primary_cta')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200/80 active:scale-[0.98] sm:w-auto"
              >
                <span>Ikuti Kuis Gaya Belajar Gratis</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#masalah"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
              >
                Cek Masalah Belajarmu
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />8 Pertanyaan Interaktif
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Tanpa Login / Akun
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Kartu Hasil + 5 Tips Langsung Muncul
              </span>
            </div>
          </div>

          {/* Right Interactive Preview Widget */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xl shadow-indigo-100/70 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    Pratinjau Interaktif
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900">
                    Klik untuk intip 3 tipe gaya belajar
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                  V-A-K
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
                {PREVIEW_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = previewStyle === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setPreviewStyle(tab.key)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Preview Card */}
              <div
                key={activePreview.id}
                className={`animate-fade-in-up mt-4 rounded-2xl bg-gradient-to-br ${activePreview.color.gradient} p-5 text-white shadow-md`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                    {activePreview.shortLabel}
                  </span>
                  <span className="text-xs font-bold text-white/90">
                    Contoh: {activeTabMeta.mockScore}%
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold">Tipe {activePreview.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                  {activePreview.tagline}
                </p>

                <div className="mt-4 rounded-xl bg-black/15 p-3 backdrop-blur-xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                    Contoh Tips Andalan
                  </p>
                  <p className="mt-1 text-xs font-medium text-white">
                    “{activePreview.sampleHack}”
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartQuiz('preview_widget_cta')}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-[0.99]"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Cek Tipe Dominanmu Sekarang</span>
              </button>
            </div>
          </div>
        </div>

        {/* Highlight Strip */}
        <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:mt-16 sm:px-6">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-xs backdrop-blur-xs sm:grid-cols-4 sm:p-5">
            {[
              { value: '8 Soal', label: 'Skenario belajar nyata' },
              { value: '3 Profil', label: 'Visual, Auditori, Kinestetik' },
              { value: '15+ Tips', label: 'Strategi harian & ujian' },
              { value: '< 2 Menit', label: 'Cepat & responsif di HP' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg font-extrabold text-indigo-600 sm:text-xl">{stat.value}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MASALAH SECTION */}
      <section id="masalah" className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
              Cek Dulu — Pernah Mengalami Ini?
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Centang Masalah Belajar yang Paling Sering Kamu Rasakan
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Kebanyakan pelajar dipaksa memakai satu cara belajar yang sama, padahal setiap otak punya jalur penyerapan berbeda.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PAIN_POINTS.map((item) => {
              const isChecked = checkedPains.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => togglePain(item.id)}
                  className={`flex flex-col rounded-2xl border-2 p-6 text-left transition-all active:scale-[0.99] ${
                    isChecked
                      ? 'border-rose-500 bg-rose-50/50 shadow-md shadow-rose-100/60'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 transition-colors ${
                        isChecked
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isChecked ? 'text-rose-600' : 'text-slate-400'
                      }`}
                    >
                      {isChecked ? 'Relate banget' : 'Klik jika relate'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </button>
              );
            })}
          </div>

          {checkedPains.length > 0 && (
            <div className="animate-fade-in-up mx-auto mt-8 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-5 py-4 sm:flex-row">
              <p className="text-center text-sm font-semibold text-indigo-950 sm:text-left">
                Kamu mengalami <strong className="text-indigo-700">{checkedPains.length} dari 3</strong>{' '}
                tanda di atas. Yuk kenali gaya belajar aslimu dalam 2 menit!
              </p>
              <button
                type="button"
                onClick={() => onStartQuiz('pain_checklist_cta')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-indigo-700 sm:text-sm"
              >
                <span>Cari Solusinya</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* MANFAAT SECTION */}
      <section id="manfaat" className="border-t border-slate-200/70 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Manfaat BelajarPas
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Apa yang Kamu Dapatkan dalam 2 Menit?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CARA KERJA SECTION */}
      <section id="cara-kerja" className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Cara Kerja
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              3 Langkah Simpel Menuju Cara Belajar yang Pas
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-indigo-200 hover:bg-white hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-extrabold text-white shadow-sm shadow-indigo-200">
                  {step.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FAQ SECTION */}
      <section className="border-t border-slate-200/70 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Pertanyaan Umum
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
              Masih Ragu? Ini Jawabannya
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {LANDING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
            <BookOpen className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-4xl">
            Siap Temukan Gaya Belajar Terbaikmu?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
            Hanya 8 pertanyaan singkat. Dapatkan kartu profil Visual, Auditori, atau Kinestetik beserta 5 tips belajar praktis yang bisa langsung kamu terapkan malam ini.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onStartQuiz('bottom_banner_cta')}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-8 py-4 text-base font-extrabold text-slate-950 shadow-lg transition-all hover:bg-amber-300 active:scale-[0.98]"
            >
              <span>Mulai Kuis 8 Pertanyaan Sekarang</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-indigo-200/90">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Gratis 100% • Data demo hanya diproses di browser-mu
          </p>
        </div>
      </section>

      {/* FOOTER + UTM SIMULATOR */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold text-slate-900">
                Belajar<span className="text-indigo-600">Pas</span> — Kuis Gaya Belajar
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Aplikasi & Landing Page Demo untuk Tes Praktek AI Product & Web Developer (Produk Fiktif).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Uji Simulasi UTM:</span>
              {UTM_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onApplyUtmPreset(preset)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => onStartQuiz('mobile_sticky_cta')}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-200 active:scale-[0.99]"
        >
          <span>Mulai Kuis Gaya Belajar (Gratis)</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
