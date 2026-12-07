(() => {
  const SESSION_KEY = 'ts-chat-session-id';
  const SESSION_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

  const makeSessionId = () => {
    const raw = window.crypto?.randomUUID?.() || `ts_${Math.random().toString(36).slice(2, 12)}_${Date.now().toString(36)}`;
    return raw.slice(0, 64);
  };

  const getSessionId = () => {
    try {
      const current = sessionStorage.getItem(SESSION_KEY);
      if (current && SESSION_PATTERN.test(current)) return current;
      const next = makeSessionId();
      sessionStorage.setItem(SESSION_KEY, next);
      return next;
    } catch {
      return makeSessionId();
    }
  };

  const saveSessionId = (value) => {
    if (typeof value !== 'string' || !SESSION_PATTERN.test(value)) return;
    try {
      sessionStorage.setItem(SESSION_KEY, value);
    } catch {
      // The current page session still works if browser storage is unavailable.
    }
  };

  const extractReply = (data) => {
    if (Array.isArray(data)) return extractReply(data[0]);
    if (typeof data === 'string') return data.trim();
    if (!data || typeof data !== 'object') return '';
    const nested = Array.isArray(data.data) ? data.data[0] : data.data;
    const value = data.reply ?? data.output ?? data.text ?? data.response ?? data.message ?? data.answer ??
      (nested && (nested.reply ?? nested.output ?? nested.text ?? nested.response ?? nested.message));
    return typeof value === 'string' ? value.trim() : '';
  };

  document.querySelectorAll('[data-chat-root]').forEach((root) => {
    if (root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    const launcher = root.querySelector('[data-chat-launcher]');
    const panel = root.querySelector('[data-chat-panel]');
    const closeButton = root.querySelector('[data-chat-close]');
    const messages = root.querySelector('[data-chat-messages]');
    const form = root.querySelector('[data-chat-form]');
    const input = root.querySelector('[data-chat-input]');
    const sendButton = form?.querySelector('button[type="submit"]');
    const quickReplies = root.querySelector('[data-chat-quick]');
    const email = root.dataset.email || 'info@technsyntax.site';
    const whatsapp = root.dataset.whatsappHref || '';
    let busy = false;

    const addMessage = (text, role = 'assistant') => {
      if (!messages) return null;
      const bubble = document.createElement('div');
      bubble.className = `ts-chat-message${role === 'user' ? ' ts-chat-message--user' : role === 'typing' ? ' ts-chat-message--typing' : ''}`;
      bubble.textContent = text;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
      return bubble;
    };

    const addContactOptions = () => {
      if (!messages) return;
      const links = document.createElement('div');
      links.className = 'ts-chat-links';
      const emailLink = document.createElement('a');
      emailLink.href = `mailto:${email}`;
      emailLink.textContent = 'Email the team';
      links.appendChild(emailLink);
      if (whatsapp) {
        const whatsappLink = document.createElement('a');
        whatsappLink.href = whatsapp;
        whatsappLink.target = '_blank';
        whatsappLink.rel = 'noopener noreferrer';
        whatsappLink.textContent = 'Message on WhatsApp';
        links.appendChild(whatsappLink);
      }
      messages.appendChild(links);
      messages.scrollTop = messages.scrollHeight;
    };

    const setQuickReplies = (items) => {
      if (!quickReplies || !Array.isArray(items) || items.length === 0) return;
      quickReplies.replaceChildren();
      items.slice(0, 3).forEach((label) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.quickReply = String(label).slice(0, 80);
        button.className = 'rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)] cursor-pointer';
        button.textContent = button.dataset.quickReply;
        quickReplies.appendChild(button);
      });
      quickReplies.hidden = false;
    };

    const setBusy = (value) => {
      busy = value;
      if (input) input.disabled = value;
      if (sendButton) sendButton.disabled = value;
      if (sendButton) sendButton.setAttribute('aria-busy', String(value));
    };

    const sendMessage = async (text) => {
      const message = String(text || '').trim().slice(0, 800);
      if (!message || busy || !input) return;

      addMessage(message, 'user');
      input.value = '';
      if (quickReplies) quickReplies.hidden = true;
      setBusy(true);
      const typing = addMessage('TechnSyntax is preparing a reply…', 'typing');
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 60000);

      try {
        const response = await fetch(root.dataset.chatWebhook || '/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ sessionId: getSessionId(), message }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Chat returned ${response.status}`);
        const rawText = await response.text();
        let data = rawText;
        try {
          data = JSON.parse(rawText);
        } catch {
          // Keep plain-text reply fallback when upstream returns text
        }
        const reply = extractReply(data);
        if (!reply) throw new Error('Chat reply was empty');
        saveSessionId(data?.sessionId ?? (Array.isArray(data) ? data[0]?.sessionId : undefined));
        typing?.remove();
        addMessage(reply);
        if (Array.isArray(data?.quickReplies)) setQuickReplies(data.quickReplies);
      } catch {
        typing?.remove();
        addMessage('The chat assistant is temporarily unavailable. You can still contact the TechnSyntax team directly.');
        addContactOptions();
      } finally {
        window.clearTimeout(timeout);
        setBusy(false);
        input.focus();
      }
    };

    if (launcher && panel) {
      launcher.addEventListener('click', () => {
        const isHidden = panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !isHidden);
        launcher.setAttribute('aria-expanded', String(isHidden));
        if (isHidden) input?.focus();
      });
    }

    closeButton?.addEventListener('click', () => {
      panel?.classList.add('hidden');
      launcher?.setAttribute('aria-expanded', 'false');
      launcher?.focus();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel && !panel.classList.contains('hidden')) {
        panel.classList.add('hidden');
        launcher?.setAttribute('aria-expanded', 'false');
        launcher?.focus();
      }
    });

    quickReplies?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-quick-reply]');
      if (button) sendMessage(button.dataset.quickReply);
    });

    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      sendMessage(input?.value);
    });
  });
})();
