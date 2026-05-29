(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('nexus-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  function syncThemeButtons(){
    const isDark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.classList.toggle('dark', isDark));
  }
  syncThemeButtons();

  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('splashScreen')?.classList.add('hide'), 450);
  });

  document.addEventListener('click', (ev) => {
    const themeBtn = ev.target.closest('[data-theme-toggle]');
    if (themeBtn) {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('nexus-theme', next);
      syncThemeButtons();
      return;
    }

    const trigger = ev.target.closest('[data-dropdown-trigger]');
    if (trigger) {
      ev.stopPropagation();
      const id = trigger.getAttribute('data-dropdown-trigger');
      const menu = document.getElementById(id);
      document.querySelectorAll('.dropdown-menu.open').forEach(m => { if (m !== menu) m.classList.remove('open'); });
      menu?.classList.toggle('open');
      return;
    }

    if (!ev.target.closest('.dropdown-menu')) {
      document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
    }
  });

  function updateOffline(){
    document.getElementById('offlineBanner')?.classList.toggle('show', !navigator.onLine);
  }
  window.addEventListener('online', updateOffline);
  window.addEventListener('offline', updateOffline);
  updateOffline();

  const carousel = document.getElementById('mainCarousel');
  if (carousel) {
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const dots = [...carousel.querySelectorAll('.carousel-dot')];
    let index = Math.max(0, slides.findIndex(s => s.classList.contains('active')));
    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    };
    carousel.querySelector('.carousel-btn-prev')?.addEventListener('click', () => show(index - 1));
    carousel.querySelector('.carousel-btn-next')?.addEventListener('click', () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    setInterval(() => show(index + 1), 6500);
  }

  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-item,.bottom-nav-item').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === current) a.classList.add('active');
  });
})();
