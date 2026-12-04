(() => {
  'use strict';

  // =========================================================================
  // 100 Unique Persian Heritage & Leathercraft Art Designs
  // 20 Iconic Subjects x 5 Handcrafted Leather Finish Editions = 100 Designs
  // =========================================================================

  const EDITIONS = [
    {
      id: 'pyro',
      name: 'چرم سوخته',
      bgTop: '#6A3A20',
      bgMid: '#452212',
      bgBot: '#210F07',
      glow: 'rgba(246, 198, 120, 0.28)',
      primary: '#F0CA86',
      primaryDark: '#9A6529',
      secondary: '#D99E57',
      accent: '#C96335',
      shadow: '#160803',
      stitch: 'rgba(235, 194, 130, 0.72)',
      frameType: 'stitch'
    },
    {
      id: 'gold',
      name: 'طلاکوب شاهانه',
      bgTop: '#2E1A11',
      bgMid: '#1C0F09',
      bgBot: '#0D0603',
      glow: 'rgba(255, 214, 122, 0.30)',
      primary: '#FCE09B',
      primaryDark: '#A87120',
      secondary: '#E5B254',
      accent: '#FFF2C6',
      shadow: '#080301',
      stitch: 'rgba(248, 210, 128, 0.78)',
      frameType: 'royal'
    },
    {
      id: 'turquoise',
      name: 'فیروزه‌کوب اصفهان',
      bgTop: '#3B2014',
      bgMid: '#23120B',
      bgBot: '#120804',
      glow: 'rgba(62, 206, 196, 0.26)',
      primary: '#46D4CA',
      primaryDark: '#126D6B',
      secondary: '#E8BD6B',
      accent: '#98F5EE',
      shadow: '#090402',
      stitch: 'rgba(98, 220, 210, 0.62)',
      frameType: 'girih'
    },
    {
      id: 'lapis',
      name: 'لاجورد و مس',
      bgTop: '#1E2A4A',
      bgMid: '#121930',
      bgBot: '#090C1A',
      glow: 'rgba(236, 152, 102, 0.28)',
      primary: '#F0A474',
      primaryDark: '#964924',
      secondary: '#F5CFA2',
      accent: '#7CA8F2',
      shadow: '#050712',
      stitch: 'rgba(240, 170, 120, 0.68)',
      frameType: 'star'
    },
    {
      id: 'carnelian',
      name: 'عقیق و چرم عسلی',
      bgTop: '#7D4522',
      bgMid: '#522811',
      bgBot: '#291207',
      glow: 'rgba(255, 186, 128, 0.30)',
      primary: '#F8E3B8',
      primaryDark: '#A46A30',
      secondary: '#C73828',
      accent: '#FF9E68',
      shadow: '#190803',
      stitch: 'rgba(248, 224, 178, 0.76)',
      frameType: 'double'
    }
  ];

  // 20 Hand-Crafted Subjects (Monuments, Symbols, Heritage & Leathercraft)
  const SUBJECTS = [
    { id: 'persepolis', title: 'تخت جمشید', category: 'monument', subtitle: 'ستون‌های آپادانا', draw: drawPersepolis },
    { id: 'azadi', title: 'برج آزادی', category: 'monument', subtitle: 'نماد معماری تهران', draw: drawAzadi },
    { id: 'lotfollah', title: 'مسجد شیخ لطف‌الله', category: 'monument', subtitle: 'گنبد نقش‌جهان اصفهان', draw: drawLotfollah },
    { id: 'siosepol', title: 'سی‌وسه‌پل', category: 'monument', subtitle: 'پل تاریخی زاینده‌رود', draw: drawSiOSePol },
    { id: 'hafezieh', title: 'حافظیه شیراز', category: 'monument', subtitle: 'آرامگاه لسان‌الغیب', draw: drawHafezieh },
    { id: 'cyrus', title: 'آرامگاه کورش بزرگ', category: 'monument', subtitle: 'پاسارگاد باستانی', draw: drawCyrusTomb },
    { id: 'bam', title: 'ارگ تاریخی بم', category: 'monument', subtitle: 'قلعه خشتی کرمان', draw: drawArgBam },
    { id: 'soltaniyeh', title: 'گنبد سلطانیه', category: 'monument', subtitle: 'شاهکار زنجان', draw: drawSoltaniyeh },
    { id: 'milad', title: 'برج میلاد', category: 'monument', subtitle: 'افق البرز و تهران', draw: drawMiladTower },
    { id: 'damavand', title: 'قله دماوند', category: 'symbol', subtitle: 'بام سرزمین ایران', draw: drawDamavand },
    { id: 'simorgh', title: 'سیمرغ افسانه‌ای', category: 'symbol', subtitle: 'پرنده اسطوره‌ای شاهنامه', draw: drawSimorgh },
    { id: 'faravahar', title: 'فروهر باستانی', category: 'symbol', subtitle: 'نشان کهن ایرانی', draw: drawFaravahar },
    { id: 'sun_lion', title: 'خورشید و نیلوفر هخامنشی', category: 'symbol', subtitle: 'نقش برجسته باستانی', draw: drawSunLotus },
    { id: 'boteh', title: 'سرو و بته‌جقه', category: 'symbol', subtitle: 'نگارگری اصیل ایرانی', draw: drawBotehCypress },
    { id: 'pomegranate', title: 'انار یلدا', category: 'symbol', subtitle: 'نماد برکت و سرور', draw: drawPomegranate },
    { id: 'shamsa', title: 'شمسه و گره‌چینی', category: 'symbol', subtitle: 'هندسه کاشی ایرانی', draw: drawShamsa },
    { id: 'leather_bag', title: 'کیف چرم دست‌دوز', category: 'leather', subtitle: 'سراجی سنتی ایران', draw: drawLeatherBag },
    { id: 'leather_boot', title: 'چکمه چرم اصیل', category: 'leather', subtitle: 'دوخت و قالب دست‌ساز', draw: drawLeatherBoot },
    { id: 'samovar', title: 'سماور و چای ایرانی', category: 'leather', subtitle: 'مهمان‌نوازی سنتی', draw: drawSamovar },
    { id: 'tar', title: 'تار ایرانی', category: 'leather', subtitle: 'نغمه اصیل موسیقی', draw: drawPersianTar }
  ];

  // Build catalog of 100 distinct designs (1..100)
  const CATALOG = [];
  let idx = 1;
  for (let eIdx = 0; eIdx < EDITIONS.length; eIdx++) {
    for (let sIdx = 0; sIdx < SUBJECTS.length; sIdx++) {
      const subject = SUBJECTS[sIdx];
      const edition = EDITIONS[eIdx];
      CATALOG.push({
        id: idx,
        subjectIndex: sIdx,
        editionIndex: eIdx,
        title: subject.title,
        editionName: edition.name,
        fullTitle: `${subject.title} — ${edition.name}`,
        subtitle: subject.subtitle,
        category: subject.category,
        subject,
        edition
      });
      idx++;
    }
  }

  let cachedGrainPatternCanvas = null;

  function setGrainCanvas(grainCanvas) {
    cachedGrainPatternCanvas = grainCanvas;
  }

  // =========================================================================
  // Shared Drawing Helpers
  // =========================================================================
  function makeMetallicGrad(ctx, x0, y0, x1, y1, ed) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, ed.accent);
    g.addColorStop(0.45, ed.primary);
    g.addColorStop(1, ed.primaryDark);
    return g;
  }

  function drawSunburst(ctx, cx, cy, rInner, rOuter, rays, color, alpha = 0.22) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 2.2;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
      ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPointedArch(ctx, cx, baseY, width, height) {
    const hw = width * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx - hw, baseY);
    ctx.lineTo(cx - hw, baseY - height * 0.52);
    ctx.quadraticCurveTo(cx - hw * 0.85, baseY - height * 0.86, cx, baseY - height);
    ctx.quadraticCurveTo(cx + hw * 0.85, baseY - height * 0.86, cx + hw, baseY - height * 0.52);
    ctx.lineTo(cx + hw, baseY);
    ctx.closePath();
  }

  function drawCypress(ctx, cx, baseY, h, w, fill, stroke) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.bezierCurveTo(cx - w, baseY - h * 0.25, cx - w * 0.72, baseY - h * 0.72, cx + w * 0.14, baseY - h);
    ctx.bezierCurveTo(cx + w * 0.85, baseY - h * 0.68, cx + w, baseY - h * 0.22, cx, baseY);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawOrnamentalFrame(ctx, S, ed, designId) {
    const pad = S * 0.048;
    const r = S * 0.055;

    ctx.save();

    // Subtle debossed leather outer groove
    ctx.strokeStyle = 'rgba(0,0,0,0.62)';
    ctx.lineWidth = S * 0.012;
    roundRectPath(ctx, pad, pad, S - pad * 2, S - pad * 2, r);
    ctx.stroke();

    // Primary stitched/metallic border according to edition
    if (ed.frameType === 'stitch' || ed.frameType === 'double') {
      ctx.setLineDash([S * 0.022, S * 0.014]);
      ctx.strokeStyle = ed.stitch;
      ctx.lineWidth = S * 0.0065;
      roundRectPath(ctx, pad, pad, S - pad * 2, S - pad * 2, r);
      ctx.stroke();
      ctx.setLineDash([]);
      if (ed.frameType === 'double') {
        ctx.strokeStyle = ed.secondary;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = S * 0.0045;
        roundRectPath(ctx, pad * 1.48, pad * 1.48, S - pad * 2.96, S - pad * 2.96, r * 0.72);
        ctx.stroke();
      }
    } else if (ed.frameType === 'royal' || ed.frameType === 'girih' || ed.frameType === 'star') {
      ctx.strokeStyle = ed.primary;
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = S * 0.0055;
      roundRectPath(ctx, pad, pad, S - pad * 2, S - pad * 2, r);
      ctx.stroke();

      ctx.strokeStyle = ed.secondary;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = S * 0.0035;
      roundRectPath(ctx, pad * 1.45, pad * 1.45, S - pad * 2.9, S - pad * 2.9, r * 0.7);
      ctx.stroke();
    }

    // 4 Corner Persian Rosette Rivets
    ctx.globalAlpha = 0.92;
    const corners = [
      [pad * 1.55, pad * 1.55],
      [S - pad * 1.55, pad * 1.55],
      [pad * 1.55, S - pad * 1.55],
      [S - pad * 1.55, S - pad * 1.55]
    ];
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, S * 0.02, 0, Math.PI * 2);
      ctx.fillStyle = ed.primaryDark;
      ctx.fill();
      ctx.strokeStyle = ed.primary;
      ctx.lineWidth = S * 0.004;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, S * 0.007, 0, Math.PI * 2);
      ctx.fillStyle = ed.accent;
      ctx.fill();
    }

    // Top subtle decorative Persian crescent/medallion crest
    const topX = S * 0.5;
    const topY = pad * 1.15;
    ctx.beginPath();
    ctx.moveTo(topX - S * 0.08, topY);
    ctx.quadraticCurveTo(topX, topY - S * 0.022, topX + S * 0.08, topY);
    ctx.quadraticCurveTo(topX, topY + S * 0.022, topX - S * 0.08, topY);
    ctx.fillStyle = ed.primary;
    ctx.globalAlpha = 0.82;
    ctx.fill();

    // Small design serial medallion at bottom center for visual orientation cues while puzzling
    const botY = S - pad * 1.12;
    ctx.fillStyle = ed.shadow;
    ctx.globalAlpha = 0.78;
    roundRectPath(ctx, S * 0.36, botY - S * 0.028, S * 0.28, S * 0.056, S * 0.028);
    ctx.fill();
    ctx.strokeStyle = ed.primary;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = S * 0.003;
    ctx.stroke();

    ctx.globalAlpha = 0.92;
    ctx.fillStyle = ed.primary;
    ctx.font = `700 ${Math.round(S * 0.032)}px Vazirmatn, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fa = window.LeatherAppCore ? window.LeatherAppCore.toFa : (n => String(n));
    ctx.fillText(`طرح ${fa(designId)}`, S * 0.5, botY + S * 0.002);

    ctx.restore();
  }

  function roundRectPath(ctx, x, y, w, h, r) {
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

  // =========================================================================
  // 20 Handcrafted Subject Illustrations (drawn in 600x600 coordinate space)
  // =========================================================================

  function drawPersepolis(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 120, 120, 480, 480, ed);
    drawSunburst(ctx, 300, 215, 75, 225, 24, ed.primary, 0.2);

    // Distant Zagros ridge
    ctx.fillStyle = ed.shadow;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(55, 430);
    ctx.lineTo(150, 325);
    ctx.lineTo(255, 375);
    ctx.lineTo(395, 315);
    ctx.lineTo(545, 430);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Winged solar crest above Apadana
    ctx.save();
    ctx.translate(300, 152);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-120, 0);
    ctx.quadraticCurveTo(-55, -24, 0, -8);
    ctx.quadraticCurveTo(55, -24, 120, 0);
    ctx.quadraticCurveTo(58, 16, 0, 10);
    ctx.quadraticCurveTo(-58, 16, -120, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fillStyle = ed.accent;
    ctx.fill();
    ctx.restore();

    // Grand Apadana Platform & Dual Staircase
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(92, 426, 416, 62);
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.strokeRect(92, 426, 416, 62);

    // Carved staircase diagonals
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.4;
    for (let s = 0; s < 5; s++) {
      const y = 438 + s * 10;
      ctx.beginPath();
      ctx.moveTo(118 + s * 14, y);
      ctx.lineTo(270, y);
      ctx.moveTo(482 - s * 14, y);
      ctx.lineTo(330, y);
      ctx.stroke();
    }

    // 4 Iconic Fluted Achaemenid Columns with Bull Capitals
    const cols = [152, 248, 352, 448];
    cols.forEach((cx, i) => {
      const topY = i === 1 || i === 2 ? 205 : 235;
      // Column base
      ctx.fillStyle = ed.primaryDark;
      ctx.fillRect(cx - 24, 408, 48, 18);
      // Fluted shaft
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 14, topY, 28, 408 - topY);
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 1.6;
      for (let f = -8; f <= 8; f += 5.3) {
        ctx.beginPath();
        ctx.moveTo(cx + f, topY + 6);
        ctx.lineTo(cx + f, 405);
        ctx.stroke();
      }
      // Double-bull capital
      ctx.fillStyle = ed.accent;
      ctx.beginPath();
      ctx.moveTo(cx - 32, topY + 4);
      ctx.quadraticCurveTo(cx - 36, topY - 22, cx - 12, topY - 22);
      ctx.lineTo(cx + 12, topY - 22);
      ctx.quadraticCurveTo(cx + 36, topY - 22, cx + 32, topY + 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Architrave beam connecting central columns
    ctx.fillStyle = ed.secondary;
    ctx.fillRect(216, 176, 168, 12);
  }

  function drawAzadi(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 110, 470, 490, ed);
    drawSunburst(ctx, 300, 260, 45, 230, 20, ed.secondary, 0.18);

    // Night stars
    ctx.fillStyle = ed.accent;
    [[120, 145], [168, 118], [450, 130], [492, 180], [108, 225]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Plaza Horizon
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(65, 452, 470, 32);

    // Iconic Azadi Tower Silhouette
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(108, 452);
    ctx.quadraticCurveTo(165, 360, 208, 232);
    ctx.lineTo(244, 152);
    ctx.lineTo(256, 116);
    ctx.lineTo(344, 116);
    ctx.lineTo(356, 152);
    ctx.lineTo(392, 232);
    ctx.quadraticCurveTo(435, 360, 492, 452);
    ctx.lineTo(372, 452);
    ctx.quadraticCurveTo(358, 320, 300, 274);
    ctx.quadraticCurveTo(242, 320, 228, 452);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner ribbed turquoise/accent vault
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(228, 452);
    ctx.quadraticCurveTo(242, 320, 300, 274);
    ctx.quadraticCurveTo(358, 320, 372, 452);
    ctx.closePath();
    ctx.fillStyle = ed.shadow;
    ctx.globalAlpha = 0.72;
    ctx.fill();
    ctx.clip();

    // Geometric vault ribs
    ctx.strokeStyle = ed.secondary;
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 2.4;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(300, 274);
      ctx.quadraticCurveTo(300 + i * 26, 355, 300 + i * 32, 455);
      ctx.stroke();
    }
    ctx.restore();

    // Upper tower crown geometric windows
    ctx.fillStyle = ed.shadow;
    for (let i = -2; i <= 2; i++) {
      ctx.fillRect(295 + i * 18, 128, 10, 24);
    }

    // Diagonal structural marble ribs on legs
    ctx.strokeStyle = ed.shadow;
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 2;
    for (let k = 0; k < 5; k++) {
      const y = 240 + k * 42;
      ctx.beginPath();
      ctx.moveTo(150 - k * 8, y + 36);
      ctx.lineTo(245, y);
      ctx.moveTo(450 + k * 8, y + 36);
      ctx.lineTo(355, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawLotfollah(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 140, 100, 460, 470, ed);
    drawSunburst(ctx, 300, 235, 110, 230, 16, ed.primary, 0.16);

    // Grand bulbous dome
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(156, 302);
    ctx.bezierCurveTo(148, 185, 236, 122, 300, 96);
    ctx.bezierCurveTo(364, 122, 452, 185, 444, 302);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Peacock-tail concentric arabesque arcs on dome
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(156, 302);
    ctx.bezierCurveTo(148, 185, 236, 122, 300, 96);
    ctx.bezierCurveTo(364, 122, 452, 185, 444, 302);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = ed.shadow;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2.2;
    for (let r = 36; r <= 190; r += 26) {
      ctx.beginPath();
      ctx.arc(300, 102, r, 0, Math.PI);
      ctx.stroke();
    }
    for (let i = -4; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(300, 96);
      ctx.quadraticCurveTo(300 + i * 44, 196, 300 + i * 38, 305);
      ctx.stroke();
    }
    ctx.restore();

    // Dome finial
    ctx.fillStyle = ed.accent;
    ctx.fillRect(297, 68, 6, 30);
    ctx.beginPath();
    ctx.arc(300, 74, 6, 0, Math.PI * 2);
    ctx.fill();

    // Drum band with calligraphy windows
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(142, 302, 316, 36);
    ctx.fillStyle = ed.secondary;
    for (let x = 166; x <= 434; x += 38) {
      drawPointedArch(ctx, x, 334, 22, 26);
      ctx.fill();
    }

    // Grand Portal Facade & Pointed Iwan
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(102, 338, 396, 152);
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.strokeRect(102, 338, 396, 152);

    drawPointedArch(ctx, 300, 490, 178, 134);
    ctx.fillStyle = ed.shadow;
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Side niches
    [152, 448].forEach(nx => {
      drawPointedArch(ctx, nx, 474, 58, 92);
      ctx.fillStyle = ed.secondary;
      ctx.globalAlpha = 0.72;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  }

  function drawSiOSePol(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 70, 200, 530, 420, ed);

    // Moon above Zayanderud
    ctx.beginPath();
    ctx.arc(432, 148, 38, 0, Math.PI * 2);
    ctx.fillStyle = ed.accent;
    ctx.globalAlpha = 0.88;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(446, 140, 32, 0, Math.PI * 2);
    ctx.fillStyle = ed.bgTop;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Upper gallery deck
    ctx.fillStyle = grad;
    ctx.fillRect(62, 232, 476, 136);
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(62, 232, 476, 136);

    // Upper tier 9 delicate arches
    for (let i = 0; i < 9; i++) {
      const ax = 90 + i * 52.5;
      drawPointedArch(ctx, ax, 290, 32, 42);
      ctx.fillStyle = ed.shadow;
      ctx.fill();
    }

    // Lower tier 5 grand river arches with glowing lanterns
    for (let i = 0; i < 5; i++) {
      const ax = 114 + i * 93;
      drawPointedArch(ctx, ax, 368, 66, 66);
      ctx.fillStyle = ed.shadow;
      ctx.fill();
      ctx.strokeStyle = ed.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Warm lantern glow inside arch
      const lg = ctx.createRadialGradient(ax, 336, 2, ax, 336, 26);
      lg.addColorStop(0, ed.accent);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(ax, 336, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shimmering Zayanderud River Reflections
    ctx.save();
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 5; i++) {
      const ax = 114 + i * 93;
      ctx.fillStyle = ed.primary;
      ctx.beginPath();
      ctx.ellipse(ax, 404, 30, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = ed.primary;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2.2;
    for (let y = 382; y <= 474; y += 16) {
      ctx.beginPath();
      for (let x = 70; x <= 530; x += 24) {
        const wy = y + Math.sin(x * 0.06 + y) * 3;
        if (x === 70) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawHafezieh(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 110, 470, 480, ed);

    // Flanking Shirazi Cypress Trees
    drawCypress(ctx, 112, 466, 228, 36, ed.primaryDark, ed.primary);
    drawCypress(ctx, 488, 466, 228, 36, ed.primaryDark, ed.primary);

    // Octagonal pleated dome of Hafez
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(156, 246);
    ctx.quadraticCurveTo(212, 178, 300, 128);
    ctx.quadraticCurveTo(388, 178, 444, 246);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pleat ridges
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2;
    [-95, -48, 0, 48, 95].forEach(dx => {
      ctx.beginPath();
      ctx.moveTo(300, 128);
      ctx.lineTo(300 + dx, 246);
      ctx.stroke();
    });

    // Ornate scalloped eaves band
    ctx.fillStyle = ed.secondary;
    ctx.fillRect(150, 244, 300, 22);
    ctx.strokeStyle = ed.shadow;
    ctx.strokeRect(150, 244, 300, 22);

    // 4 Slender Stone Columns
    [184, 258, 342, 416].forEach(cx => {
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 8, 266, 16, 152);
      ctx.fillStyle = ed.accent;
      ctx.fillRect(cx - 14, 266, 28, 10);
      ctx.fillRect(cx - 14, 408, 28, 10);
    });

    // Central Marble Tombstone of Hafez
    ctx.fillStyle = ed.accent;
    ctx.fillRect(262, 392, 76, 26);
    ctx.strokeStyle = ed.shadow;
    ctx.strokeRect(262, 392, 76, 26);

    // Circular stepped base
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(142, 418, 316, 22);
    ctx.fillRect(114, 440, 372, 24);
    ctx.fillRect(88, 464, 424, 24);
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 2;
    ctx.strokeRect(114, 440, 372, 24);
  }

  function drawCyrusTomb(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 110, 130, 490, 480, ed);
    drawSunburst(ctx, 300, 230, 75, 240, 22, ed.primary, 0.24);

    // Stepped 6-tier monumental Pasargadae plinth
    const tiers = [
      { w: 432, y: 446, h: 36 },
      { w: 382, y: 414, h: 32 },
      { w: 334, y: 386, h: 28 },
      { w: 288, y: 362, h: 24 },
      { w: 248, y: 340, h: 22 },
      { w: 214, y: 320, h: 20 }
    ];
    tiers.forEach((t, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? grad : ed.primaryDark;
      ctx.fillRect(300 - t.w * 0.5, t.y, t.w, t.h);
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(300 - t.w * 0.5, t.y, t.w, t.h);
    });

    // Limestone Funerary Chamber
    ctx.fillStyle = grad;
    ctx.fillRect(216, 212, 168, 108);
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.strokeRect(216, 212, 168, 108);

    // Gabled Triangular Roof
    ctx.fillStyle = ed.accent;
    ctx.beginPath();
    ctx.moveTo(196, 214);
    ctx.lineTo(300, 140);
    ctx.lineTo(404, 214);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner cornice triangle
    ctx.beginPath();
    ctx.moveTo(222, 206);
    ctx.lineTo(300, 154);
    ctx.lineTo(378, 206);
    ctx.closePath();
    ctx.strokeStyle = ed.primaryDark;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Sacred Dark Portal Entrance
    ctx.fillStyle = ed.shadow;
    ctx.fillRect(274, 246, 52, 74);
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(274, 246, 52, 74);
  }

  function drawArgBam(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 80, 150, 520, 480, ed);

    // Desert Sun
    ctx.beginPath();
    ctx.arc(300, 168, 56, 0, Math.PI * 2);
    ctx.fillStyle = ed.accent;
    ctx.globalAlpha = 0.35;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Hilltop Governor's Keep (High tier)
    ctx.fillStyle = ed.secondary;
    ctx.fillRect(236, 178, 128, 110);
    // Battlements on keep
    for (let x = 238; x < 362; x += 18) {
      ctx.fillRect(x, 166, 10, 14);
    }
    ctx.fillStyle = ed.shadow;
    drawPointedArch(ctx, 300, 260, 34, 48);
    ctx.fill();

    // Mid-level Citadel Wall & Watchtowers
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(132, 360);
    ctx.lineTo(148, 256);
    ctx.lineTo(452, 256);
    ctx.lineTo(468, 360);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Tapered mudbrick corner towers
    [146, 224, 376, 454].forEach(tx => {
      ctx.fillStyle = ed.primaryDark;
      ctx.beginPath();
      ctx.moveTo(tx - 24, 378);
      ctx.lineTo(tx - 16, 232);
      ctx.lineTo(tx + 16, 232);
      ctx.lineTo(tx + 24, 378);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ed.primary;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Foreground Outer Rampart & Grand Gate
    ctx.fillStyle = grad;
    ctx.fillRect(74, 358, 452, 122);
    for (let x = 76; x < 522; x += 22) {
      ctx.fillRect(x, 344, 12, 16);
    }
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.strokeRect(74, 358, 452, 122);

    drawPointedArch(ctx, 300, 480, 96, 86);
    ctx.fillStyle = ed.shadow;
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  function drawSoltaniyeh(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 80, 470, 490, ed);
    drawSunburst(ctx, 300, 210, 95, 235, 18, ed.primary, 0.16);

    // Tall iconic double-shell pointed dome
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(192, 276);
    ctx.bezierCurveTo(188, 174, 248, 114, 300, 84);
    ctx.bezierCurveTo(352, 114, 412, 174, 408, 276);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Geometric diamond brickwork bands on dome
    ctx.strokeStyle = ed.shadow;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(194, 244);
    ctx.lineTo(406, 244);
    ctx.moveTo(205, 206);
    ctx.lineTo(395, 206);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 4 Flanking Slender Minarets
    [136, 186, 414, 464].forEach((mx, i) => {
      const topY = i === 0 || i === 3 ? 174 : 154;
      ctx.fillStyle = ed.secondary;
      ctx.fillRect(mx - 8, topY, 16, 130);
      ctx.fillStyle = ed.accent;
      ctx.fillRect(mx - 13, topY + 18, 26, 8);
      ctx.beginPath();
      ctx.arc(mx, topY, 8, Math.PI, 0);
      ctx.fill();
    });

    // Octagonal Body with Recessed Gallery Arches
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(114, 276, 372, 206);
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.strokeRect(114, 276, 372, 206);

    [164, 232, 300, 368, 436].forEach(ax => {
      drawPointedArch(ctx, ax, 344, 40, 50);
      ctx.fillStyle = ed.shadow;
      ctx.fill();
    });

    drawPointedArch(ctx, 300, 482, 118, 116);
    ctx.fillStyle = ed.shadow;
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  function drawMiladTower(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 200, 70, 400, 500, ed);

    // Alborz Mountain Range Silhouette
    ctx.fillStyle = ed.primaryDark;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(64, 482);
    ctx.lineTo(148, 368);
    ctx.lineTo(222, 414);
    ctx.lineTo(340, 346);
    ctx.lineTo(448, 394);
    ctx.lineTo(536, 482);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Radio Rings around spire
    ctx.strokeStyle = ed.accent;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    [50, 88, 128].forEach(r => {
      ctx.beginPath();
      ctx.arc(300, 150, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Antenna Mast
    ctx.fillStyle = ed.accent;
    ctx.beginPath();
    ctx.moveTo(296, 176);
    ctx.lineTo(300, 76);
    ctx.lineTo(304, 176);
    ctx.closePath();
    ctx.fill();

    // Tapered Shaft
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(272, 482);
    ctx.lineTo(286, 252);
    ctx.lineTo(314, 252);
    ctx.lineTo(328, 482);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Base lobby pyramid
    ctx.fillStyle = ed.secondary;
    ctx.beginPath();
    ctx.moveTo(224, 482);
    ctx.lineTo(260, 434);
    ctx.lineTo(340, 434);
    ctx.lineTo(376, 482);
    ctx.closePath();
    ctx.fill();

    // Iconic Multi-Tiered Head Pavilion
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(276, 260);
    ctx.lineTo(240, 224);
    ctx.lineTo(240, 198);
    ctx.lineTo(266, 174);
    ctx.lineTo(334, 174);
    ctx.lineTo(360, 198);
    ctx.lineTo(360, 224);
    ctx.lineTo(324, 260);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Glowing Observation Deck Windows
    ctx.fillStyle = ed.shadow;
    ctx.fillRect(248, 202, 104, 14);
    ctx.fillStyle = ed.accent;
    for (let x = 256; x <= 340; x += 14) {
      ctx.fillRect(x, 205, 8, 8);
    }
  }

  function drawDamavand(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 100, 120, 500, 480, ed);

    // Radiant Sun behind Damavand
    ctx.beginPath();
    ctx.arc(300, 214, 96, 0, Math.PI * 2);
    ctx.fillStyle = ed.secondary;
    ctx.globalAlpha = 0.24;
    ctx.fill();
    ctx.globalAlpha = 1;
    drawSunburst(ctx, 300, 214, 105, 220, 20, ed.primary, 0.22);

    // Majestic Volcanic Cone
    ctx.fillStyle = ed.primaryDark;
    ctx.beginPath();
    ctx.moveTo(64, 472);
    ctx.quadraticCurveTo(186, 330, 280, 146);
    ctx.lineTo(320, 146);
    ctx.quadraticCurveTo(414, 330, 536, 472);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Snow-capped Summit Glaciers
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(280, 146);
    ctx.lineTo(320, 146);
    ctx.lineTo(376, 268);
    ctx.lineTo(336, 248);
    ctx.lineTo(312, 292);
    ctx.lineTo(282, 246);
    ctx.lineTo(246, 286);
    ctx.lineTo(224, 262);
    ctx.closePath();
    ctx.fill();

    // Swirling Persian miniature cloud ribbons
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3.2;
    ctx.globalAlpha = 0.72;
    [[118, 220], [435, 198]].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx - 46, cy);
      ctx.quadraticCurveTo(cx - 20, cy - 22, cx, cy - 4);
      ctx.quadraticCurveTo(cx + 22, cy - 20, cx + 48, cy + 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Foreground Wild Poppies (شقایق)
    [146, 232, 368, 452].forEach((px, i) => {
      const py = 434 + (i % 2) * 14;
      ctx.strokeStyle = ed.primary;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px, 476);
      ctx.quadraticCurveTo(px - 6, py + 18, px, py);
      ctx.stroke();
      ctx.fillStyle = ed.secondary;
      ctx.beginPath();
      ctx.arc(px, py, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ed.shadow;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawSimorgh(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 100, 100, 500, 490, ed);
    drawSunburst(ctx, 300, 260, 62, 224, 24, ed.primary, 0.2);

    ctx.save();
    ctx.translate(300, 275);

    // Sweeping Symmetrical Wings (3 layered feather tiers)
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      for (let tier = 0; tier < 3; tier++) {
        ctx.fillStyle = tier === 0 ? grad : (tier === 1 ? ed.secondary : ed.primaryDark);
        ctx.beginPath();
        ctx.moveTo(12, 10 - tier * 10);
        ctx.bezierCurveTo(85, -125 + tier * 24, 198 - tier * 20, -138 + tier * 36, 212 - tier * 26, -30 + tier * 28);
        ctx.bezierCurveTo(165 - tier * 18, 22 + tier * 18, 86, 48 + tier * 12, 12, 30);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = ed.shadow;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Ornate Cascading Tail Plumes
    for (let t = -2; t <= 2; t++) {
      ctx.strokeStyle = t === 0 ? ed.accent : ed.primary;
      ctx.lineWidth = t === 0 ? 5 : 3.5;
      ctx.beginPath();
      ctx.moveTo(t * 8, 34);
      ctx.bezierCurveTo(t * 38, 105, t * 24, 155, t * 44, 192 - Math.abs(t) * 14);
      ctx.stroke();

      ctx.fillStyle = ed.secondary;
      ctx.beginPath();
      ctx.ellipse(t * 44, 192 - Math.abs(t) * 14, 10, 16, t * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Royal Body, S-Curved Neck & Crested Head
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 18, 28, 42, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.bezierCurveTo(-24, -75, 16, -98, 24, -126);
    ctx.quadraticCurveTo(6, -138, -14, -120);
    ctx.bezierCurveTo(-26, -92, 12, -62, 14, -10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Royal 3-feather crown crest
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.8;
    [-14, -4, 6].forEach((dx, i) => {
      ctx.beginPath();
      ctx.moveTo(-4, -126);
      ctx.quadraticCurveTo(-26 + dx, -158, -42 + i * 16, -162 + i * 5);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawFaravahar(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 80, 140, 520, 440, ed);
    drawSunburst(ctx, 300, 290, 55, 220, 18, ed.primary, 0.16);

    ctx.save();
    ctx.translate(300, 286);

    // Triple-tiered Horizontal Outstretched Wings
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);

      const tiers = [
        { yTop: -56, yBot: -22, len: 222, feathers: 11 },
        { yTop: -20, yBot: 12, len: 204, feathers: 10 },
        { yTop: 14, yBot: 42, len: 178, feathers: 8 }
      ];
      tiers.forEach((tr, ti) => {
        ctx.fillStyle = ti === 0 ? grad : (ti === 1 ? ed.primary : ed.secondary);
        ctx.beginPath();
        ctx.moveTo(26, tr.yTop);
        ctx.lineTo(tr.len, tr.yTop - 8);
        ctx.quadraticCurveTo(tr.len + 10, (tr.yTop + tr.yBot) * 0.5, tr.len - 10, tr.yBot);
        ctx.lineTo(26, tr.yBot);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = ed.shadow;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Feather lines
        for (let f = 1; f < tr.feathers; f++) {
          const fx = 34 + (f / tr.feathers) * (tr.len - 40);
          ctx.beginPath();
          ctx.moveTo(fx, tr.yTop);
          ctx.lineTo(fx - 6, tr.yBot);
          ctx.stroke();
        }
      });

      // Lower curved spiral scroll
      ctx.strokeStyle = ed.accent;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(24, 46);
      ctx.bezierCurveTo(68, 108, 126, 124, 152, 92);
      ctx.quadraticCurveTo(164, 72, 142, 68);
      ctx.stroke();

      ctx.restore();
    }

    // Fanned Tail Feathers
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-26, 44);
    ctx.lineTo(-56, 146);
    ctx.quadraticCurveTo(0, 166, 56, 146);
    ctx.lineTo(26, 44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 9, 46);
      ctx.lineTo(i * 21, 150);
      ctx.stroke();
    }

    // Central Sacred Ring
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.lineWidth = 14;
    ctx.strokeStyle = grad;
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ed.shadow;
    ctx.stroke();

    // Inner Stylized Crown Emblem
    ctx.fillStyle = ed.accent;
    ctx.beginPath();
    ctx.moveTo(-18, -32);
    ctx.lineTo(-22, -96);
    ctx.lineTo(0, -112);
    ctx.lineTo(22, -96);
    ctx.lineTo(18, -32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.stroke();

    ctx.restore();
  }

  function drawSunLotus(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 110, 110, 490, 490, ed);

    ctx.save();
    ctx.translate(300, 300);

    // 16 Radiant Solar Rays
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? grad : ed.secondary;
      ctx.beginPath();
      ctx.moveTo(-14, -124);
      ctx.lineTo(0, -212);
      ctx.lineTo(14, -124);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Outer Achaemenid 12-petal Lotus Rosette
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.bezierCurveTo(-34, -74, -26, -138, 0, -148);
      ctx.bezierCurveTo(26, -138, 34, -74, 0, -40);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // Central Medallion Disc
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fillStyle = ed.bgMid;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = ed.accent;
    ctx.stroke();

    // Inner Embossed 8-Point Royal Star
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? 52 : 24;
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }

  function drawBotehCypress(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 100, 470, 500, ed);

    // Side symmetrical miniature cypresses
    drawCypress(ctx, 128, 458, 186, 30, ed.primaryDark, ed.primary);
    drawCypress(ctx, 472, 458, 186, 30, ed.primaryDark, ed.primary);

    // Grand Classic Persian Paisley (Boteh Jegheh)
    ctx.save();
    ctx.translate(300, 305);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 178);
    ctx.bezierCurveTo(-124, 166, -148, 22, -88, -86);
    ctx.bezierCurveTo(-48, -158, 28, -206, 94, -172);
    ctx.bezierCurveTo(60, -142, 42, -108, 66, -68);
    ctx.bezierCurveTo(136, 36, 114, 166, 0, 178);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Inner scalloped teardrop border
    ctx.fillStyle = ed.bgMid;
    ctx.beginPath();
    ctx.moveTo(0, 136);
    ctx.bezierCurveTo(-84, 126, -98, 20, -56, -58);
    ctx.bezierCurveTo(-28, -110, 22, -138, 52, -124);
    ctx.bezierCurveTo(28, -96, 22, -74, 40, -44);
    ctx.bezierCurveTo(88, 28, 76, 126, 0, 136);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner Blossom & Vine Filigree
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-4, 112);
    ctx.bezierCurveTo(-34, 48, 26, -6, -6, -78);
    ctx.stroke();

    [[0, 62, 22], [-18, 8, 17], [14, -36, 15], [2, -82, 12]].forEach(([bx, by, br]) => {
      ctx.fillStyle = ed.secondary;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ed.accent;
      ctx.beginPath();
      ctx.arc(bx, by, br * 0.44, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawPomegranate(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 140, 130, 460, 480, ed);
    drawSunburst(ctx, 300, 310, 115, 225, 16, ed.primary, 0.16);

    // Golden Botanical Leaves
    ctx.save();
    ctx.translate(300, 315);
    [[-118, -92, -0.7], [118, -88, 0.75], [-134, 72, -2.3], [132, 76, 2.3]].forEach(([lx, ly, rot]) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = ed.primaryDark;
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.quadraticCurveTo(28, 0, 0, 48);
      ctx.quadraticCurveTo(-28, 0, 0, -48);
      ctx.fill();
      ctx.strokeStyle = ed.primary;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    });

    // Royal Pomegranate Crown
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-36, -124);
    ctx.lineTo(-50, -184);
    ctx.lineTo(-18, -158);
    ctx.lineTo(0, -196);
    ctx.lineTo(18, -158);
    ctx.lineTo(50, -184);
    ctx.lineTo(36, -124);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Sculpted Fruit Body
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -132);
    ctx.bezierCurveTo(126, -126, 152, -8, 120, 84);
    ctx.bezierCurveTo(94, 154, 28, 166, 0, 158);
    ctx.bezierCurveTo(-28, 166, -94, 154, -120, 84);
    ctx.bezierCurveTo(-152, -8, -126, -126, 0, -132);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Split Window Revealing Ruby Arils
    ctx.fillStyle = ed.shadow;
    ctx.beginPath();
    ctx.moveTo(8, -56);
    ctx.quadraticCurveTo(92, -32, 92, 48);
    ctx.quadraticCurveTo(46, 114, -22, 82);
    ctx.quadraticCurveTo(-24, 6, 8, -56);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Gleaming Jewel Arils
    const seeds = [
      [18, -22], [44, -12], [66, 12], [10, 6], [36, 16], [62, 40],
      [6, 36], [32, 48], [52, 66], [2, 64], [24, 76]
    ];
    seeds.forEach(([sx, sy]) => {
      ctx.fillStyle = ed.secondary;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 11, 13, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ed.accent;
      ctx.beginPath();
      ctx.arc(sx - 3, sy - 4, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawShamsa(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 100, 100, 500, 500, ed);
    ctx.save();
    ctx.translate(300, 300);

    // Outer 24-scallop gilded ring
    ctx.beginPath();
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const r = i % 2 === 0 ? 204 : 186;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = ed.primaryDark;
    ctx.fill();
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 12-Point Interlocking Girih Star Kites
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i / 12) * Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? grad : ed.secondary;
      ctx.beginPath();
      ctx.moveTo(0, -68);
      ctx.lineTo(28, -122);
      ctx.lineTo(0, -182);
      ctx.lineTo(-28, -122);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }

    // Inner 12-Point Star Rosette
    ctx.fillStyle = ed.bgMid;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = i % 2 === 0 ? 74 : 36;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fillStyle = ed.accent;
    ctx.fill();

    ctx.restore();
  }

  function drawLeatherBag(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 110, 150, 490, 470, ed);

    // Top arched stitched leather handle
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(222, 206);
    ctx.bezierCurveTo(222, 126, 378, 126, 378, 206);
    ctx.stroke();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Main Satchel Body
    ctx.fillStyle = ed.primaryDark;
    roundRectPath(ctx, 102, 204, 396, 266, 28);
    ctx.fill();
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Saddle-Stitched Inner Perimeter on Bag
    ctx.setLineDash([10, 7]);
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, 118, 220, 364, 234, 18);
    ctx.stroke();
    ctx.setLineDash([]);

    // Front Curved Leather Flap
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(102, 232);
    ctx.quadraticCurveTo(102, 204, 132, 204);
    ctx.lineTo(468, 204);
    ctx.quadraticCurveTo(498, 204, 498, 232);
    ctx.lineTo(498, 304);
    ctx.quadraticCurveTo(300, 356, 102, 304);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Twin Vertical Leather Straps & Antiqued Brass Buckles
    [192, 408].forEach(sx => {
      ctx.fillStyle = ed.secondary;
      ctx.fillRect(sx - 18, 206, 36, 214);
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(sx - 18, 206, 36, 214);

      // Brass roller buckle
      ctx.fillStyle = ed.accent;
      roundRectPath(ctx, sx - 25, 314, 50, 44, 8);
      ctx.fill();
      ctx.fillStyle = ed.shadow;
      roundRectPath(ctx, sx - 13, 324, 26, 24, 4);
      ctx.fill();
      // Buckle prong
      ctx.fillStyle = ed.accent;
      ctx.fillRect(sx - 3, 318, 6, 30);
    });

    // Center Embossed Medallion Seal on Flap
    ctx.beginPath();
    ctx.arc(300, 272, 28, 0, Math.PI * 2);
    ctx.fillStyle = ed.shadow;
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(300, 272, 12, 0, Math.PI * 2);
    ctx.fillStyle = ed.accent;
    ctx.fill();
  }

  function drawLeatherBoot(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 110, 140, 490, 470, ed);
    drawSunburst(ctx, 300, 300, 80, 220, 16, ed.primary, 0.14);

    // Handcrafted Classic Leather Boot Silhouette
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(156, 146);
    ctx.lineTo(298, 158);
    ctx.quadraticCurveTo(304, 264, 338, 316);
    ctx.bezierCurveTo(392, 344, 474, 356, 482, 404);
    ctx.quadraticCurveTo(486, 434, 444, 438);
    ctx.lineTo(136, 438);
    ctx.lineTo(136, 396);
    ctx.quadraticCurveTo(158, 290, 156, 146);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Stacked Leather Heel & Welt Sole
    ctx.fillStyle = ed.shadow;
    ctx.fillRect(132, 438, 338, 18);
    ctx.fillRect(132, 456, 114, 26);
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(134, 444);
    ctx.lineTo(468, 444);
    ctx.stroke();

    // Wingtip Brogue Toe Cap & Decorative Punching
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(354, 436);
    ctx.quadraticCurveTo(372, 366, 448, 366);
    ctx.stroke();

    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(342, 434);
    ctx.quadraticCurveTo(362, 354, 446, 354);
    ctx.stroke();
    ctx.setLineDash([]);

    // Brass Lace Eyelets & Cross Laces
    for (let i = 0; i < 5; i++) {
      const y = 190 + i * 32;
      const x = 286 + i * 8;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = ed.accent;
      ctx.fill();
      ctx.strokeStyle = ed.shadow;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = ed.secondary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 16, y - 4);
      ctx.lineTo(x + 12, y + 6);
      ctx.stroke();
    }
  }

  function drawSamovar(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 100, 470, 490, ed);
    drawSunburst(ctx, 275, 290, 75, 215, 16, ed.primary, 0.16);

    // Ornate Brass Tray Base
    ctx.fillStyle = ed.primaryDark;
    ctx.beginPath();
    ctx.ellipse(300, 474, 198, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Samovar Pedestal & Curvaceous Urn Body
    const sx = 252;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(sx - 56, 466);
    ctx.lineTo(sx - 40, 424);
    ctx.lineTo(sx - 24, 392);
    ctx.bezierCurveTo(sx - 86, 344, sx - 90, 240, sx - 44, 196);
    ctx.lineTo(sx + 44, 196);
    ctx.bezierCurveTo(sx + 90, 240, sx + 86, 344, sx + 24, 392);
    ctx.lineTo(sx + 40, 424);
    ctx.lineTo(sx + 56, 466);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Scrolled Side Handles
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 8;
    [-1, 1].forEach(side => {
      ctx.beginPath();
      ctx.moveTo(sx + side * 66, 232);
      ctx.bezierCurveTo(sx + side * 114, 230, sx + side * 112, 304, sx + side * 64, 306);
      ctx.stroke();
    });

    // Brass Crown Chimney & Top Teapot (قوری)
    ctx.fillStyle = ed.secondary;
    ctx.fillRect(sx - 30, 166, 60, 32);
    // Porcelain Teapot perched on crown
    ctx.fillStyle = ed.accent;
    ctx.beginPath();
    ctx.ellipse(sx, 140, 40, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    // Teapot spout & handle
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(sx + 34, 140);
    ctx.quadraticCurveTo(sx + 58, 128, sx + 62, 114);
    ctx.moveTo(sx - 36, 130);
    ctx.bezierCurveTo(sx - 60, 122, sx - 60, 154, sx - 36, 148);
    ctx.stroke();

    // Faucet Tap
    ctx.fillStyle = ed.accent;
    ctx.fillRect(sx + 56, 342, 40, 12);
    ctx.fillRect(sx + 84, 342, 12, 26);

    // Slender Waisted Persian Tea Glass (استکان کمرباریک)
    const gx = 420;
    ctx.fillStyle = ed.secondary;
    ctx.beginPath();
    ctx.moveTo(gx - 30, 368);
    ctx.quadraticCurveTo(gx - 18, 412, gx - 26, 456);
    ctx.lineTo(gx + 26, 456);
    ctx.quadraticCurveTo(gx + 18, 412, gx + 30, 368);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Gentle Steam Wisps
    ctx.strokeStyle = ed.accent;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 2.5;
    [gx - 10, gx + 8].forEach(wx => {
      ctx.beginPath();
      ctx.moveTo(wx, 356);
      ctx.quadraticCurveTo(wx - 10, 336, wx + 4, 316);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  function drawPersianTar(ctx, ed) {
    const grad = makeMetallicGrad(ctx, 130, 100, 470, 490, ed);
    drawSunburst(ctx, 300, 300, 75, 224, 18, ed.primary, 0.16);

    ctx.save();
    ctx.translate(300, 310);
    ctx.rotate(-0.48);

    // Long Fretted Neck
    ctx.fillStyle = ed.primaryDark;
    ctx.fillRect(-13, -220, 26, 224);
    ctx.strokeStyle = ed.accent;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(-13, -220, 26, 224);

    // Frets
    ctx.strokeStyle = ed.primary;
    ctx.lineWidth = 1.6;
    for (let y = -182; y <= -24; y += 14) {
      ctx.beginPath();
      ctx.moveTo(-13, y);
      ctx.lineTo(13, y);
      ctx.stroke();
    }

    // Pegbox & 6 Tuning Pegs
    ctx.fillStyle = grad;
    roundRectPath(ctx, -18, -264, 36, 48, 8);
    ctx.fill();
    ctx.strokeStyle = ed.shadow;
    ctx.stroke();
    [-254, -238, -222].forEach(py => {
      ctx.strokeStyle = ed.accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-36, py);
      ctx.lineTo(-18, py);
      ctx.moveTo(18, py);
      ctx.lineTo(36, py);
      ctx.stroke();
    });

    // Iconic Double-Bowl Figure-8 Mulberry Body
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 32, 46, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 110, 68, 58, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner Parchment Face
    ctx.fillStyle = ed.accent;
    ctx.beginPath();
    ctx.ellipse(0, 32, 34, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 110, 54, 46, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bridge & Strings
    ctx.fillStyle = ed.shadow;
    ctx.fillRect(-20, 108, 40, 8);
    ctx.strokeStyle = ed.shadow;
    ctx.lineWidth = 1.4;
    [-6, -2, 2, 6].forEach(sx => {
      ctx.beginPath();
      ctx.moveTo(sx, -248);
      ctx.lineTo(sx, 146);
      ctx.stroke();
    });

    ctx.restore();
  }

  // =========================================================================
  // Master Renderer for any Design (1..100) onto any Canvas Size
  // =========================================================================
  function renderDesignToCanvas(canvas, designId) {
    const entry = CATALOG[(Math.max(1, Math.min(100, designId)) - 1)];
    const ed = entry.edition;
    const S = canvas.width;
    const ctx = canvas.getContext('2d');

    ctx.save();
    ctx.clearRect(0, 0, S, S);

    // 1. Rich Leather Radial & Vertical Base
    const bgGrad = ctx.createRadialGradient(S * 0.5, S * 0.36, S * 0.05, S * 0.5, S * 0.5, S * 0.78);
    bgGrad.addColorStop(0, ed.bgTop);
    bgGrad.addColorStop(0.55, ed.bgMid);
    bgGrad.addColorStop(1, ed.bgBot);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, S, S);

    // 2. Ambient Warm Spotlight Glow
    const spot = ctx.createRadialGradient(S * 0.5, S * 0.44, 0, S * 0.5, S * 0.44, S * 0.48);
    spot.addColorStop(0, ed.glow);
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, S, S);

    // 3. Subtle Procedural Leather Pebble Grain Overlay
    if (cachedGrainPatternCanvas) {
      ctx.save();
      const pat = ctx.createPattern(cachedGrainPatternCanvas, 'repeat');
      if (pat) {
        ctx.globalAlpha = 0.22;
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, S, S);
      }
      ctx.restore();
    }

    // 4. Subject Artwork scaled cleanly from 600x600 design space
    ctx.save();
    const sc = S / 600;
    ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    entry.subject.draw(ctx, ed);
    ctx.restore();

    // 5. Handcrafted Border Frame & Design Number Medallion
    drawOrnamentalFrame(ctx, S, ed, entry.id);

    ctx.restore();
    return entry;
  }

  window.PersianLeatherArt = {
    CATALOG,
    EDITIONS,
    SUBJECTS,
    setGrainCanvas,
    renderDesignToCanvas,
    getDesign(id) {
      return CATALOG[(Math.max(1, Math.min(100, id)) - 1)];
    },
    getRandomDesignId(excludeId = null) {
      let id = Math.floor(Math.random() * CATALOG.length) + 1;
      if (excludeId && CATALOG.length > 1 && id === excludeId) {
        id = (id % CATALOG.length) + 1;
      }
      return id;
    }
  };
})();
