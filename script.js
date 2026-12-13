(() => {
  const $ = s => document.querySelector(s);
  const body = document.body, audio = $('#song'), intro = $('#intro'), env = $('#env'),
        main = $('#main'), music = $('#music'), hearts = $('#hearts');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let opened = false;

  const syncBtn = () => {
    const on = !audio.paused;
    music.classList.toggle('on', on);
    music.setAttribute('aria-pressed', String(on));
    music.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  };
  audio.addEventListener('play', syncBtn);
  audio.addEventListener('pause', syncBtn);
  music.addEventListener('click', () => {
    if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(syncBtn); }
    else audio.pause();
  });

  function reveal() {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
  }

  function floatHearts() {
    if (calm) return;
    const g = ['♥', '♡', '✿', '✦'];
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('span');
      s.className = 'h';
      s.textContent = g[i % 4];
      s.style.cssText = `left:${Math.random() * 96}%;font-size:${12 + Math.random() * 14}px;` +
        `animation-duration:${13 + Math.random() * 10}s;animation-delay:-${Math.random() * 20}s`;
      hearts.appendChild(s);
    }
  }

  // tiny heart pops wherever she taps
  main.addEventListener('pointerdown', e => {
    if (calm || e.target.closest('button')) return;
    const p = document.createElement('span');
    p.className = 'pop';
    p.textContent = '♥';
    p.style.left = e.clientX + 'px';
    p.style.top = e.clientY + 'px';
    p.addEventListener('animationend', () => p.remove());
    document.body.appendChild(p);
  });

  // first tap: must start audio synchronously inside this handler (iOS Safari)
  env.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    audio.volume = 0.85;
    const p = audio.play();
    if (p && p.catch) p.catch(syncBtn);

    intro.classList.add('opened');
    env.classList.add('open');                       // flap opens, letter slides up
    setTimeout(() => {                               // zoom into letter + black -> pink
      intro.classList.add('zoom');
      body.classList.add('revealed');
      const t = document.querySelector('meta[name=theme-color]');
      if (t) t.content = '#fde4ea';
    }, 1900);
    setTimeout(() => {                               // show scrollable letter
      main.classList.add('show');
      body.classList.remove('locked');
      window.scrollTo(0, 0);
      music.hidden = false;
      syncBtn();
      floatHearts();
      reveal();
    }, 3100);
    setTimeout(() => intro.classList.add('gone'), 3300);
    setTimeout(() => intro.remove(), 4500);
  });
})();
