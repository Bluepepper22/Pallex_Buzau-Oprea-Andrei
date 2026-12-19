(() => {
  'use strict';

  const THEME_KEY = 'natandu_pallex_theme';
  const NEXUS_URL = 'https://nexus.pallex.com/Tracking/';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const media = (query) => (window.matchMedia ? window.matchMedia(query) : null);
  const reduceMotion = media('(prefers-reduced-motion: reduce)');
  const prefersLight = media('(prefers-color-scheme: light)');

  /* ---------- Tema (dark / light) ---------- */
  // Tema inițială este setată de scriptul inline din <head>, ca să nu apară „flash”.
  function readSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null; // localStorage blocat (mod privat / politici)
    }
  }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    root.setAttribute('data-theme', isLight ? 'light' : 'dark');

    const toggle = $('#themeToggle');
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(isLight));
    const icon = $('.theme-icon', toggle);
    const label = $('.theme-label', toggle);
    if (icon) icon.textContent = isLight ? '🌙' : '☀️';
    if (label) label.textContent = isLight ? 'Dark' : 'Light';
  }

  function initTheme() {
    applyTheme(readSavedTheme() ?? (prefersLight?.matches ? 'light' : 'dark'));

    $('#themeToggle')?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* ignorăm: tema rămâne valabilă pentru pagina curentă */
      }
    });

    // Sincronizare între tab-uri / pagini (index.html <-> pallex.html)
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyTheme(e.newValue);
      }
    });

    // Urmărește setarea sistemului, dar doar dacă utilizatorul nu a ales manual
    prefersLight?.addEventListener?.('change', (e) => {
      if (!readSavedTheme()) applyTheme(e.matches ? 'light' : 'dark');
    });
  }

  /* ---------- Meniu mobil ---------- */
  function initNav() {
    const toggle = $('#navToggle');
    const nav = $('#nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    const isOpen = () => nav.classList.contains('is-open');

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', (e) => {
      if (isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Dacă fereastra devine lată, resetăm starea meniului
    media('(min-width: 1181px)')?.addEventListener?.('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- Animații reveal la scroll ---------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const showAll = () => items.forEach((el) => el.classList.add('is-visible'));
    if (!('IntersectionObserver' in window) || reduceMotion?.matches) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Video hero: respectă „mișcare redusă” ---------- */
  function initHeroVideo() {
    if (!reduceMotion?.matches) return;
    document.querySelectorAll('video[autoplay]').forEach((video) => {
      video.removeAttribute('autoplay');
      video.pause();
    });
  }

  /* ---------- Modal „Date firmă” (<dialog> nativ) ---------- */
  // <dialog> oferă gratuit: focus trap, Esc, întoarcerea focusului pe buton, ::backdrop.
  function initCompanyModal() {
    const dialog = $('#companyIdModal');
    const openBtn = $('#openCompanyId');
    if (!dialog || !openBtn || typeof dialog.showModal !== 'function') return;

    openBtn.addEventListener('click', () => dialog.showModal());
    // click pe fundal (zona din afara .modal-body) = închidere
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ---------- NEXUS Track & Trace ---------- */
  function initTracking() {
    const form = $('#nexusTrackForm');
    const refInput = $('#nexusRef');
    const postcodeInput = $('#nexusPostcode');
    const statusMsg = $('#nexusStatusMsg');
    const copyBtn = $('#copyPostcodeBtn');
    const panel = $('#nexusResult');
    const frame = $('#nexusFrame');
    const loading = $('#nexusLoading');
    const meta = $('#nexusResultMeta');
    const openTab = $('#nexusOpenTab');
    if (!form || !refInput || !postcodeInput || !statusMsg) return;

    const say = (message, state = 'info') => {
      statusMsg.textContent = message;
      statusMsg.dataset.state = state;
    };

    async function copyText(text) {
      if (!navigator.clipboard?.writeText) return false;
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }

    [refInput, postcodeInput].forEach((input) =>
      input.addEventListener('input', () => say(''))
    );

    copyBtn?.addEventListener('click', async () => {
      const code = postcodeInput.value.trim();
      if (!code) {
        say('Introdu mai întâi codul poștal.', 'error');
        postcodeInput.focus();
        return;
      }
      const ok = await copyText(code);
      say(
        ok ? `Codul poștal „${code}” a fost copiat în clipboard.` : `Copierea automată nu a reușit. Cod poștal: ${code}`,
        ok ? 'ok' : 'info'
      );
    });

    $('#nexusClose')?.addEventListener('click', () => {
      if (frame) frame.src = 'about:blank';
      if (panel) panel.hidden = true;
      refInput.focus();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Nr. partidă / cod CMR se lipesc adesea cu spații — le eliminăm
      const consignment = refInput.value.replace(/\s+/g, '');
      const postcode = postcodeInput.value.trim();
      if (!consignment || !postcode) {
        say('Completează numărul partidei și codul poștal.', 'error');
        (consignment ? postcodeInput : refInput).focus();
        return;
      }

      const url = new URL(NEXUS_URL);
      url.searchParams.set('consignment', consignment);
      url.searchParams.set('postcode', postcode);

      // Variantă principală: statusul se afișează direct în pagină (iframe NEXUS)
      if (panel && frame) {
        const copiedPromise = copyText(consignment);
        loading.hidden = false;
        meta.textContent = `Partida ${consignment} · Cod poștal ${postcode}`;
        openTab.href = url.toString();
        frame.addEventListener('load', () => { loading.hidden = true; }, { once: true });
        frame.src = url.toString();
        panel.hidden = false;
        panel.scrollIntoView({ behavior: reduceMotion?.matches ? 'auto' : 'smooth', block: 'start' });
        const ok = await copiedPromise;
        say(ok ? `Nr. partidă „${consignment}” a fost copiat — dacă NEXUS nu îl completează singur, dă Paste.` : `Se încarcă statusul pentru partida ${consignment}.`, ok ? 'ok' : 'info');
        return;
      }

      // Ordinea contează: pornim copierea și deschidem fereastra ÎNAINTE de orice `await`,
      // altfel Safari / blocatoarele de popup pierd „gestul” utilizatorului.
      const copying = copyText(consignment);
      const win = window.open(url.toString(), '_blank');
      if (win) win.opener = null; // echivalent noopener, dar păstrează valoarea returnată
      const copied = await copying;

      if (!win) {
        say('Browserul a blocat fereastra nouă. Folosește butonul „Accesează direct nexus.pallex.com/Tracking/”.', 'error');
      } else if (copied) {
        say(`Nr. partidă „${consignment}” a fost copiat — dă Paste în NEXUS dacă nu se completează singur (cod poștal: ${postcode}).`, 'ok');
      } else {
        say(`Se deschide NEXUS pentru partida ${consignment} (cod poștal: ${postcode}).`, 'info');
      }
    });
  }

  /* ---------- Header cu umbră, link activ, „înapoi sus” ---------- */
  function initPageChrome() {
    const header = $('.site-header');
    const toTop = $('#toTop');
    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 8);
      toTop?.classList.toggle('is-visible', y > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    toTop?.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: reduceMotion?.matches ? 'auto' : 'smooth' })
    );

    // evidențiază în meniu secțiunea vizibilă
    const links = [...document.querySelectorAll('#nav a[href^="#"]')];
    const sections = new Map();
    links.forEach((a) => {
      const sec = document.getElementById(a.getAttribute('href').slice(1));
      if (sec) sections.set(sec, a);
    });
    if (!sections.size || !('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.removeAttribute('aria-current'));
          sections.get(entry.target)?.setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((_, sec) => spy.observe(sec));
  }

  /* ---------- Pornire ---------- */
  initTheme();
  initNav();
  initReveal();
  initHeroVideo();
  initCompanyModal();
  initTracking();
  initPageChrome();
})();
