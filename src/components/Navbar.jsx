import { Sparkles, Activity, ArrowRight } from 'lucide-react';

export default function Navbar({ view, onGoHome, onStartQuiz, eventCount, onOpenTracking }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-slate-900 leading-none">
              Belajar<span className="text-indigo-600">Pas</span>
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
              Kuis Gaya Belajar
            </span>
          </div>
        </button>

        {view === 'landing' && (
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#masalah" className="transition-colors hover:text-indigo-600">
              Masalah
            </a>
            <a href="#manfaat" className="transition-colors hover:text-indigo-600">
              Manfaat
            </a>
            <a href="#cara-kerja" className="transition-colors hover:text-indigo-600">
              Cara Kerja
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTracking}
            title="Lihat simulasi event Meta Pixel & UTM"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Activity className="h-3.5 w-3.5 text-emerald-600" />
            <span className="hidden sm:inline">Tracking</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
              {eventCount}
            </span>
          </button>

          {view === 'landing' ? (
            <button
              type="button"
              onClick={() => onStartQuiz('navbar_cta')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-[0.98]"
            >
              <span>Mulai Kuis</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
            >
              Kembali ke Beranda
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
