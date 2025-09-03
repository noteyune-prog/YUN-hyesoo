
/* ===== Swiper: Posters ===== */
(() => {
  try {
    new Swiper(".mySwiper", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      loop: true,
      autoplay: { delay: 1500, disableOnInteraction: false },
      coverflowEffect: { rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true },
      pagination: { el: ".swiper-pagination", clickable: true }
    });
  } catch(e) { console.warn('Swiper(mySwiper) init skipped:', e); }
})();

/* ===== Swiper: Card News ===== */
(() => {
  try {
    new Swiper('.cardNewsSwiper', {
      slidesPerView: 'auto',
      spaceBetween: 24,
      freeMode: true,
      grabCursor: true,
      allowTouchMove: true,
      mousewheel: { forceToAxis: true },
      keyboard: { enabled: true },
      breakpoints: { 768: { spaceBetween: 28 }, 1200: { spaceBetween: 36 } }
    });
  } catch(e) { console.warn('Swiper(cardNews) init skipped:', e); }
})();

/* ===== Swiper: Branding ===== */
(() => {
  try {
    new Swiper('.branding-swiper', {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: 700,
      loop: true,
      autoplay: { delay: 1500, disableOnInteraction: false },
      navigation: { nextEl: '.branding-button-next', prevEl: '.branding-button-prev' },
      pagination: { el: '.branding-pagination', clickable: true }
    });
  } catch(e) { console.warn('Swiper(branding) init skipped:', e); }
})();

/* ===== Custom Cursor (desktop only) ===== */
(() => {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.matchMedia('(pointer:coarse)').matches) { dot.style.display = ring.style.display = 'none'; return; }

  let mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my;
  const lerp = (a,b,n)=> (1-n)*a + n*b;

  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  }, { passive:true });

  const tick = () => { rx = lerp(rx, mx, .18); ry = lerp(ry, my, .18);
    ring.style.transform = `translate(${rx}px, ${ry}px)`; requestAnimationFrame(tick); };
  tick();

  addEventListener('pointerdown', ()=> { ring.style.transform += ' scale(.88)'; });
  addEventListener('pointerup',   ()=> { ring.style.transform  = `translate(${rx}px, ${ry}px)`; });

  document.addEventListener('mouseover', e => e.target.closest('.hoverable') && (ring.style.width='44px', ring.style.height='44px', ring.style.borderColor='#2f6e5f'), true);
  document.addEventListener('mouseout',  e => e.target.closest('.hoverable') && (ring.style.width='28px', ring.style.height='28px', ring.style.borderColor='rgba(22,201,114,.8)'), true);
})();

/* ===== Video Intro control ===== */
(function setupVideoIntro() {
  const introEl = document.getElementById('video-intro');
  const video = document.getElementById('introVideo');
  if (!introEl || !video) return;

  document.body.classList.add('intro-active');

  const endIntro = () => {
    introEl.classList.add('is-hide');
    setTimeout(() => { introEl.remove(); document.body.classList.remove('intro-active'); }, 650);
  };

  video.addEventListener('ended', endIntro);
  video.play().catch(() => {
    const startOnTap = () => { video.play().finally(() => document.removeEventListener('click', startOnTap)); };
    document.addEventListener('click', startOnTap, { once: true });
  });
  video.addEventListener('error', () => setTimeout(endIntro, 4000));
})();

