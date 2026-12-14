export const UTM_PRESETS = [
  {
    label: 'Instagram Ads',
    params: {
      utm_source: 'instagram',
      utm_medium: 'paid_social',
      utm_campaign: 'belajarpas_kuis_sma_2026',
      utm_content: 'reels_hook_susah_fokus',
    },
  },
  {
    label: 'Facebook Ads',
    params: {
      utm_source: 'facebook',
      utm_medium: 'paid_social',
      utm_campaign: 'belajarpas_kuis_mahasiswa_2026',
      utm_content: 'carousel_3_gaya_belajar',
    },
  },
  {
    label: 'WhatsApp Broadcast',
    params: {
      utm_source: 'whatsapp',
      utm_medium: 'referral',
      utm_campaign: 'belajarpas_share_grup_belajar',
      utm_content: 'pesan_undangan_kuis',
    },
  },
];

export function parseUtmFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const utm = {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
  };
  return utm;
}

export function createPixelEvent(eventName, payload = {}, utm = {}) {
  const event = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    eventName,
    timestamp: new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    payload: {
      ...payload,
      ...(utm.utm_source ? { utm_source: utm.utm_source } : {}),
      ...(utm.utm_medium ? { utm_medium: utm.utm_medium } : {}),
      ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
    },
  };

  // Simulated Meta Pixel call (logged to console for verification)
  if (typeof window !== 'undefined') {
    // eslint-disable-next-line no-console
    console.info(`[Meta Pixel Simulation] fbq('track', '${eventName}', ...)`, event.payload);
  }

  return event;
}
