// Blog: category filter on /blog; on articles a reading bar, visuals that play in view, checklists, the "On this page" highlight and copy link
(() => {
  // ---------- Category filter ----------
  const buttons = document.querySelectorAll('[data-blog-filter]');
  buttons.forEach((btn) => btn.addEventListener('click', () => {
    const cat = btn.dataset.blogFilter;
    buttons.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    document.querySelectorAll('.blog-index .blog-card').forEach((card) => {
      card.classList.toggle('is-hidden', cat !== 'all' && card.dataset.category !== cat);
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  // ---------- Older articles: shown on request, or as soon as a topic is picked ----------
  const more = document.querySelector('[data-blog-more]');
  if (more) {
    const showAll = () => {
      document.querySelectorAll('.blog-card.is-later').forEach((c) => c.classList.remove('is-later'));
      more.parentElement.remove();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    more.addEventListener('click', () => { const next = document.querySelector('.blog-card.is-later .blog-card-link'); showAll(); if (next) next.focus({ preventScroll: true }); });
    buttons.forEach((b) => b.addEventListener('click', () => { if (more.isConnected) showAll(); }));
  }

  const article = document.querySelector('.blog-article');
  if (!article) return;

  // ---------- Visuals play once, when they scroll into view ----------
  const visuals = document.querySelectorAll('[data-bv]');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        seen.unobserve(en.target);
      });
    }, { threshold: 0.35 });
    // Snap each visual to its starting state without animating the way there
    visuals.forEach((v) => v.classList.add('bv-arming', 'bv-armed'));
    void document.body.offsetHeight;
    visuals.forEach((v) => { v.classList.remove('bv-arming'); seen.observe(v); });
  }

  // ---------- Checklists: count the ticks and show the matching advice ----------
  document.querySelectorAll('[data-check]').forEach((box) => {
    const inputs = [...box.querySelectorAll('input[type="checkbox"]')];
    const results = [...box.querySelectorAll('[data-min]')];
    const update = () => {
      const n = inputs.filter((i) => i.checked).length;
      box.style.setProperty('--score', n / inputs.length);
      box.querySelector('[data-check-count]').textContent = n;
      const match = results.filter((r) => n >= +r.dataset.min).pop();
      results.forEach((r) => r.classList.toggle('is-shown', r === match));
    };
    inputs.forEach((i) => i.addEventListener('change', update));
    update();
  });

  // ---------- Calculators: names, numbers, + - * / and brackets only ----------
  const calculate = (formula, values) => {
    const t = formula.match(/[a-z]+|[\d.]+|[-+*/()]/g);
    let i = 0;
    const atom = () => {
      const x = t[i++];
      if (x === '(') { const v = sum(); i++; return v; }
      return x in values ? values[x] : +x;
    };
    const product = () => { let v = atom(); while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * atom() : v / atom(); return v; };
    const sum = () => { let v = product(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + product() : v - product(); return v; };
    return sum();
  };
  document.querySelectorAll('[data-calc]').forEach((box) => {
    const inputs = [...box.querySelectorAll('input')];
    box.addEventListener('input', () => {
      const values = Object.fromEntries(inputs.map((el) => [el.name, Math.max(0, +el.value || 0)]));
      box.querySelectorAll('[data-formula]').forEach((out) => {
        const n = Math.ceil(calculate(out.dataset.formula, values) - 1e-9);
        out.textContent = Number.isFinite(n) ? Math.max(0, n).toLocaleString('en-IN') : '–';
      });
    });
  });

  // ---------- Reading bar ----------
  const bar = document.createElement('div');
  bar.className = 'blog-progress';
  document.body.appendChild(bar);
  const updateBar = () => {
    const r = article.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, (innerHeight * 0.4 - r.top) / (r.height - innerHeight * 0.4 || 1)));
    bar.style.transform = `scaleX(${read})`;
  };
  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();

  // ---------- "On this page" follows the section being read ----------
  const links = [...document.querySelectorAll('.blog-toc a')];
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + en.target.id));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  // ---------- Copy link ----------
  const copy = document.querySelector('[data-copy-link]');
  if (copy) copy.addEventListener('click', async () => {
    const label = copy.querySelector('span');
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      label.textContent = 'Link copied';
    } catch (e) {
      label.textContent = 'Copy failed';
    }
    setTimeout(() => { label.textContent = 'Copy link'; }, 2000);
  });
})();
