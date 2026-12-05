(() => {
  'use strict';

  // =========================================================================
  // 20 Iconic Iranian Historical & Recreational Landmarks (100% Offline Photos)
  // =========================================================================
  const CATALOG = [
    // Historical Landmarks (12)
    { id: 1, key: 'persepolis', title: 'تخت جمشید', city: 'شیراز', category: 'historical', subtitle: 'میراث جهانی هخامنشی', src: './images/persepolis.jpg' },
    { id: 2, key: 'azadi', title: 'برج آزادی', city: 'تهران', category: 'historical', subtitle: 'نماد معماری پایتخت', src: './images/azadi.jpg' },
    { id: 3, key: 'naqshejahan', title: 'میدان نقش جهان', city: 'اصفهان', category: 'historical', subtitle: 'مسجد شاه و حوض فیروزه‌ای', src: './images/naqshejahan.jpg' },
    { id: 4, key: 'siosepol', title: 'سی‌وسه‌پل', city: 'اصفهان', category: 'historical', subtitle: 'پل تاریخی زاینده‌رود', src: './images/siosepol.jpg' },
    { id: 5, key: 'nasiralmulk', title: 'مسجد نصیرالملک', city: 'شیراز', category: 'historical', subtitle: 'مسجد صورتی و شیشه‌های رنگی', src: './images/nasiralmulk.jpg' },
    { id: 6, key: 'hafezieh', title: 'حافظیه', city: 'شیراز', category: 'historical', subtitle: 'آرامگاه لسان‌الغیب حافظ', src: './images/hafezieh.jpg' },
    { id: 7, key: 'golestan', title: 'کاخ گلستان', city: 'تهران', category: 'historical', subtitle: 'شمس‌العماره و کاشی‌کاری قاجار', src: './images/golestan.jpg' },
    { id: 8, key: 'cyrus', title: 'آرامگاه کورش بزرگ', city: 'پاسارگاد', category: 'historical', subtitle: 'بنای کهن دشت مرغاب', src: './images/cyrus.jpg' },
    { id: 9, key: 'fingarden', title: 'باغ فین', city: 'کاشان', category: 'historical', subtitle: 'باغ ایرانی و فواره‌های فیروزه‌ای', src: './images/fingarden.jpg' },
    { id: 10, key: 'yazd', title: 'بادگیرهای تاریخی یزد', city: 'یزد', category: 'historical', subtitle: 'بافت خشتی و مسجد جامع', src: './images/yazd.jpg' },
    { id: 11, key: 'argbam', title: 'ارگ تاریخی بم', city: 'کرمان', category: 'historical', subtitle: 'بزرگ‌ترین بنای خشتی جهان', src: './images/argbam.jpg' },
    { id: 12, key: 'eram', title: 'باغ ارم', city: 'شیراز', category: 'historical', subtitle: 'عمارت قاجاری و سروهای شیراز', src: './images/eram.jpg' },

    // Recreational, Modern & Natural Wonders (8)
    { id: 13, key: 'tabiat', title: 'پل طبیعت', city: 'تهران', category: 'recreational', subtitle: 'پل پیاده‌راه بوستان آب و آتش', src: './images/tabiat.jpg' },
    { id: 14, key: 'milad', title: 'برج میلاد', city: 'تهران', category: 'recreational', subtitle: 'چشم‌انداز تهران و رشته‌کوه البرز', src: './images/milad.jpg' },
    { id: 15, key: 'masouleh', title: 'روستای پلکانی ماسوله', city: 'گیلان', category: 'recreational', subtitle: 'کوهستان مه‌آلود و جنگل‌های شمال', src: './images/masouleh.jpg' },
    { id: 16, key: 'abyaneh', title: 'روستای سرخ ابیانه', city: 'اصفهان', category: 'recreational', subtitle: 'معماری پلکانی سرخ‌رنگ', src: './images/abyaneh.jpg' },
    { id: 17, key: 'kish', title: 'کشتی یونانی کیش', city: 'جزیره کیش', category: 'recreational', subtitle: 'غروب طلایی ساحل خلیج فارس', src: './images/kish.jpg' },
    { id: 18, key: 'hormuz', title: 'ساحل سرخ هرمز', city: 'جزیره هرمز', category: 'recreational', subtitle: 'صخره‌های رنگین‌کمان و خلیج فارس', src: './images/hormuz.jpg' },
    { id: 19, key: 'damavand', title: 'قله دماوند و دشت لار', city: 'مازندران', category: 'recreational', subtitle: 'بام ایران و دشت شقایق', src: './images/damavand.jpg' },
    { id: 20, key: 'badabsurt', title: 'چشمه‌های باداب سورت', city: 'مازندران', category: 'recreational', subtitle: 'تراس‌های پلکانی آب معدنی', src: './images/badabsurt.jpg' }
  ].map(item => ({
    ...item,
    fullTitle: `${item.title} (${item.city})`
  }));

  const imageCache = new Map();

  function loadImage(src) {
    if (imageCache.has(src)) {
      return imageCache.get(src);
    }
    const promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    imageCache.set(src, promise);
    return promise;
  }

  function drawLuxuryPhotoFrame(ctx, S) {
    ctx.save();
    // Subtle warm leather vignette only at extreme corners
    const vig = ctx.createRadialGradient(S * 0.5, S * 0.5, S * 0.36, S * 0.5, S * 0.5, S * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(20, 9, 4, 0.28)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, S, S);

    // Delicate antique-gold stitched hairline frame inside edge
    const pad = Math.round(S * 0.018);
    ctx.strokeStyle = 'rgba(244, 208, 134, 0.52)';
    ctx.lineWidth = Math.max(1.5, S * 0.0032);
    ctx.strokeRect(pad, pad, S - pad * 2, S - pad * 2);
    ctx.restore();
  }

  function drawLoadingPlaceholder(ctx, S, entry) {
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, '#462313');
    g.addColorStop(1, '#1F0F08');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    ctx.fillStyle = 'rgba(242, 211, 145, 0.85)';
    ctx.font = `700 ${Math.round(S * 0.048)}px Vazirmatn, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(entry.title, S * 0.5, S * 0.5);
  }

  let activeRenderToken = 0;

  function renderDesignToCanvas(canvas, designId, onReady) {
    const token = ++activeRenderToken;
    const entry = CATALOG[Math.max(1, Math.min(CATALOG.length, designId)) - 1];
    const S = canvas.width;
    const ctx = canvas.getContext('2d');

    drawLoadingPlaceholder(ctx, S, entry);

    loadImage(entry.src).then(img => {
      if (token !== activeRenderToken) return;
      // Cover-fit crisp photograph onto square canvas
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const side = Math.min(iw, ih);
      const sx = (iw - side) * 0.5;
      const sy = (ih - side) * 0.5;

      ctx.clearRect(0, 0, S, S);
      ctx.drawImage(img, sx, sy, side, side, 0, 0, S, S);
      drawLuxuryPhotoFrame(ctx, S);
      if (typeof onReady === 'function') onReady(entry);
    }).catch(() => {});

    return entry;
  }

  window.PersianLeatherArt = {
    CATALOG,
    setGrainCanvas() {},
    renderDesignToCanvas,
    getDesign(id) {
      return CATALOG[Math.max(1, Math.min(CATALOG.length, id)) - 1];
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
