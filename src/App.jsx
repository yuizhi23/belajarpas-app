import { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import QuizFlow from './components/QuizFlow';
import TrackingDrawer from './components/TrackingDrawer';
import { createPixelEvent, parseUtmFromUrl } from './utils/tracking';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'quiz'
  const [activeUtm, setActiveUtm] = useState(() => parseUtmFromUrl());
  const [events, setEvents] = useState([]);
  const [trackingOpen, setTrackingOpen] = useState(false);

  const trackEvent = useCallback(
    (eventName, payload = {}, utmOverride = null) => {
      const utmToUse = utmOverride || activeUtm;
      const ev = createPixelEvent(eventName, payload, utmToUse);
      setEvents((prev) => [ev, ...prev]);
    },
    [activeUtm]
  );

  // Fire initial PageView & ViewContent on first load
  useEffect(() => {
    const initialUtm = parseUtmFromUrl();
    setActiveUtm(initialUtm);
    const pv = createPixelEvent(
      'PageView',
      { page: 'BelajarPas Landing Page', path: window.location.pathname },
      initialUtm
    );
    const vc = createPixelEvent(
      'ViewContent',
      { content_name: 'BelajarPas — Kuis Gaya Belajar', content_category: 'EdTech Quiz' },
      initialUtm
    );
    setEvents([vc, pv]);
  }, []);

  const handleStartQuiz = (sourceTrigger = 'cta_button') => {
    trackEvent('StartQuiz', { trigger: sourceTrigger });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyUtmPreset = (preset) => {
    const searchParams = new URLSearchParams(preset.params).toString();
    const newUrl = `${window.location.pathname}?${searchParams}`;
    window.history.replaceState({}, '', newUrl);
    setActiveUtm(preset.params);
    trackEvent(
      'PageView',
      { page: 'BelajarPas Landing Page (UTM Simulation)', preset: preset.label },
      preset.params
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        view={view}
        onGoHome={handleGoHome}
        onStartQuiz={handleStartQuiz}
        eventCount={events.length}
        onOpenTracking={() => setTrackingOpen(true)}
      />

      <main>
        {view === 'landing' ? (
          <LandingPage
            onStartQuiz={handleStartQuiz}
            onApplyUtmPreset={handleApplyUtmPreset}
            activeUtm={activeUtm}
          />
        ) : (
          <QuizFlow onTrackEvent={trackEvent} onGoHome={handleGoHome} />
        )}
      </main>

      <TrackingDrawer
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        events={events}
        activeUtm={activeUtm}
        onApplyUtmPreset={handleApplyUtmPreset}
      />
    </div>
  );
}
