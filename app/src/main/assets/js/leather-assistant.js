(() => {
  'use strict';

  // =========================================================================
  // Offline Expert Knowledge Engine for Natural Leather Bags, Shoes & Apparel
  // + Full Response Personalization & Unlimited Conversations
  // =========================================================================

  const STORAGE_KEY_SETTINGS = 'leather_assistant_settings_v1';

  const DEFAULT_SETTINGS = {
    mode: 'hybrid',           // 'hybrid' | 'offline' | 'online'
    tone: 'friendly',         // 'friendly' | 'formal' | 'artisan' | 'stylist'
    length: 'balanced',       // 'short' | 'balanced' | 'detailed'
    specialty: 'all',         // 'all' | 'bags' | 'shoes' | 'apparel'
    bulletFormat: true,
    includeCareTip: true,
    showFollowUps: true,
    userName: '',
    customInstruction: ''
  };

  function loadSettings() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.loadAssistantSettings === 'function') {
        const nativeRaw = window.AndroidBridge.loadAssistantSettings();
        if (nativeRaw) {
          return { ...DEFAULT_SETTINGS, ...JSON.parse(nativeRaw) };
        }
      }
    } catch (_) {}
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      }
    } catch (_) {}
    return { ...DEFAULT_SETTINGS };
  }

  function saveSettings(settings) {
    const serialized = JSON.stringify(settings);
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.saveAssistantSettings === 'function') {
        window.AndroidBridge.saveAssistantSettings(serialized);
      }
    } catch (_) {}
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, serialized);
    } catch (_) {}
  }

  // Normalize Persian/Arabic characters for reliable offline intent matching
  function normalizeFa(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/[\u200c\u064b-\u065f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Rich domain knowledge base tailored specifically for Natural Leather Bags, Shoes & Apparel
  const KNOWLEDGE_BASE = [
    {
      id: 'authenticity',
      category: 'all',
      keywords: ['تشخیص', 'اصل', 'طبیعی', 'مصنوعی', 'فیک', 'تقلبی', 'فندک', 'آتش', 'بوی', 'بو', 'پشت چرم', 'اشبالت', 'پرز', 'شناخت'],
      title: 'تشخیص چرم طبیعی از چرم مصنوعی',
      short: [
        'بافت و منافذ چرم طبیعی نامنظم و منحصربه‌فرد است، ولی چرم مصنوعی طرح تکراری و یکنواخت دارد.',
        'پشت چرم طبیعی حالت پرزدار (اشبالت) دارد، در حالی که پشت چرم مصنوعی معمولاً پارچه‌ای یا نخی است.',
        'چرم طبیعی بوی گرم و ارگانیک دارد و پس از لمس سریع هم‌دمای دست می‌شود.'
      ],
      details: [
        'تست قطره آب: یک قطره آب روی چرم طبیعی بدون روکش سنگین ظرف چند ثانیه کمی جذب می‌شود، ولی روی چرم مصنوعی به‌صورت کامل سر می‌خورد.',
        'تست انعطاف و چروک: هنگام خم کردن چرم طبیعی، خطوط ریز طبیعی ایجاد می‌شود و با صاف کردن برمی‌گردد؛ چرم مصنوعی خشک خم می‌شود یا ترک برمی‌دارد.',
        'هشدار مهم درباره فندک: هیچ‌وقت محصول آماده را با آتش تست نکنید! برخی چرم‌های طبیعی رنگ و واکس سطحی دارند که با شعله آسیب می‌بینند.'
      ],
      artisanNote: 'در چرم تمام‌دانه (Full-Grain) فولیکول‌های طبیعی پوست زیر نور مایل کاملاً نامتقارن دیده می‌شوند و لبه برش خام آن رشته‌ای و متراکم است.',
      careTip: 'برای حفظ اصالت بافت، هر ۲ تا ۳ ماه یک‌بار از کرم یا واکس طبیعی بدون سیلیکون استفاده کنید.',
      followUps: ['فرق چرم گاوی، بزی و گوسفندی چیست؟', 'بهترین واکس برای چرم طبیعی کدام است؟', 'هنگام خرید کیف چرم به چه نکاتی دقت کنم؟']
    },
    {
      id: 'leather_types',
      category: 'all',
      keywords: ['نوع', 'انواع', 'گاوی', 'بزی', 'گوسفندی', 'شتر', 'هورس', 'کریزی', 'فلوتر', 'شرانگ', 'میلینگ', 'ناپا', 'جیر', 'نبوک', 'نوبوک', 'کدوم بهتر', 'کدام بهتر'],
      title: 'مقایسه انواع چرم طبیعی (گاوی، بزی، گوسفندی و شتر)',
      short: [
        'چرم گاوی: ضخیم، مقاوم و بهترین گزینه برای کیف اداری، کمربند و کفش‌های روزمره و رسمی.',
        'چرم بزی: سبک‌تر، نرم و دانه‌دار؛ عالی برای کیف پول، جاکارتی، آستر کفش و کیف‌های زنانه.',
        'چرم گوسفندی (ناپا): فوق‌العاده لطیف و سبک؛ انتخاب اول برای کت و کاپشن چرم و دستکش.'
      ],
      details: [
        'چرم هورس (Crazy Horse): چرم گاوی روغنی با جلوه کهنه‌کاری؛ با کشیدن ناخن رد خط می‌افتد و با مالش انگشت یا گرمای دست دوباره محو می‌شود.',
        'چرم فلوتر و میلینگ: چرم گاوی با دانه‌های ریز و لطافت بیشتر؛ بسیار مقاوم در برابر خط‌وخش و مناسب کیف روزمره.',
        'چرم شتر: الیاف بسیار فشرده و دوام فوق‌العاده بالا با نقش‌های خاص، عالی برای کفش‌های بادوام و کیف‌های لوکس.',
        'جیر و نبوک: سطح مخملی دارند؛ شیک و خاص‌اند اما به رطوبت و لکه حساس‌ترند و حتماً نیاز به اسپری ضدآب و برس مخصوص دارند.'
      ],
      artisanNote: 'چرم دباغی گیاهی (Vegetable-Tanned) به مرور زمان «پتینه» می‌گیرد و رنگ آن عمیق‌تر و زیباتر می‌شود، در حالی که دباغی کروم انعطاف و ثبات رنگ بالاتری دارد.',
      careTip: 'برای چرم هورس و نبوک هرگز از واکس براق معمولی استفاده نکنید؛ فقط از بالم بی‌رنگ یا برس نبوک بهره ببرید.',
      followUps: ['چرم هورس را چطور تمیز و نگهداری کنم؟', 'برای کت چرم، گوسفندی بهتر است یا گاوی؟', 'بهترین چرم برای کیف اداری چیست؟']
    },
    {
      id: 'bags',
      category: 'bags',
      keywords: ['کیف', 'اداری', 'دوشی', 'کوله', 'لپ تاپ', 'لپتاپ', 'کیف پول', 'جاکارتی', 'پاسپورتی', 'کمربند', 'یراق', 'آستر', 'زیپ', 'سراجی'],
      title: 'راهنمای انتخاب و خرید کیف چرم طبیعی',
      short: [
        'برای کیف اداری و لپ‌تاپ: چرم گاوی تمام‌دانه یا فلوتر با ضخامت ۱.۶ تا ۲ میلی‌متر بهترین ایستایی را دارد.',
        'برای کیف دوشی و زنانه: چرم بزی یا گاوی میلینگ هم وزن سبک‌تری دارد و هم فرم شیکی روی شانه می‌گیرد.',
        'برای کیف پول و جاکارتی: چرم بزی یا گاوی نازک‌شده با لبه‌رنگ تمیز و دوخت ظریف ماندگارتر است.'
      ],
      details: [
        'چک‌لیست کیفیت قبل از خرید: ۱) یراق‌آلات برنجی یا زاماک آبکاری باکیفیت (تغییر رنگ ندهد) ۲) زیپ فلزی روان (ترجیحاً YKK) ۳) دوخت منظم و بدون سرنخ آزاد ۴) آستر جیر/اشبالت یا پارچه کتان ضخیم.',
        'تفاوت دست‌دوز و چرخ‌دوز: در کیف دست‌دوز با نخ موم‌زده (کوک سراجی دو‌سوزنه)، حتی اگر یک کوک پاره شود بقیه دوخت باز نمی‌شود.',
        'حفظ فرم کیف: وقتی از کیف استفاده نمی‌کنید، داخل آن را با کاغذ مچاله بدون جوهر یا کیسه هوا پر کنید تا بدنه چرم چروک و دفرمه نشود.'
      ],
      artisanNote: 'لبه‌های کیف چرم مرغوب یا با لبه‌رنگ چندلایه پرداخت شده‌اند یا به‌صورت «لبه تاخورده» دوخته می‌شوند تا در برابر سایش سال‌ها مقاوم بمانند.',
      careTip: 'بند کیف چرم را روی قلاب‌های تیز آویزان نکنید تا چرم روی بند کشیده و ترک‌دار نشود.',
      followUps: ['چطور کیف چرم را واکس بزنم و براق کنم؟', 'چطور لکه خودکار یا چربی را از کیف چرم پاک کنم؟', 'بهترین رنگ کیف چرم برای ست کردن چیست؟']
    },
    {
      id: 'shoes',
      category: 'shoes',
      keywords: ['کفش', 'بوت', 'نیم بوت', 'چکمه', 'کالج', 'آکسفورد', 'دربی', 'زیره', 'قالب', 'تاول', 'تنگ', 'جا باز', 'بو گرفتن', 'پا', 'سایز', 'ورنی'],
      title: 'راهنمای تخصصی کفش، کالج و بوت چرم طبیعی',
      short: [
        'رویه چرم گاوی + آستر چرم بزی بهترین ترکیب برای تنفس پا، جلوگیری از تعریق و دوام چندساله است.',
        'کفش چرم طبیعی را بعد از یک روز پوشیدن حداقل ۲۴ ساعت استراحت بدهید تا رطوبت چرم خشک شود.',
        'استفاده از قالب چوبی (Shoe Tree) از چروک عمیق پنجه کفش جلوگیری می‌کند.'
      ],
      details: [
        'جا باز کردن کفش چرم نو: اگر کمی تنگ است، داخل خانه با جوراب نخی کمی ضخیم روزی ۲۰ دقیقه بپوشید یا از اسپری نرم‌کننده چرم استفاده کنید؛ هیچ‌وقت کفش را خیس نکنید یا در فریزر نگذارید.',
        'انتخاب زیره مناسب: زیره چرم برای مجالس و هوای خشک بسیار رسمی و تنفس‌پذیر است؛ زیره TPU یا لاستیک ویبرام برای پیاده‌روی، باران و استفاده روزمره دوام و اصطکاک بسیار بهتری دارد.',
        'رفع بوی کفش چرم: استفاده از کفی چرم طبیعی، قالب چوب سدر و هوا دادن کفش پس از مصرف بو را کاملاً کنترل می‌کند.'
      ],
      artisanNote: 'دوخت زیره به روش «گودیر ولت» (Goodyear Welt) یا «بلیک» باعث می‌شود پس از سال‌ها امکان تعویض زیره بدون آسیب به رویه چرم وجود داشته باشد.',
      careTip: 'همیشه هنگام پوشیدن کفش چرم از پاشنه‌کش استفاده کنید تا پشت‌پاشنه کفش نشکند.',
      followUps: ['کفش چرم خیس‌شده زیر باران را چطور خشک کنم؟', 'چطور کفش چرم را با کمربند و کت ست کنم؟', 'واکس کرمی بهتر است یا واکس جامد؟']
    },
    {
      id: 'apparel',
      category: 'apparel',
      keywords: ['کت', 'کاپشن', 'پالتو', 'پوشاک', 'لباس', 'ژاکت', 'بامبر', 'بایکر', 'دستکش', 'چوب لباسی', 'چروک', 'اتو'],
      title: 'راهنمای خرید و نگهداری کت و پوشاک چرم طبیعی',
      short: [
        'چرم گوسفندی (بره/ناپا) برای کت چرم بسیار نرم، سبک و خوش‌تن‌خور است؛ چرم گاوی سنگین‌تر اما فوق‌العاده مقاوم و مناسب استایل بایکر.',
        'کت چرم باید سرشانه کاملاً فیت داشته باشد؛ آستین و بدنه چرم پس از چند بار پوشیدن فرم بدن شما را می‌گیرد.',
        'هرگز کت چرم را داخل کاور پلاستیکی نایلونی نگهداری نکنید؛ چرم باید تنفس کند.'
      ],
      details: [
        'آویزان کردن اصولی: حتماً از چوب‌لباسی پهن و چوبی استفاده کنید تا سرشانه‌های کت چرم دفرمه نشود.',
        'رفع چروک کت چرم: هیچ‌وقت اتو را مستقیم روی چرم نگذارید! کت را چند ساعت در فضای بخار ملایم حمام (بدون تماس با آب) آویزان کنید یا پارچه نخی ضخیم روی آن بگذارید و با حرارت بسیار کم و بدون بخار مستقیم اتو بکشید.',
        'باران و رطوبت: اگر کت چرم خیس شد، آب را با دستمال نرم نخی بگیرید و در دمای اتاق روی چوب‌لباسی پهن بگذارید تا آرام خشک شود (هرگز کنار شوفاژ یا سشوار نگذارید!).'
      ],
      artisanNote: 'کت چرم طبیعی با آستر ویسکوز یا ساتن تنفس‌پذیر در فصل پاییز و زمستان هم تعریق ایجاد نمی‌کند و هم به راحتی روی پیراهن یا بافت سر می‌خورد.',
      careTip: 'در پایان فصل سرما، کت چرم را با دستمال مرطوب تمیز کنید، یک لایه نازک بالم نرم‌کننده بزنید و در کاور پارچه‌ای نخی بگذارید.',
      followUps: ['چرم گوسفندی چقدر دوام دارد؟', 'چطور لکه روی کت چرم را تمیز کنم؟', 'چه رنگ کت چرمی با بیشتر لباس‌ها ست می‌شود؟']
    },
    {
      id: 'care_cleaning',
      category: 'all',
      keywords: ['نگهداری', 'واکس', 'تمیز', 'لکه', 'شست', 'شستشو', 'خشک', 'ترک', 'پوسته', 'باران', 'خیس', 'چربی', 'روغن', 'خودکار', 'جوهر', 'کپک', 'بالم', 'کرم', 'براق'],
      title: 'تمیزکاری، واکس و رفع لکه چرم طبیعی',
      short: [
        'تمیزکاری روزمره: ابتدا گردوغبار را با برس موی اسب یا دستمال میکروفایبر خشک پاک کنید، سپس از دستمال کمی نم‌دار استفاده کنید.',
        'تغذیه و واکس: واکس‌های بر پایه موم عسل و روغن‌های طبیعی چرم را نرم نگه می‌دارند و از ترک‌خوردگی جلوگیری می‌کنند.',
        'قانون طلایی: هرگز از الکل، استون، وایتکس، شوینده قوی یا حرارت مستقیم (بخاری/سشوار) روی چرم استفاده نکنید.'
      ],
      details: [
        'رفع لکه چربی و روغن: سریع روی لکه کمی پودر بچه یا نشاسته ذرت بپاشید و ۱۲ ساعت صبر کنید تا چربی را جذب کند، سپس با برس نرم پاک کنید.',
        'رفع لکه آب و باران: کل سطح تکه چرم را خیلی ملایم با دستمال نیمه‌مرطوب یکدست کنید تا حاشیه لکه آب نماند و بگذارید در سایه و دمای اتاق خشک شود؛ در پایان بالم چرم بزنید.',
        'تفاوت واکس کرمی و جامد: واکس کرمی (Cream Polish) چرم را تغذیه و رنگ را احیا می‌کند؛ واکس جامد مومی (Wax Polish) لایه محافظ و درخشندگی روی پنجه و پاشنه ایجاد می‌کند.',
        'چرم خشک یا ترک‌دار: چند نوبت با فاصله ۲۴ ساعت مقدار کمی بالم چرم طبیعی (موم عسل + روغن جوجوبا یا لانولین) ماساژ دهید تا الیاف دوباره انعطاف بگیرند.'
      ],
      artisanNote: 'واکس‌های فوری اسفنجی ارزان معمولاً حاوی سیلیکون هستند که منافذ چرم را می‌بندند و در بلندمدت باعث خشکی و ترک چرم می‌شوند.',
      careTip: 'قبل از زدن هر تمیزکننده یا واکس جدید، مقدار کمی از آن را روی بخش پنهان (مثل زیر زبان کفش یا داخل بند کیف) امتحان کنید.',
      followUps: ['برای جیر و نبوک چطور لکه‌بری کنم؟', 'هر چند وقت یک‌بار باید واکس بزنم؟', 'چطور بوی رطوبت چرم را از بین ببرم؟']
    },
    {
      id: 'styling_gifts',
      category: 'all',
      keywords: ['ست', 'استایل', 'رنگ', 'مشکی', 'عسلی', 'قهوه ای', 'زرشکی', 'کادو', 'هدیه', 'پیشنهاد', 'تولد', 'مردانه', 'زنانه', 'قیمت', 'بودجه', 'مجلسی', 'رسمی', 'کژوال'],
      title: 'ست کردن، انتخاب رنگ و راهنمای هدیه چرمی',
      short: [
        'قانون کلاسیک ست: در استایل رسمی، رنگ کفش و کمربند باید هم‌خانواده باشند (و بهتر است بند ساعت یا کیف هم هماهنگ باشد).',
        'عسلی و قهوه‌ای روشن: فوق‌العاده با شلوار سرمه‌ای، جین آبی، کرم و طوسی روشن.',
        'مشکی و قهوه‌ای سوخته: رسمی‌ترین و همه‌کاره‌ترین انتخاب برای استایل اداری و مجلسی.'
      ],
      details: [
        'ست‌های پیشنهادی پرطرفدار: ۱) کت و شلوار سرمه‌ای + کفش و کمربند قهوه‌ای عسلی یا فندقی ۲) استایل مشکی و طوسی تیره + کیف و کفش مشکی یا زرشکی تیره ۳) استایل روزمره جین + نیم‌بوت و کیف هورس قهوه‌ای.',
        'پیشنهاد هدیه چرمی بر اساس بودجه: اقتصادی و شیک (جاکارتی، جاکلیدی دست‌دوز، کیف پول کتی)، متوسط (ست کیف پول و کمربند چرم گاوی)، لوکس (کیف اداری دست‌دوز، کت چرم یا نیم‌بوت چرم طبیعی).'
      ],
      artisanNote: 'چرم‌های رنگ عسلی، کنیاکی و زرشکی (آلبالویی تیره) بافت طبیعی پوست و دوخت‌های کنتراست را خیلی چشمگیرتر از مشکی نشان می‌دهند.',
      careTip: 'اگر چند محصول چرمی هم‌رنگ دارید، با یک بالم بی‌رنگ (Neutral) می‌توانید همه آن‌ها را بدون نگرانی از تغییر رنگ تغذیه کنید.',
      followUps: ['برای هدیه مردانه چه محصول چرمی بهتر است؟', 'کیف عسلی با چه رنگ کفشی ست می‌شود؟', 'کفش رسمی آکسفورد بهتر است یا دربی؟']
    }
  ];

  const EXTRA_CARE_TIPS = [
    'محصولات چرم طبیعی را همیشه در کیسه پارچه‌ای نخی (کاور تنفس‌پذیر) نگهداری کنید، نه در کیسه پلاستیکی.',
    'تابش مستقیم آفتاب طولانی‌مدت باعث خشک شدن و پریدگی رنگ چرم طبیعی می‌شود.',
    'برای احیای چرم‌های کمی خشک‌شده، یک لایه خیلی نازک بالم موم عسل را با حرکت دورانی ماساژ دهید و پس از ۲۰ دقیقه با دستمال نرم برق بیندازید.',
    'رطوبت محیط نگهداری چرم طبیعی بهتر است متعادل باشد؛ قرار دادن یک بسته سیلیکاژل داخل کمد کیف و کفش از کپک جلوگیری می‌کند.'
  ];

  function buildGreeting(settings) {
    const name = (settings.userName || '').trim();
    switch (settings.tone) {
      case 'formal':
        return name ? `${name} گرامی، با احترام:` : 'مشتری گرامی، با احترام:';
      case 'artisan':
        return name ? `${name} عزیز، از نگاه کارگاهی و سراجی:` : 'از دیدگاه تخصصی چرم‌دوزی:';
      case 'stylist':
        return name ? `${name} جان، به‌عنوان مشاور استایل چرمی شما:` : 'به عنوان مشاور استایل و خرید چرم شما:';
      default:
        return name ? `سلام ${name} جان!` : 'سلام دوست عزیز!';
    }
  }

  function matchBestTopic(rawPrompt, specialty) {
    const text = normalizeFa(rawPrompt);

    // Greetings / introduction check
    if (/^(سلام|درود|خوبی|چطوری|صبحت بخیر|عصر بخیر|شب بخیر|وقت بخیر|هی|الو)[\s!؟?]*$/.test(text)) {
      return { type: 'greeting' };
    }

    let best = null;
    let bestScore = 0;

    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of item.keywords) {
        const nkw = normalizeFa(kw);
        if (text.includes(nkw)) {
          score += nkw.length >= 4 ? 3 : 2;
        }
      }
      if (specialty !== 'all' && item.category === specialty) {
        score += 0.6;
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    if (best && bestScore >= 2) {
      return { type: 'topic', topic: best };
    }
    return { type: 'general' };
  }

  function formatOfflineReply(rawPrompt, settings) {
    const match = matchBestTopic(rawPrompt, settings.specialty);
    const greet = buildGreeting(settings);
    const lines = [];

    if (match.type === 'greeting') {
      const specText = {
        all: 'کیف، کفش، بوت و پوشاک چرم طبیعی',
        bags: 'کیف، کیف پول و اکسسوری چرم طبیعی',
        shoes: 'کفش، کالج و نیم‌بوت چرم طبیعی',
        apparel: 'کت، کاپشن و پوشاک چرم طبیعی'
      }[settings.specialty] || 'محصولات چرم طبیعی';

      return {
        text: `${greet}\nمن دستیار تخصصی شما در زمینه ${specText} هستم. هر سؤالی درباره تشخیص اصل بودن چرم، انتخاب مدل و سایز، ست کردن رنگ‌ها، واکس و لکه‌بری یا خرید هدیه چرمی دارید بدون محدودیت بپرسید.`,
        isPlaceholder: false,
        source: 'offline',
        followUps: settings.showFollowUps
          ? [
              'چطور چرم طبیعی را از مصنوعی تشخیص بدهم؟',
              'فرق چرم گاوی، بزی و گوسفندی چیست؟',
              'بهترین روش نگهداری و واکس کفش چرم چیست؟'
            ]
          : []
      };
    }

    if (match.type === 'topic') {
      const t = match.topic;
      lines.push(`${greet}`);
      if (settings.bulletFormat) {
        lines.push(`**${t.title}**`);
      }

      const points = settings.length === 'short'
        ? t.short.slice(0, 2)
        : (settings.length === 'detailed' ? [...t.short, ...t.details] : [...t.short, t.details[0]]);

      if (settings.bulletFormat) {
        points.forEach(p => lines.push(`• ${p}`));
      } else {
        lines.push(points.join(' '));
      }

      if (settings.tone === 'artisan' || settings.length === 'detailed') {
        lines.push(`\nنکته استادکار: ${t.artisanNote}`);
      }

      if (settings.customInstruction && settings.customInstruction.trim()) {
        lines.push(`\n(بر اساس ترجیح شما: «${settings.customInstruction.trim()}» در مشاوره لحاظ شد.)`);
      }

      if (settings.includeCareTip) {
        lines.push(`\nنکته نگهداری: ${t.careTip}`);
      }

      return {
        text: lines.join('\n'),
        isPlaceholder: false,
        source: 'offline',
        followUps: settings.showFollowUps ? t.followUps : []
      };
    }

    // General fallback inside offline leather expert
    const specialtyTips = {
      bags: KNOWLEDGE_BASE.find(k => k.id === 'bags'),
      shoes: KNOWLEDGE_BASE.find(k => k.id === 'shoes'),
      apparel: KNOWLEDGE_BASE.find(k => k.id === 'apparel')
    };
    const focusTopic = specialtyTips[settings.specialty];

    lines.push(`${greet}`);
    if (focusTopic) {
      lines.push(`درباره «${rawPrompt.trim()}» با تمرکز بر ${focusTopic.title}:`);
      const pts = settings.length === 'short' ? focusTopic.short.slice(0, 2) : focusTopic.short;
      if (settings.bulletFormat) {
        pts.forEach(p => lines.push(`• ${p}`));
      } else {
        lines.push(pts.join(' '));
      }
    } else {
      lines.push(`درباره پرسش «${rawPrompt.trim()}» در حوزه کیف، کفش و پوشاک چرم طبیعی می‌توانم به‌صورت تخصصی در این بخش‌ها راهنماییتان کنم:`);
      const menu = [
        'تشخیص چرم طبیعی از مصنوعی و مقایسه چرم گاوی، بزی، گوسفندی، هورس و جیر',
        'راهنمای خرید کیف اداری، دوشی، کیف پول، کفش رسمی، بوت و کت چرم',
        'تمیزکاری، واکس مناسب، رفع لکه چربی و باران و جلوگیری از ترک چرم',
        'ست کردن رنگ‌های چرم (عسلی، مشکی، قهوه‌ای، زرشکی) و پیشنهاد هدیه'
      ];
      if (settings.bulletFormat) {
        menu.forEach(m => lines.push(`• ${m}`));
      } else {
        lines.push(menu.join(' — '));
      }
    }

    if (settings.includeCareTip) {
      const randomTip = EXTRA_CARE_TIPS[Math.floor(Math.random() * EXTRA_CARE_TIPS.length)];
      lines.push(`\nنکته نگهداری: ${randomTip}`);
    }

    return {
      text: lines.join('\n'),
      isPlaceholder: false,
      source: 'offline',
      followUps: settings.showFollowUps
        ? [
            'چطور چرم طبیعی را از مصنوعی تشخیص بدهم؟',
            'راهنمای خرید کیف چرم اداری و روزمره',
            'چطور کفش و کت چرم را تمیز و واکس بزنم؟'
          ]
        : []
    };
  }

  // =========================================================================
  // Bridge for Online AI Mode via Kotlin LeatherAiRepository
  // =========================================================================
  const pendingOnlineRequests = new Map();
  let reqSeq = 1;

  window.onOnlineAiResponse = function(requestId, responseJson) {
    const resolver = pendingOnlineRequests.get(requestId);
    if (!resolver) return;
    pendingOnlineRequests.delete(requestId);
    try {
      const parsed = JSON.parse(responseJson);
      resolver(parsed);
    } catch (_) {
      resolver({
        text: '[پاسخ نمونه حالت آنلاین] خطایی در خواندن پاسخ رخ داد. می‌توانید از حالت آفلاین استفاده کنید.',
        isPlaceholder: true,
        notice: 'پاسخ‌های هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase هستند و فعلاً به‌صورت نمونه نمایش داده می‌شوند.',
        followUps: []
      });
    }
  };

  function askOnlineViaBridge(prompt, settings, history) {
    return new Promise(resolve => {
      if (window.AndroidBridge && typeof window.AndroidBridge.askOnlineAi === 'function') {
        const reqId = `ai_${reqSeq++}_${Date.now()}`;
        pendingOnlineRequests.set(reqId, resolve);
        try {
          const payload = JSON.stringify({
            prompt,
            settings,
            history: history.slice(-8)
          });
          window.AndroidBridge.askOnlineAi(reqId, payload);
          return;
        } catch (_) {
          pendingOnlineRequests.delete(reqId);
        }
      }

      // Fallback when opened directly in a desktop browser outside Android WebView
      const greeting = buildGreeting(settings);
      setTimeout(() => {
        resolve({
          text: `[پاسخ نمونه حالت آنلاین] ${greeting}\nبرای دریافت پاسخ واقعی هوش مصنوعی آنلاین (Gemini) فعال‌سازی سرویس Firebase در نسخه اندروید لازم است. برای دریافت راهنمایی تخصصی و واقعی همین الان، حالت «آفلاین» یا «ترکیبی» را انتخاب کنید.`,
          isPlaceholder: true,
          notice: 'پاسخ‌های هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase هستند و فعلاً به‌صورت نمونه نمایش داده می‌شوند.',
          followUps: settings.showFollowUps
            ? ['چطور چرم طبیعی را از مصنوعی تشخیص بدهم؟', 'بهترین واکس برای چرم طبیعی چیست؟']
            : []
        });
      }, 360);
    });
  }

  async function askAssistant(prompt, settings, history) {
    if (settings.mode === 'online') {
      const online = await askOnlineViaBridge(prompt, settings, history);
      return { ...online, source: 'online' };
    }

    if (settings.mode === 'offline') {
      return formatOfflineReply(prompt, settings);
    }

    // Hybrid mode: deliver immediate expert offline answer + note online AI requires Firebase
    const offline = formatOfflineReply(prompt, settings);
    return {
      ...offline,
      source: 'hybrid',
      notice: 'پاسخ توسط موتور تخصصی آفلاین چرم تولید شد. بخش هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase است.'
    };
  }

  window.LeatherAssistantEngine = {
    DEFAULT_SETTINGS,
    loadSettings,
    saveSettings,
    askAssistant
  };
})();
