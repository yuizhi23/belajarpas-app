import { useState } from 'react';
import { X, Activity, Link2, Radio, CheckCircle2, Circle, Copy, Check } from 'lucide-react';
import { UTM_PRESETS } from '../utils/tracking';

const FUNNEL_STAGES = [
  { event: 'PageView', label: '1. PageView', desc: 'Landing page dimuat' },
  { event: 'ViewContent', label: '2. ViewContent', desc: 'Penawaran dilihat' },
  { event: 'StartQuiz', label: '3. StartQuiz', desc: 'Klik CTA mulai kuis' },
  { event: 'QuizCompleted', label: '4. QuizCompleted', desc: '8 soal selesai' },
  { event: 'Lead', label: '5. Lead (Utama)', desc: 'Submit Nama & Email' },
  { event: 'CompleteRegistration', label: '6. CompleteRegistration', desc: 'Hasil terbuka' },
];

export default function TrackingDrawer({ isOpen, onClose, events, activeUtm, onApplyUtmPreset }) {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  if (!isOpen) return null;

  const firedNames = new Set(events.map((e) => e.eventName));
  const completedCount = FUNNEL_STAGES.filter((s) => firedNames.has(s.event)).length;

  const handleCopySnippet = () => {
    const snippet = `// Contoh integrasi Meta Pixel Funnel BelajarPas\nfbq('track', 'PageView');\nfbq('track', 'ViewContent', { content_name: 'BelajarPas - Kuis Gaya Belajar' });\nfbq('trackCustom', 'StartQuiz', { trigger: 'hero_primary_cta' });\nfbq('track', 'Lead', { content_name: 'BelajarPas Quiz Result Unlock' });\nfbq('track', 'CompleteRegistration', { status: 'completed' });`;
    navigator.clipboard?.writeText(snippet).then(() => {
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Marketing & Tracking Inspector
              </h2>
              <p className="text-[11px] text-slate-500">
                Simulasi live Meta Pixel Funnel & UTM (Bagian 2)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Funnel Progress Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800">
                Status Funnel Konversi
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                {completedCount}/{FUNNEL_STAGES.length} tahap aktif
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {FUNNEL_STAGES.map((stage) => {
                const done = firedNames.has(stage.event);
                return (
                  <div
                    key={stage.event}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                      done
                        ? 'bg-emerald-50 font-semibold text-emerald-900'
                        : 'bg-white text-slate-400'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-300" />
                      )}
                      <span>{stage.label}</span>
                    </span>
                    <span className="text-[11px] opacity-80">{stage.desc}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* UTM Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Link2 className="h-4 w-4 text-indigo-600" />
              <span>Parameter UTM Aktif</span>
            </div>

            {activeUtm?.utm_source ? (
              <dl className="mt-3 space-y-1.5 text-xs">
                {Object.entries(activeUtm)
                  .filter(([, val]) => Boolean(val))
                  .map(([key, val]) => (
                    <div
                      key={key}
                      className="flex justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5"
                    >
                      <dt className="font-mono text-slate-500">{key}</dt>
                      <dd className="font-mono font-semibold text-indigo-700">{val}</dd>
                    </div>
                  ))}
              </dl>
            ) : (
              <p className="mt-2 text-xs text-slate-500">
                Belum ada UTM di URL. Klik salah satu preset untuk simulasi kunjungan iklan/share:
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {UTM_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onApplyUtmPreset(preset)}
                  className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  + {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Meta Pixel Event Log */}
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <Radio className="h-4 w-4 text-emerald-600" />
                <span>Log Event Real-Time ({events.length})</span>
              </span>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copiedSnippet ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                <span>{copiedSnippet ? 'Disalin!' : 'Salin fbq()'}</span>
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800">
                      {ev.eventName}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{ev.timestamp}</span>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-2.5 font-mono text-[11px] text-slate-100">
                    {JSON.stringify(ev.payload, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
