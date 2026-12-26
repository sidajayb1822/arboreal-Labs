(() => {
  const isMobile = window.innerWidth <= 768;
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);

  // 0. Light/Dark Mode Toggle (footer switch)
  const themeSwitch = document.getElementById('theme-switch');
  const themeLabel = document.getElementById('theme-toggle-label');
  const updateThemeLabel = () => {
    if (!themeLabel) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    themeLabel.textContent = `${isLight ? 'Dark' : 'Light'} mode`;
  };
  if (themeSwitch) {
    const syncSwitch = () => {
      themeSwitch.checked = document.documentElement.getAttribute('data-theme') === 'light';
      updateThemeLabel();
    };
    syncSwitch();
    // The theme can also change when the visitor's device switches between light and dark
    new MutationObserver(syncSwitch).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    themeSwitch.addEventListener('change', () => {
      const isLight = themeSwitch.checked;
      document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
      try { localStorage.setItem('al-theme', isLight ? 'light' : 'dark'); } catch (e) {}
    });
  }

  const nav = document.querySelector('nav');
  // Phones: hide the header after a deliberate scroll down, bring it back after a short scroll up
  let lastNavY = window.scrollY, navDir = 0, navTurnY = lastNavY;
  const syncNavState = () => {
    const y = window.scrollY, dir = Math.sign(y - lastNavY);
    nav?.classList.toggle('is-scrolled', y > 40);
    if (dir && dir !== navDir) { navDir = dir; navTurnY = lastNavY; }
    lastNavY = y;
    const menuOpen = document.querySelector('.nav-links.active');
    if (window.innerWidth > 768 || menuOpen || y < 80) nav?.classList.remove('is-tucked');
    else if (navDir > 0 && y - navTurnY > 48) nav?.classList.add('is-tucked');
    else if (navDir < 0 && navTurnY - y > 24) nav?.classList.remove('is-tucked');
  };
  syncNavState();
  window.addEventListener('scroll', syncNavState, { passive: true });

  // 1. Lenis Smooth Scroll — driven by GSAP's ticker to keep every layer in sync.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = typeof Lenis !== 'undefined' ? new Lenis({
    duration: reduceMotion ? 0 : 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reduceMotion,
  }) : null;

  gsap.registerPlugin(ScrollTrigger);
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // 10. Lazy-load promo video (defer the ~3MB download until it scrolls into view)
  const lazyVideo = document.querySelector('video[data-src]');
  if (lazyVideo) {
    const loadVideo = () => {
      if (!lazyVideo.src) {
        lazyVideo.src = lazyVideo.dataset.src;
        lazyVideo.load();
      }
    };
    if ('IntersectionObserver' in window) {
      const vObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadVideo();
            lazyVideo.play().catch(() => {});
          } else if (lazyVideo.src) {
            lazyVideo.pause();
          }
        });
      }, { rootMargin: '200px 0px' });
      vObserver.observe(lazyVideo);
    } else {
      // No IntersectionObserver support: load and play immediately
      loadVideo();
      lazyVideo.play().catch(() => {});
    }
  }

  // 11. Projects page filters (project type + industry)
  const projectGroups = document.querySelectorAll('.project-group');
  if (projectGroups.length) {
    const typeBtns = document.querySelectorAll('[data-type-filter]');
    const industryBtns = document.querySelectorAll('[data-industry-filter]');
    let activeType = 'all';
    let activeIndustry = 'all';

    const markActive = (btns, key, value) => btns.forEach(btn => {
      const isActive = btn.dataset[key] === value;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });

    const render = () => {
      markActive(typeBtns, 'typeFilter', activeType);
      markActive(industryBtns, 'industryFilter', activeIndustry);
      // Websites have their own filters (portfolio.js), so the industry row only applies to custom software
      const industryRow = document.querySelector('.work-filters-sub[aria-label="Filter by industry"]');
      if (industryRow) industryRow.classList.toggle('is-hidden', activeType === 'websites');
      projectGroups.forEach(group => {
        group.classList.toggle('is-hidden', activeType !== 'all' && group.dataset.type !== activeType);
        if (group.querySelector('.pf-grid')) return;
        let visible = 0;
        group.querySelectorAll('.work-card').forEach(card => {
          const show = activeIndustry === 'all' || card.dataset.industries.split(' ').includes(activeIndustry);
          card.classList.toggle('is-hidden', !show);
          if (show) visible++;
        });
        group.querySelector('.work-empty').classList.toggle('is-hidden', visible > 0);
      });
      // Hiding cards changes page height, so later scroll-reveal triggers need new positions
      ScrollTrigger.refresh();
    };

    typeBtns.forEach(btn => btn.addEventListener('click', () => {
      activeType = btn.dataset.typeFilter;
      history.replaceState(null, '', activeType === 'all' ? location.pathname : '#' + activeType);
      render();
    }));
    industryBtns.forEach(btn => btn.addEventListener('click', () => {
      activeIndustry = btn.dataset.industryFilter;
      render();
    }));

    const initialType = location.hash.slice(1);
    if (Array.from(typeBtns).some(btn => btn.dataset.typeFilter === initialType)) activeType = initialType;
    render();
  }

  // 12. Scroll-drawn process roadmap (Custom Systems page)
  const roadmap = document.querySelector('.roadmap');
  if (roadmap) {
    const track = roadmap.querySelector('.roadmap-track');
    const svg = roadmap.querySelector('.roadmap-svg');
    const paths = svg.querySelectorAll('path');
    const progressPath = svg.querySelector('.road-progress');
    const car = roadmap.querySelector('.roadmap-car');
    const stops = Array.from(roadmap.querySelectorAll('.roadmap-stop'));
    let length = 0, stopLengths = [], current = reduceMotion ? 1 : 0;

    // Trace a smooth road through the centre of every stop node.
    const build = () => {
      const box = track.getBoundingClientRect();
      const pts = stops.map((stop) => {
        const r = stop.querySelector('.stop-node').getBoundingClientRect();
        return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
      });
      const all = [[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], box.height]];
      let d = `M${all[0][0]},${all[0][1]}`;
      for (let i = 1; i < all.length; i++) {
        const [x1, y1] = all[i - 1], [x2, y2] = all[i];
        const my = (y1 + y2) / 2;
        d += ` C${x1},${my} ${x2},${my} ${x2},${y2}`;
      }
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      paths.forEach((p) => p.setAttribute('d', d));
      length = progressPath.getTotalLength();
      progressPath.style.strokeDasharray = length;
      // Distance along the road at which each stop is reached (y rises monotonically).
      stopLengths = pts.map(([, y]) => {
        let lo = 0, hi = length;
        for (let k = 0; k < 24; k++) {
          const mid = (lo + hi) / 2;
          if (progressPath.getPointAtLength(mid).y < y) lo = mid; else hi = mid;
        }
        return lo;
      });
      render(current);
      roadmap.classList.add('is-ready');
    };

    const render = (progress) => {
      current = progress;
      const drawn = length * progress;
      progressPath.style.strokeDashoffset = length - drawn;
      const pt = progressPath.getPointAtLength(drawn);
      car.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      stops.forEach((stop, i) => stop.classList.toggle('is-reached', drawn >= stopLengths[i] - 4));
    };

    build();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 150); });

    if (!reduceMotion) {
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => render(proxy.p),
        scrollTrigger: { trigger: track, start: 'top 72%', end: 'bottom 60%', scrub: 0.6 }
      });
    }
  }
})();
