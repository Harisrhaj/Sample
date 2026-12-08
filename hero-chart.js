/**
 * SAMPLE Trading Academy — Anime-Inspired Canvas Charts & Particle Field
 * 1. Hero Solo Leveling Floating Mana Particles
 * 2. Hero Holographic Candlestick & Glowing EMA Chart
 * 3. DBZ-Inspired Interactive Kinetic Chart & Risk Aura Arena
 * Automatically respects prefers-reduced-motion.
 */

export function initHeroParticles(canvasId = 'hero-particles-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colors = ['rgba(167,139,250,0.55)', 'rgba(56,189,248,0.5)', 'rgba(0,229,163,0.48)'];
  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width);
    height = Math.max(300, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    const count = width < 768 ? 22 : 42;
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.38,
      alpha: 0.28 + Math.random() * 0.55,
      color: colors[i % colors.length]
    }));
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (!reduced) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
      }
    }
    if (!reduced) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  resize();
  seed();
  renderFrame();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(rafId);
    resize();
    seed();
    renderFrame();
  });
}

export function initHeroMarketChart(canvasId = 'hero-market-chart') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const baseCandles = [
    { o: 100, h: 104, l: 98, c: 103, v: 36 },
    { o: 103, h: 106, l: 100, c: 101, v: 28 },
    { o: 101, h: 108, l: 100, c: 107, v: 46 },
    { o: 107, h: 111, l: 105, c: 109, v: 52 },
    { o: 109, h: 112, l: 106, c: 107, v: 34 },
    { o: 107, h: 114, l: 106, c: 112, v: 58 },
    { o: 112, h: 117, l: 110, c: 115, v: 64 },
    { o: 115, h: 118, l: 111, c: 113, v: 41 },
    { o: 113, h: 120, l: 112, c: 118, v: 59 },
    { o: 118, h: 124, l: 117, c: 122, v: 68 },
    { o: 122, h: 125, l: 119, c: 120, v: 44 },
    { o: 120, h: 128, l: 119, c: 126, v: 72 },
    { o: 126, h: 131, l: 124, c: 129, v: 62 },
    { o: 129, h: 134, l: 127, c: 132, v: 74 },
    { o: 132, h: 135, l: 129, c: 130, v: 49 },
    { o: 130, h: 138, l: 129, c: 136, v: 78 }
  ];

  let progress = reducedMotion ? 1 : 0.18;
  let pulsePhase = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(200, Math.floor(rect.width * dpr));
    canvas.height = Math.max(170, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);

    const padL = 12;
    const padR = 46;
    const padT = 16;
    const padB = 34;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    const minP = 94;
    const maxP = 142;
    const toY = (val) => padT + ((maxP - val) / (maxP - minP)) * chartH;

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.22)';
    ctx.lineWidth = 1;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#94A3B8';

    [100, 115, 130].forEach((lvl) => {
      const y = Math.round(toY(lvl)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR + 6, y);
      ctx.stroke();
      ctx.fillText(String(lvl), w - padR + 10, y + 3);
    });

    const visibleCount = Math.max(2, Math.floor(baseCandles.length * progress));
    const slotW = chartW / baseCandles.length;
    const bodyW = Math.max(6, Math.min(14, slotW * 0.5));

    baseCandles.slice(0, visibleCount).forEach((d, i) => {
      const x = padL + i * slotW + slotW / 2;
      const bull = d.c >= d.o;
      const volH = (d.v / 100) * 28;
      ctx.fillStyle = bull ? 'rgba(0, 229, 163, 0.22)' : 'rgba(167, 139, 250, 0.22)';
      ctx.fillRect(x - bodyW / 2, h - padB + 24 - volH, bodyW, volH);
    });

    baseCandles.slice(0, visibleCount).forEach((d, i) => {
      const x = padL + i * slotW + slotW / 2;
      const bull = d.c >= d.o;
      const color = bull ? '#00E5A3' : '#A78BFA';

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, toY(d.h));
      ctx.lineTo(x, toY(d.l));
      ctx.stroke();

      const top = Math.min(toY(d.o), toY(d.c));
      const height = Math.max(2.5, Math.abs(toY(d.c) - toY(d.o)));
      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.fillRect(x - bodyW / 2, top, bodyW, height);
      ctx.restore();
    });

    // Glowing cyan aura EMA curve
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.4;
    ctx.shadowColor = '#38BDF8';
    ctx.shadowBlur = 12;
    let ema = baseCandles[0].c;
    const k = 2 / 6;
    let lastX = 0;
    let lastY = 0;
    baseCandles.slice(0, visibleCount).forEach((d, i) => {
      ema = d.c * k + ema * (1 - k);
      const x = padL + i * slotW + slotW / 2;
      const y = toY(ema + 1.5);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      lastX = x;
      lastY = y;
    });
    ctx.stroke();

    // Glowing leading pulse beacon
    const pulseR = 4 + Math.sin(pulsePhase) * 1.8;
    ctx.fillStyle = '#00E5A3';
    ctx.shadowColor = '#00E5A3';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(lastX, lastY, Math.max(3, pulseR), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    pulsePhase += 0.06;
    if (progress < 1) {
      progress = Math.min(1, progress + 0.025);
    }
    draw();
    if (!reducedMotion) {
      requestAnimationFrame(tick);
    }
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    draw();
  });
  window.addEventListener('sample:themechange', draw);

  if (reducedMotion) draw();
  else requestAnimationFrame(tick);
}

