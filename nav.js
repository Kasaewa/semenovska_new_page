/* nav.js — wstrzykuje nawigację + stopkę i obsługuje animacje.
   Korzysta z ustawień z config.js. Nie musisz tego edytować. */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  const link = (href, label) =>
    `<a href="${href}"${page === href ? ' class="active"' : ''}>${label}</a>`;

  /* ── NAWIGACJA ── */
  const navEl = document.getElementById('site-nav');
  if (navEl) navEl.innerHTML = `
<nav class="site-nav">
  <a href="index.html" class="nav-logo">
    ${SITE.brandName} <small>${SITE.brandSub}</small>
  </a>
  <ul class="nav-links">
    <li>${link('index.html', 'Galeria')}</li>
    <li>${link('kamienie.html', 'Kamienie')}</li>
    <li>${link('zainspiruj-sie.html', 'Zainspiruj się')}</li>
    <li>${link('about.html', 'O mnie')}</li>
  </ul>
  <a href="${SITE.instagramUrl}" target="_blank" rel="noopener" class="nav-ig">✦ Instagram</a>
  <button class="nav-burger" id="navBurger" aria-label="menu" aria-expanded="false">☰</button>
</nav>
<div class="nav-mobile" id="navMobile">
  ${link('index.html', 'Galeria')}
  ${link('kamienie.html', 'Kamienie')}
  ${link('zainspiruj-sie.html', 'Zainspiruj się')}
  ${link('about.html', 'O mnie')}
  <a href="${SITE.instagramUrl}" target="_blank" rel="noopener">✦ @${SITE.instagramHandle}</a>
</div>`;

  document.addEventListener('click', (e) => {
    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('navMobile');
    if (!burger || !menu) return;
    if (burger.contains(e.target)) {
      const open = menu.classList.toggle('open');
      burger.textContent = open ? '✕' : '☰';
      burger.setAttribute('aria-expanded', String(open));
    } else if (!menu.contains(e.target)) {
      menu.classList.remove('open');
      burger.textContent = '☰';
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── STOPKA ── */
  const footerEl = document.getElementById('site-footer');
  if (footerEl) footerEl.innerHTML = `
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <div class="footer-brand-name">${SITE.brandName}<small>${SITE.brandSub}</small></div>
      <p class="footer-tagline">Ręcznie robiona biżuteria z naturalnych kamieni i koralików. Każdy egzemplarz jedyny w swoim rodzaju.</p>
    </div>
    <div class="footer-col">
      <h4>Strona</h4>
      <ul>
        <li><a href="index.html">Galeria</a></li>
        <li><a href="kamienie.html">Kamienie</a></li>
        <li><a href="zainspiruj-sie.html">Zainspiruj się</a></li>
        <li><a href="about.html">O mnie</a></li>
        <li><a href="${SITE.instagramUrl}" target="_blank" rel="noopener">Instagram</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Informacje</h4>
      <ul>
        <li><a href="jak-zamowic.html">Jak zamówić</a></li>
        <li><a href="wysylka.html">Wysyłka</a></li>
        <li><a href="faq.html">FAQ</a></li>
        <li><a href="regulamin.html">Regulamin</a></li>
        <li><a href="polityka.html">Polityka prywatności</a></li>
      </ul>
    </div>
  </div>
  <p class="footer-copy">© ${new Date().getFullYear()} ${SITE.brandName} · Ręcznie robiona biżuteria z naturalnych kamieni · Polska</p>
</footer>`;

  /* ── ANIMACJA POJAWIANIA ── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.style.opacity = '1';
        en.target.style.transform = 'translateY(0)';
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });

  function observeReveals(root) {
    (root || document).querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => {
      el.setAttribute('data-revealed', '');
      el.style.cssText += 'opacity:0;transform:translateY(20px);transition:opacity .6s ease,transform .6s ease;';
      io.observe(el);
    });
  }
  observeReveals(document);
  // udostępnij globalnie, żeby strony mogły animować elementy dodane przez JS
  window.observeReveals = observeReveals;

  /* ── UZUPEŁNIANIE DANYCH KONTAKTOWYCH ──
     Elementy z atrybutem data-site dostają wartość z config.js:
     data-site="email"  | "igHandle"  → wstawia tekst
     data-site="emailLink" → ustawia mailto:
     data-site="igLink"    → ustawia link do profilu IG  */
  if (typeof SITE !== 'undefined') {
    document.querySelectorAll('[data-site="email"]').forEach(el => { el.textContent = SITE.email; });
    document.querySelectorAll('[data-site="igHandle"]').forEach(el => { el.textContent = '@' + SITE.instagramHandle; });
    document.querySelectorAll('[data-site="emailLink"]').forEach(el => { el.href = 'mailto:' + SITE.email; if (!el.textContent.trim()) el.textContent = SITE.email; });
    document.querySelectorAll('[data-site="igLink"]').forEach(el => { el.href = SITE.instagramUrl; });
  }

  /* ═══════════════════════════════════════════════
     LIGHTBOX — popup z powiększonym zdjęciem
     ───────────────────────────────────────────────
     Użycie z innych skryptów:
       Lightbox.open(images, startIndex, name)
     gdzie images = ["foto/a.jpg", "foto/b.jpg", ...]
     Jeśli images jest pusta/null → pokazuje placeholder.
  ═══════════════════════════════════════════════ */
  const lbOverlay = document.createElement('div');
  lbOverlay.className = 'lightbox-overlay';
  lbOverlay.innerHTML = `
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Zamknij">✕</button>
      <div class="lightbox-stage">
        <button class="lightbox-arrow prev" aria-label="Poprzednie zdjęcie">‹</button>
        <div class="lightbox-img-wrap"></div>
        <button class="lightbox-arrow next" aria-label="Następne zdjęcie">›</button>
      </div>
      <div class="lightbox-caption">
        <div class="lb-name"></div>
        <div class="lb-counter"></div>
      </div>
      <div class="lightbox-dots"></div>
    </div>`;
  document.body.appendChild(lbOverlay);

  const lbStage   = lbOverlay.querySelector('.lightbox-img-wrap');
  const lbName    = lbOverlay.querySelector('.lb-name');
  const lbCounter = lbOverlay.querySelector('.lb-counter');
  const lbDots    = lbOverlay.querySelector('.lightbox-dots');
  const lbPrev    = lbOverlay.querySelector('.lightbox-arrow.prev');
  const lbNext    = lbOverlay.querySelector('.lightbox-arrow.next');
  const lbClose   = lbOverlay.querySelector('.lightbox-close');

  let lbImages = [];
  let lbIndex = 0;
  let lbEmoji = '◈';

  function lbRender() {
    const src = lbImages[lbIndex];
    if (src) {
      lbStage.innerHTML = `<img src="${src}" alt="">`;
    } else {
      lbStage.innerHTML = `<div class="lightbox-placeholder"><span class="placeholder-icon">${lbEmoji}</span></div>`;
    }
    const multi = lbImages.length > 1;
    lbPrev.style.display = multi ? 'flex' : 'none';
    lbNext.style.display = multi ? 'flex' : 'none';
    lbCounter.textContent = multi ? `${lbIndex + 1} / ${lbImages.length}` : '';
    lbDots.innerHTML = multi
      ? lbImages.map((_, i) => `<button class="ldot${i === lbIndex ? ' active' : ''}" data-i="${i}" aria-label="Zdjęcie ${i + 1}"></button>`).join('')
      : '';
  }

  function lbGoTo(i) {
    if (!lbImages.length) return;
    lbIndex = (i + lbImages.length) % lbImages.length;
    lbRender();
  }

  window.Lightbox = {
    /**
     * @param {string[]} images - lista ścieżek do zdjęć (może być pusta)
     * @param {number} startIndex - od którego zdjęcia zacząć
     * @param {string} name - nazwa pracy (podpis pod zdjęciem)
     * @param {string} emoji - placeholder gdy brak zdjęcia
     */
    open(images, startIndex, name, emoji) {
      lbImages = Array.isArray(images) ? images.filter(Boolean) : [];
      lbIndex = startIndex || 0;
      lbEmoji = emoji || '◈';
      lbName.textContent = name || '';
      lbRender();
      lbOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    },
    close() {
      lbOverlay.classList.remove('open');
      document.body.style.overflow = '';
    },
  };

  lbPrev.addEventListener('click', () => lbGoTo(lbIndex - 1));
  lbNext.addEventListener('click', () => lbGoTo(lbIndex + 1));
  lbClose.addEventListener('click', () => window.Lightbox.close());
  lbDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.ldot');
    if (dot) lbGoTo(Number(dot.dataset.i));
  });
  lbOverlay.addEventListener('click', (e) => {
    if (e.target === lbOverlay) window.Lightbox.close();
  });
  document.addEventListener('keydown', (e) => {
    if (!lbOverlay.classList.contains('open')) return;
    if (e.key === 'Escape') window.Lightbox.close();
    if (e.key === 'ArrowLeft') lbGoTo(lbIndex - 1);
    if (e.key === 'ArrowRight') lbGoTo(lbIndex + 1);
  });

  /* ═══════════════════════════════════════════════
     KARTA WIELOZDJĘCIOWA — wspólna funkcja renderująca
     ───────────────────────────────────────────────
     buildCardImages(images, emoji, name) zwraca gotowy HTML
     dla obszaru .card-img: stos zdjęć + kropki + licznik.
     Automatycznie podpina hover-cycling i klik→lightbox
     (wywołaj attachCardImageEvents(cardEl, images, name, emoji)
     PO wstawieniu HTML do DOM).
  ═══════════════════════════════════════════════ */
  window.buildCardImages = function (images, emoji, name) {
    const list = Array.isArray(images) ? images.filter(Boolean) : [];
    if (!list.length) {
      return `<div class="card-placeholder"><span class="placeholder-icon">${emoji || '◈'}</span></div>`;
    }
    const layers = list.map((src, i) =>
      `<div class="card-img-layer${i === 0 ? ' active' : ''}" data-i="${i}"><img src="${src}" alt="${name || ''}" loading="lazy"></div>`
    ).join('');
    const dots = list.length > 1
      ? `<div class="card-img-dots">${list.map((_, i) => `<span class="dot${i === 0 ? ' active' : ''}"></span>`).join('')}</div>`
      : '';
    const counter = list.length > 1
      ? `<div class="card-photo-count"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>${list.length}</div>`
      : '';
    return `<div class="card-img-stack" data-images='${JSON.stringify(list)}'>${layers}</div>${dots}${counter}`;
  };

  window.attachCardImageEvents = function (cardImgEl, images, name, emoji) {
    const list = Array.isArray(images) ? images.filter(Boolean) : [];
    cardImgEl.classList.add('clickable');

    // hover cycling — pierwsze przełączenie NATYCHMIAST, potem co 1s
    if (list.length > 1) {
      let hoverTimer = null;
      let hoverIndex = 0;
      const layers = cardImgEl.querySelectorAll('.card-img-layer');
      const dots = cardImgEl.querySelectorAll('.dot');
      const showFrame = (i) => {
        layers.forEach((l, idx) => l.classList.toggle('active', idx === i));
        dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      };
      cardImgEl.addEventListener('mouseenter', () => {
        hoverIndex = 1 % list.length;
        showFrame(hoverIndex); // przełącz od razu, bez czekania
        hoverTimer = setInterval(() => {
          hoverIndex = (hoverIndex + 1) % list.length;
          showFrame(hoverIndex);
        }, 1000);
      });
      cardImgEl.addEventListener('mouseleave', () => {
        clearInterval(hoverTimer);
        hoverIndex = 0;
        showFrame(0);
      });
    }

    // klik → lightbox (otwiera na aktualnie widocznym zdjęciu)
    cardImgEl.addEventListener('click', () => {
      const activeLayer = cardImgEl.querySelector('.card-img-layer.active');
      const startIndex = activeLayer ? Number(activeLayer.dataset.i) : 0;
      window.Lightbox.open(list, startIndex, name, emoji);
    });
  };
})();