/* ===== Fullpage scroll + dots ===== */
(() => {
  const fp = document.getElementById("fp");
  const dotsWrap = document.querySelector(".fp-dots");
  if (!fp || !dotsWrap) return;

  const sections = Array.from(document.querySelectorAll(".fp-section"));
  function scrollToSection(idx){ sections[idx]?.scrollIntoView({ behavior: "smooth", block: "start" }); }

  // dots
  dotsWrap.innerHTML = '';
  sections.forEach((_, idx) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Go to section ${idx + 1}`);
    b.addEventListener("click", () => scrollToSection(idx));
    dotsWrap.appendChild(b);
  });

  let currentIndex = 0, ticking = false;
  function updateActive(){
    const top = fp.scrollTop;
    let nearest = 0, nearestDist = Infinity;
    sections.forEach((s, idx) => {
      const d = Math.abs(s.offsetTop - top);
      if (d < nearestDist) { nearestDist = d; nearest = idx; }
    });
    currentIndex = nearest;
    dotsWrap.querySelectorAll("button").forEach((b, i) => b.classList.toggle("active", i === currentIndex));
  }
  updateActive();

  fp.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => { updateActive(); ticking = false; });
      ticking = true;
    }
  });

  // wheel one-section snap
  let wheelLock = false;
  fp.addEventListener("wheel", (e) => {
    if (wheelLock) return;
    const delta = Math.sign(e.deltaY);
    if (delta !== 0) {
      wheelLock = true;
      const next = Math.min(Math.max(currentIndex + delta, 0), sections.length - 1);
      scrollToSection(next);
      setTimeout(() => wheelLock = false, 600);
      e.preventDefault();
    }
  }, { passive: false });

  // keyboard
  addEventListener("keydown", (e) => {
    if (["ArrowDown", "PageDown", " "].includes(e.key)) {
      scrollToSection(Math.min(currentIndex + 1, sections.length - 1)); e.preventDefault();
    }
    if (["ArrowUp", "PageUp"].includes(e.key)) {
      scrollToSection(Math.max(currentIndex - 1, 0)); e.preventDefault();
    }
  });
})();

/* ===== AOS Auto-attributes (오타 제거 완료) ===== */
(function applyAOS() {
  document.querySelectorAll(".section-title").forEach((el) => {   // ← 기존의 {qwe 오타 제거
    el.setAttribute("data-aos", "fade-up");
    el.setAttribute("data-aos-delay", 60);
  });
  document.querySelectorAll(".lead, .muted").forEach((el) => {
    el.setAttribute("data-aos", "fade-up");
    el.setAttribute("data-aos-delay", 120);
  });
  document.querySelectorAll(".card, .brand-tile, .masonry__item").forEach((el, i) => {
    el.setAttribute("data-aos", "zoom-in");
    el.setAttribute("data-aos-delay", 90 + (i % 6) * 40);
  });
  document.querySelectorAll(".hero__title, .hero__subtitle, .btn--primary").forEach((el, i) => {
    el.setAttribute("data-aos", "fade-up");
    el.setAttribute("data-aos-delay", 80 + i * 80);
  });
})();

addEventListener("load", () => {
  try {
    AOS.init({ once: true, duration: 700, easing: "ease-out-cubic", offset: 80 });
  } catch(e) { console.warn('AOS not available:', e); }
  const fp = document.getElementById('fp');
  if (fp) fp.style.scrollBehavior = "smooth";
});

/* ===== Section reveal on view (single IO) ===== */
(() => {
  const fpRoot = document.getElementById('fp');
  const targets = document.querySelectorAll('.app');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(s => s.classList.add('inview'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => entry.target.classList.toggle('inview', entry.isIntersecting));
  }, { root: fpRoot || null, threshold: 0.35 });
  targets.forEach(s => io.observe(s));
})();

/* ===== Smooth scroll for internal anchors inside #fp ===== */
(() => {
  const fp = document.getElementById('fp');
  if (!fp) return;
  const goto = (el) => el?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  document.querySelectorAll('.nav a[href^="#"], .nav__menu a[href^="#"], .contact-fab')
    .forEach(a => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || !id.startsWith('#')) return;
        e.preventDefault();
        if (id === '#app') return goto(document.querySelector('.app'));
        goto(document.querySelector(id));
      });
    });
})();

/* ===== Submenu open/close (hover + click close on outside) ===== */
(() => {
  document.querySelectorAll('.nav .has-sub > .nav__link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.parentElement.classList.toggle('open');
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.nav .has-sub.open').forEach(it => {
      if (!it.contains(e.target)) it.classList.remove('open');
    });
  });
})();

/* ===== Mobile Hamburger (create & toggle) ===== */
(function mobileHamburger() {
  const headerInner = document.querySelector('.header__inner');
  const nav = document.querySelector('.nav--mega');
  if (!headerInner || !nav) return;

  if (!headerInner.querySelector('.hamburger')) {
    const btn = document.createElement('button');
    btn.className = 'hamburger';
    btn.setAttribute('aria-label', '메뉴 열기/닫기');
    btn.innerHTML = '<span></span>';
    headerInner.appendChild(btn);
  }
  const btn = headerInner.querySelector('.hamburger');
  const toggle = () => document.body.classList.toggle('nav-open');
  btn.addEventListener('click', toggle);

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

  const mql = matchMedia('(min-width: 801px)');
  const clean = () => { if (mql.matches) document.body.classList.remove('nav-open'); };
  if (mql.addEventListener) mql.addEventListener('change', clean);
  else mql.addListener(clean);
})();

/* ===== Active nav highlighting (single implementation) ===== */
(() => {
  const fpRoot   = document.getElementById('fp');
  const anchors  = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sublinks = [...document.querySelectorAll('.nav__sublink')];
  const topLinks = [...document.querySelectorAll('.nav__item > .nav__link')];
  if (!anchors.length) return;

  const hashMap = new Map(anchors.map(a => [a.getAttribute('href'), a]));

  function clearActive(){
    topLinks.forEach(el => el.classList.remove('is-active'));
    document.querySelectorAll('.nav .has-sub.is-active').forEach(it => it.classList.remove('is-active'));
    sublinks.forEach(el => el.classList.remove('is-active'));
  }
  function setActiveByHash(hash){
    clearActive();
    const topA = hashMap.get(hash);
    if (topA){
      topA.classList.add('is-active');
      const ti = topA.closest('.nav__item');
      if (ti) ti.classList.add('is-active');
    }
    const sub = sublinks.find(el => el.getAttribute('href') === hash);
    if (sub){
      sub.classList.add('is-active');
      const group = sub.closest('.has-sub');
      if (group){
        group.classList.add('is-active');
        const topBtn = group.querySelector('.nav__link');
        if (topBtn) topBtn.classList.add('is-active');
      }
    }
  }

  const sections = [...document.querySelectorAll('.fp-section[id]')];
  if (sections.length){
    const io = new IntersectionObserver((entries)=>{
      const vis = entries
        .filter(e => e.isIntersecting && e.intersectionRatio > 0.55)
        .sort((a,b)=> b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setActiveByHash('#' + vis.target.id);
    }, { root: fpRoot || null, threshold: [0.55, 0.75] });
    sections.forEach(s => io.observe(s));
  }

  anchors.forEach(a=>{
    a.addEventListener('click', e=>{
      const h = a.getAttribute('href') || '';
      if (!h.startsWith('#')) return;
      e.preventDefault();
      document.querySelector(h)?.scrollIntoView({ behavior:'smooth' });
      setActiveByHash(h);
    });
  });


  // 초기 해시 반영
  if (location.hash && sections.some(s => '#'+s.id === location.hash)) {
    setActiveByHash(location.hash);
  }
})();

/* ===== Mobile Nav UX 보강: ESC/오버레이/바깥 클릭으로 닫기 ===== */
(() => {
  const nav = document.querySelector('.nav--mega');
  const btn = document.querySelector('.hamburger');
  function closeNav(){ document.body.classList.remove('nav-open'); }
  function isNavOpen(){ return document.body.classList.contains('nav-open'); }

  // ESC
  addEventListener('keydown', (e)=>{
    if (e.key === 'Escape' && isNavOpen()) closeNav();
  });

  // 바깥 클릭(오버레이 포함)
  document.addEventListener('click', (e)=>{
    if (!isNavOpen()) return;
    const withinNav = nav && nav.contains(e.target);
    const withinBtn = btn && btn.contains(e.target);
    if (!withinNav && !withinBtn) closeNav();
  }, true);
})();
(function addIntroSkip(){
  const overlay = document.getElementById('video-intro');
  if(!overlay) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'video-intro__skip';
  btn.textContent = 'Skip →';
  overlay.appendChild(btn);

  const endIntroAndGoStart = () => {
    // 시작 화면 후보: #intro > #home > .hero(섹션)
    const target =
      document.getElementById('intro') ||
      document.getElementById('home')  ||
      document.querySelector('.hero, .section.hero');

    overlay.classList.add('is-hide');
    setTimeout(() => {
      overlay.remove();
      document.body.classList.remove('intro-active');

      if (target) {
        // 고정 헤더가 있으면 offset을 빼고 스크롤(예: 72px)
        const HEADER_OFFSET = 0; // 필요 시 72 등으로 조정
        const y = target.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        // 타깃이 없으면 페이지 맨 위
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 400);
  };

  btn.addEventListener('click', endIntroAndGoStart, { once:true });
})();

  // 노션 링크만 바꿔주세요
  const NOTION_URL = 'https://www.notion.so/YUN-s-_-PORTFOLIO-260dd4bebb5b80f19c55f36b54e19900?source=copy_link'; // ← 여기에 너의 노션 URL

  (function addNotionFab(){
    if (document.querySelector('.notion-fab')) return;
    const a = document.createElement('a');
    a.className = 'notion-fab';
    a.href = NOTION_URL;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', '노션 포트폴리오 바로가기 (새 창)');
    a.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="label">Notion</span>';
    document.body.appendChild(a);
  })();
  // 인트로 섹션 보이면 버튼 숨기기
  (function hideFabOnIntro(){
    const fab = document.querySelector('.notion-fab');
    const intro = document.querySelector('#intro') || document.querySelector('.hero');
    if (!fab || !intro) return;

    const io = new IntersectionObserver(([e])=>{
      // 인트로가 화면에 충분히 보이면 숨김(60% 이상)
      if (e.isIntersecting && e.intersectionRatio > 0.6){
        fab.classList.add('is-hidden');
      } else {
        fab.classList.remove('is-hidden');
      }
    }, { threshold: [0, .6, 1] });

    io.observe(intro);
  })();