(() => {
  'use strict';

  function createAssistantController(config) {
    const Engine = window.LeatherAssistantEngine;
    const { showToast } = config;

    let settings = Engine.loadSettings();
    let history = [];
    let busy = false;

    // Main chat elements
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const clearChatBtn = document.getElementById('clearChatBtn');
    const openAssistantSettingsBtn = document.getElementById('openAssistantSettingsBtn');
    const modeBadgePill = document.getElementById('assistantModeBadge');
    const modeBadgeText = document.getElementById('assistantModeBadgeText');
    const profileSummaryEl = document.getElementById('assistantProfileSummary');
    const firebaseNoticeBanner = document.getElementById('firebaseNoticeBanner');
    const firebaseNoticeText = document.getElementById('firebaseNoticeText');

    // Settings sheet elements
    const sheet = document.getElementById('assistantSettingsSheet');
    const closeSheetBtn = document.getElementById('closeAssistantSettingsBtn');
    const saveSettingsBtn = document.getElementById('saveAssistantSettingsBtn');
    const resetSettingsBtn = document.getElementById('resetAssistantSettingsBtn');

    const modeOptions = document.getElementById('asstModeOptions');
    const toneOptions = document.getElementById('asstToneOptions');
    const lengthOptions = document.getElementById('asstLengthOptions');
    const specialtyOptions = document.getElementById('asstSpecialtyOptions');

    const toggleBullets = document.getElementById('asstToggleBullets');
    const toggleCareTip = document.getElementById('asstToggleCareTip');
    const toggleFollowUps = document.getElementById('asstToggleFollowUps');
    const userNameInput = document.getElementById('asstUserNameInput');
    const customInstrInput = document.getElementById('asstCustomInstructionInput');

    const LABELS = {
      mode: {
        hybrid: 'حالت ترکیبی (آفلاین + آنلاین)',
        offline: 'فقط آفلاین تخصصی',
        online: 'آنلاین هوش مصنوعی (نمونه)'
      },
      tone: {
        friendly: 'صمیمی',
        formal: 'رسمی',
        artisan: 'استادکار چرم',
        stylist: 'مشاور استایل'
      },
      length: {
        short: 'کوتاه',
        balanced: 'متعادل',
        detailed: 'کامل'
      },
      specialty: {
        all: 'کیف، کفش و پوشاک',
        bags: 'کیف و اکسسوری',
        shoes: 'کفش و بوت',
        apparel: 'کت و پوشاک'
      }
    };

    const STARTER_PROMPTS = [
      'چطور چرم طبیعی را از مصنوعی تشخیص بدهم؟',
      'تفاوت چرم گاوی، بزی و گوسفندی چیست؟',
      'بهترین واکس و روش رفع لکه روی چرم طبیعی',
      'راهنمای خرید کت و کاپشن چرم طبیعی',
      'چطور کفش، کمربند و کیف چرم را ست کنم؟'
    ];

    // Safe text formatter (no innerHTML injection; parses **bold** and line breaks safely)
    function renderFormattedBody(container, text) {
      const lines = String(text || '').split('\n');
      for (const line of lines) {
        if (!line.trim()) continue;
        const p = document.createElement('p');
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        for (const part of parts) {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            const strong = document.createElement('strong');
            strong.textContent = part.slice(2, -2);
            p.appendChild(strong);
          } else if (part) {
            p.appendChild(document.createTextNode(part));
          }
        }
        container.appendChild(p);
      }
    }

    function updateStatusUI() {
      modeBadgeText.textContent = LABELS.mode[settings.mode] || LABELS.mode.hybrid;
      modeBadgePill.classList.toggle('mode-online', settings.mode === 'online');

      const nameTag = settings.userName.trim() ? `مخاطب: ${settings.userName.trim()} • ` : '';
      profileSummaryEl.textContent =
        `${nameTag}لحن ${LABELS.tone[settings.tone]} • ${LABELS.length[settings.length]} • ${LABELS.specialty[settings.specialty]}`;

      if (settings.mode === 'offline') {
        firebaseNoticeBanner.classList.add('hidden');
      } else if (settings.mode === 'online') {
        firebaseNoticeBanner.classList.remove('hidden');
        firebaseNoticeText.textContent =
          'حالت هوش مصنوعی آنلاین (Gemini) نیازمند فعال‌سازی Firebase است و فعلاً پاسخ نمونه نمایش می‌دهد. برای مشاوره واقعی و فوری، حالت «آفلاین» یا «ترکیبی» را انتخاب کنید.';
      } else {
        firebaseNoticeBanner.classList.remove('hidden');
        firebaseNoticeText.textContent =
          'حالت ترکیبی فعال است: موتور تخصصی آفلاین چرم طبیعی بدون محدودیت پاسخ می‌دهد. بخش آنلاین (Gemini) برای فعال شدن نیازمند اتصال Firebase است.';
      }
    }

    function syncSettingsSheetUI() {
      modeOptions.querySelectorAll('.opt-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.val === settings.mode);
      });
      toneOptions.querySelectorAll('.opt-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.val === settings.tone);
      });
      lengthOptions.querySelectorAll('.opt-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.val === settings.length);
      });
      specialtyOptions.querySelectorAll('.opt-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.val === settings.specialty);
      });

      toggleBullets.checked = !!settings.bulletFormat;
      toggleCareTip.checked = !!settings.includeCareTip;
      toggleFollowUps.checked = !!settings.showFollowUps;
      userNameInput.value = settings.userName || '';
      customInstrInput.value = settings.customInstruction || '';
    }

    function scrollToBottom() {
      requestAnimationFrame(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
      });
    }

    function appendUserBubble(text) {
      const wrap = document.createElement('div');
      wrap.className = 'chat-msg user';

      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      const body = document.createElement('div');
      body.className = 'chat-bubble-body';
      renderFormattedBody(body, text);
      bubble.appendChild(body);
      wrap.appendChild(bubble);

      chatMessages.appendChild(wrap);
      scrollToBottom();
    }

    function appendAssistantBubble(reply, customChips) {
      const wrap = document.createElement('div');
      wrap.className = 'chat-msg assistant';

      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';

      const meta = document.createElement('div');
      meta.className = 'chat-bubble-meta';

      const titleSpan = document.createElement('span');
      titleSpan.textContent = 'دستیار تخصصی چرم طبیعی';

      const tagSpan = document.createElement('span');
      tagSpan.className = 'source-tag' + (reply.isPlaceholder ? ' sample' : '');
      if (reply.isPlaceholder) {
        tagSpan.textContent = 'نمونه آنلاین';
      } else if (reply.source === 'hybrid') {
        tagSpan.textContent = 'آفلاین تخصصی • ترکیبی';
      } else {
        tagSpan.textContent = 'آفلاین تخصصی';
      }

      meta.appendChild(titleSpan);
      meta.appendChild(tagSpan);
      bubble.appendChild(meta);

      const body = document.createElement('div');
      body.className = 'chat-bubble-body';
      renderFormattedBody(body, reply.text);
      bubble.appendChild(body);

      if (reply.notice) {
        const noticeEl = document.createElement('div');
        noticeEl.className = 'chat-msg-notice';
        noticeEl.textContent = reply.notice;
        bubble.appendChild(noticeEl);
      }

      wrap.appendChild(bubble);

      const chips = customChips || reply.followUps || [];
      if (chips.length > 0) {
        const chipWrap = document.createElement('div');
        chipWrap.className = 'chip-wrap';
        for (const q of chips) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'prompt-chip';
          btn.textContent = q;
          btn.addEventListener('click', () => handleSend(q));
          chipWrap.appendChild(btn);
        }
        wrap.appendChild(chipWrap);
      }

      chatMessages.appendChild(wrap);
      scrollToBottom();
    }

    function appendTypingIndicator() {
      const wrap = document.createElement('div');
      wrap.className = 'chat-msg assistant';
      wrap.id = 'assistantTypingWrap';

      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';

      const row = document.createElement('div');
      row.className = 'typing-bubble';

      const label = document.createElement('span');
      label.textContent = 'در حال آماده‌سازی پاسخ';

      const dots = document.createElement('span');
      dots.className = 'typing-dots';
      dots.innerHTML = '<span></span><span></span><span></span>';

      row.appendChild(label);
      row.appendChild(dots);
      bubble.appendChild(row);
      wrap.appendChild(bubble);
      chatMessages.appendChild(wrap);
      scrollToBottom();
      return wrap;
    }

    function renderWelcomeMessage() {
      chatMessages.innerHTML = '';
      history = [];
      const namePart = settings.userName.trim() ? ` ${settings.userName.trim()} عزیز` : '';
      appendAssistantBubble(
        {
          text:
            `سلام${namePart}! به دستیار تخصصی کیف، کفش و پوشاک چرم طبیعی خوش آمدید.\n` +
            `می‌توانید بدون محدودیت درباره **تشخیص چرم طبیعی**، **مقایسه چرم گاوی، بزی و گوسفندی**، **راهنمای خرید کیف و کت و کفش**، **واکس و رفع لکه** و **ست کردن رنگ‌ها** سؤال بپرسید.\n` +
            `از دکمه «تنظیمات پاسخ» بالا می‌توانید لحن، اندازه پاسخ، حوزه تمرکز و دستورالعمل دلخواه خود را تنظیم کنید.`,
          isPlaceholder: false,
          source: settings.mode === 'offline' ? 'offline' : 'hybrid',
          followUps: []
        },
        STARTER_PROMPTS
      );
    }

    async function handleSend(overrideText) {
      if (busy) return;
      const raw = typeof overrideText === 'string' ? overrideText : chatInput.value;
      const prompt = String(raw || '').trim();
      if (!prompt) return;

      chatInput.value = '';
      chatInput.style.height = 'auto';

      appendUserBubble(prompt);
      history.push({ role: 'user', text: prompt });

      busy = true;
      chatSendBtn.disabled = true;
      const typingEl = appendTypingIndicator();

      try {
        const reply = await Engine.askAssistant(prompt, settings, history);
        typingEl.remove();
        appendAssistantBubble(reply);
        history.push({ role: 'assistant', text: reply.text });
      } catch (_) {
        typingEl.remove();
        appendAssistantBubble({
          text: 'متأسفانه در پردازش پاسخ مشکلی پیش آمد. لطفاً دوباره پیام خود را ارسال کنید.',
          isPlaceholder: false,
          source: 'offline',
          followUps: []
        });
      } finally {
        busy = false;
        chatSendBtn.disabled = false;
      }
    }

    // Bind option grids inside Assistant Settings sheet (auto-save & live status sync)
    function bindOptionGroup(container, key) {
      container.addEventListener('click', e => {
        const btn = e.target.closest('.opt-btn');
        if (!btn) return;
        settings[key] = btn.dataset.val;
        container.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        Engine.saveSettings(settings);
        updateStatusUI();
      });
    }

    bindOptionGroup(modeOptions, 'mode');
    bindOptionGroup(toneOptions, 'tone');
    bindOptionGroup(lengthOptions, 'length');
    bindOptionGroup(specialtyOptions, 'specialty');

    [toggleBullets, toggleCareTip, toggleFollowUps].forEach(el => {
      el.addEventListener('change', () => {
        settings.bulletFormat = toggleBullets.checked;
        settings.includeCareTip = toggleCareTip.checked;
        settings.showFollowUps = toggleFollowUps.checked;
        Engine.saveSettings(settings);
        updateStatusUI();
      });
    });

    function openSettings() {
      syncSettingsSheetUI();
      sheet.classList.add('open');
    }

    function closeSettings() {
      sheet.classList.remove('open');
    }

    function isSettingsOpen() {
      return sheet.classList.contains('open');
    }

    function commitSettings() {
      settings.bulletFormat = toggleBullets.checked;
      settings.includeCareTip = toggleCareTip.checked;
      settings.showFollowUps = toggleFollowUps.checked;
      settings.userName = userNameInput.value.trim();
      settings.customInstruction = customInstrInput.value.trim();
      Engine.saveSettings(settings);
      updateStatusUI();
      closeSettings();
      showToast('تنظیمات دستیار چرم ذخیره شد');
    }

    openAssistantSettingsBtn.addEventListener('click', openSettings);
    closeSheetBtn.addEventListener('click', closeSettings);
    sheet.addEventListener('click', e => {
      if (e.target === sheet) closeSettings();
    });
    saveSettingsBtn.addEventListener('click', commitSettings);

    resetSettingsBtn.addEventListener('click', () => {
      settings = { ...Engine.DEFAULT_SETTINGS };
      Engine.saveSettings(settings);
      syncSettingsSheetUI();
      updateStatusUI();
      showToast('تنظیمات به حالت پیش‌فرض برگشت');
    });

    clearChatBtn.addEventListener('click', () => {
      renderWelcomeMessage();
      showToast('گفتگوی جدید شروع شد');
    });

    chatSendBtn.addEventListener('click', () => handleSend());

    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = `${Math.min(chatInput.scrollHeight, 110)}px`;
    });

    // Initialize
    updateStatusUI();
    syncSettingsSheetUI();
    renderWelcomeMessage();

    return {
      openSettings,
      closeSettings,
      isSettingsOpen,
      getSettings: () => ({ ...settings })
    };
  }

  window.LeatherAssistantUI = { createAssistantController };
})();
