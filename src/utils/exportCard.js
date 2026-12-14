export function downloadResultCardPng({ name, level, dominant, ranked, learningStyles }) {
  const canvas = document.createElement('canvas');
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const gradients = {
    visual: ['#312e81', '#4f46e5', '#2563eb'],
    auditori: ['#7c2d12', '#d97706', '#ea580c'],
    kinestetik: ['#064e3b', '#059669', '#0d9488'],
  };
  const colors = gradients[dominant.id] || gradients.visual;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(0.55, colors[1]);
  grad.addColorStop(1, colors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative circles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.beginPath();
  ctx.arc(930, 180, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(140, 1200, 220, 0, Math.PI * 2);
  ctx.fill();

  // Brand pill
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  roundRect(ctx, 80, 80, 380, 56, 28);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('BelajarPas • Kuis Gaya Belajar', 108, 117);

  // Greeting
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '600 32px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(`Kartu Personal • ${name} (${level})`, 80, 220);

  // Dominant style title
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 84px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(`Tipe ${dominant.name}`, 80, 325);

  ctx.fillStyle = '#fde68a';
  ctx.font = '700 34px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(dominant.shortLabel, 80, 382);

  // Tagline wrapped
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '500 30px "Plus Jakarta Sans", -apple-system, sans-serif';
  wrapText(ctx, dominant.tagline, 80, 448, 920, 44);

  // White inner card
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, 72, 565, 936, 650, 40);
  ctx.fill();

  // Score section header
  ctx.fillStyle = '#64748b';
  ctx.font = '800 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('KOMPOSISI SKOR GAYA BELAJAR', 124, 635);

  // Bars
  const barColors = { visual: '#4f46e5', auditori: '#f59e0b', kinestetik: '#10b981' };
  ranked.forEach((item, idx) => {
    const y = 690 + idx * 92;
    const styleObj = learningStyles[item.key];
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 28px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText(styleObj.name, 124, y);

    ctx.fillStyle = '#334155';
    ctx.font = '800 28px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText(`${item.percent}%`, 880, y);

    // Track
    ctx.fillStyle = '#e2e8f0';
    roundRect(ctx, 124, y + 18, 830, 26, 13);
    ctx.fill();

    // Fill
    ctx.fillStyle = barColors[item.key] || '#4f46e5';
    const fillW = Math.max(40, (830 * item.percent) / 100);
    roundRect(ctx, 124, y + 18, fillW, 26, 13);
    ctx.fill();
  });

  // Top Tip box
  ctx.fillStyle = '#f8fafc';
  roundRect(ctx, 124, 975, 830, 195, 24);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#4f46e5';
  ctx.font = '800 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('TIPS UTAMA YANG BISA LANGSUNG DICOBA:', 156, 1025);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 28px "Plus Jakarta Sans", -apple-system, sans-serif';
  wrapText(ctx, dominant.tips[0].title, 156, 1072, 766, 38);

  ctx.fillStyle = '#475569';
  ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  wrapText(ctx, dominant.tips[0].detail, 156, 1118, 766, 30);

  // Footer URL
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '600 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Cek gaya belajarmu gratis di belajarpas-app-three.vercel.app', 80, 1285);

  // Trigger download
  const link = document.createElement('a');
  const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'hasil';
  link.download = `BelajarPas-${safeName}-${dominant.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let n = 0; n < words.length; n += 1) {
    const testLine = `${line}${words[n]} `;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = `${words[n]} `;
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}