export function initArenaKineticChart(canvasId = 'arena-kinetic-chart') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return { setMode: () => {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setMode: () => {} };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode = 'momentum';
  let animProgress = reduced ? 1 : 0;
  let phase = 0;

  const seriesMap = {
    momentum: {
      primary: [24, 30, 28, 36, 42, 39, 48, 56, 53, 62, 69, 66, 76, 84],
      guide: [22, 25, 27, 30, 34, 36, 41, 46, 49, 54, 59, 62, 68, 74],
      colorA: '#38BDF8',
      colorB: '#00E5A3',
      band: null
    },
    breakout: {
      primary: [44, 56, 46, 54, 48, 52, 49, 51, 50, 52, 60, 71, 78, 86],
      guide: [48, 48, 48, 49, 49, 50, 50, 50, 50, 51, 54, 60, 67, 73],
      colorA: '#F59E0B',
      colorB: '#38BDF8',
      band: { top: 57, bottom: 45, endIdx: 9 }
    },
    shield: {
      primary: [78, 74, 76, 71, 75, 73, 77, 74, 78, 76, 80, 79, 82, 84],
      guide: [78, 69, 63, 52, 56, 44, 48, 39, 42, 34, 38, 32, 35, 31],
      colorA: '#00E5A3',
      colorB: '#FB7185',
      band: null
    }
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(240, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);

    const cfg = seriesMap[mode] || seriesMap.momentum;
    const padX = 22;
    const padY = 26;
    const cw = w - padX * 2;
    const ch = h - padY * 2;
    const toX = (i, len) => padX + (i / (len - 1)) * cw;
    const toY = (v) => padY + ((100 - v) / 85) * ch;

    // Subtle energy grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    [25, 50, 75].forEach((lvl) => {
      const y = Math.round(toY(lvl)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(w - padX, y);
      ctx.stroke();
    });

    // Optional consolidation wedge for breakout mode
    if (cfg.band) {
      const xEnd = toX(cfg.band.endIdx, cfg.primary.length);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.09)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(padX, toY(cfg.band.top));
      ctx.lineTo(xEnd, toY(52));
      ctx.lineTo(xEnd, toY(49));
      ctx.lineTo(padX, toY(cfg.band.bottom));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const maxIdx = Math.max(1, Math.floor((cfg.primary.length - 1) * animProgress));

    // Guide / secondary curve
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = cfg.colorB;
    ctx.lineWidth = 2;
    ctx.setLineDash(mode === 'shield' ? [6, 4] : []);
    for (let i = 0; i <= maxIdx; i++) {
      const x = toX(i, cfg.guide.length);
      const y = toY(cfg.guide[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Primary glowing energy curve + area gradient
    ctx.save();
    const grad = ctx.createLinearGradient(0, padY, 0, h - padY);
    grad.addColorStop(0, mode === 'breakout' ? 'rgba(245,158,11,0.28)' : 'rgba(0,229,163,0.28)');
    grad.addColorStop(1, 'rgba(56,189,248,0)');

    ctx.beginPath();
    for (let i = 0; i <= maxIdx; i++) {
      const x = toX(i, cfg.primary.length);
      const y = toY(cfg.primary[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineTo(toX(maxIdx, cfg.primary.length), h - padY);
    ctx.lineTo(toX(0, cfg.primary.length), h - padY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = cfg.colorA;
    ctx.lineWidth = 3;
    ctx.shadowColor = cfg.colorA;
    ctx.shadowBlur = 14;
    for (let i = 0; i <= maxIdx; i++) {
      const x = toX(i, cfg.primary.length);
      const y = toY(cfg.primary[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Active energy node
    const tipX = toX(maxIdx, cfg.primary.length);
    const tipY = toY(cfg.primary[maxIdx]);
    const r = 5 + Math.sin(phase) * 1.8;
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = cfg.colorA;
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(tipX, tipY, Math.max(4, r), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    phase += 0.07;
    if (animProgress < 1) {
      animProgress = Math.min(1, animProgress + 0.045);
    }
    draw();
    if (!reduced) requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    draw();
  });

  if (reduced) draw();
  else requestAnimationFrame(loop);

  return {
    setMode(nextMode) {
      mode = nextMode;
      animProgress = reduced ? 1 : 0.15;
      if (reduced) draw();
    }
  };
}
