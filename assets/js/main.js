/* ==========================================================
   Portafolio Matias Minig — JS
   Sin dependencias extra: solo Bootstrap (para el menú móvil).
   1. Tema claro/oscuro
   2. Navbar con sombra al hacer scroll
   3. Link activo según la sección visible
   4. Cerrar menú móvil al elegir una opción
   5. Animación de aparición (reveal)
   6. Caso de estudio (filtros + visor)
   7. Año del footer
   ========================================================== */
(() => {
  'use strict';

  const $ = (sel, all = false) =>
    all ? [...document.querySelectorAll(sel)] : document.querySelector(sel);

  /* 1. Tema claro/oscuro ------------------------------------ */
  const root = document.documentElement;
  const themeBtn = $('#themeToggle');

  const paintThemeIcon = () => {
    const dark = root.getAttribute('data-bs-theme') === 'dark';
    themeBtn.innerHTML = dark
      ? '<i class="bi bi-sun" aria-hidden="true"></i>'
      : '<i class="bi bi-moon-stars" aria-hidden="true"></i>';
  };

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* modo privado */ }
    paintThemeIcon();
  });
  if (themeBtn) paintThemeIcon();

  /* 2. Navbar con sombra ------------------------------------ */
  const nav = $('#siteNav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 3. Link activo según sección ---------------------------- */
  const links = $('.site-nav .nav-link', true);
  const sections = links
    .map(l => $(l.getAttribute('href')))
    .filter(Boolean);

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l =>
        l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* 4. Cerrar menú móvil ------------------------------------ */
  const menu = $('#navMenu');
  links.forEach(l => l.addEventListener('click', () => {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  }));

  /* 5. Reveal ----------------------------------------------- */
  const revealEls = $('.reveal', true);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* 6. Casos de estudio: filtros y visor de pantallas -------- */
  // Cada sección .case tiene sus propios filtros y su propia galería.
  $('.case', true).forEach(section => {
    const filters = [...section.querySelectorAll('.screen-filters .filter')];
    const screens = [...section.querySelectorAll('.screens .screen')];
    filters.forEach(btn => btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filters.forEach(b => b.classList.toggle('active', b === btn));
      screens.forEach(s => s.classList.toggle('is-hidden',
        f !== 'all' && s.dataset.group !== f));
    }));
  });

  // Selector de modo oscuro/claro de las pantallas (CaliX)
  $('.case', true).forEach(section => {
    const modeBtns = [...section.querySelectorAll('.mode-btn')];
    if (!modeBtns.length) return;
    modeBtns.forEach(btn => btn.addEventListener('click', () => {
      const mode = btn.dataset.mode; // "dark" | "light"
      modeBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn);
      });
      section.classList.toggle('is-light', mode === 'light');
      section.querySelectorAll('img[data-dark]').forEach(img => { img.src = img.dataset[mode]; });
      section.querySelectorAll('.screen-btn[data-dark]').forEach(b => { b.dataset.src = b.dataset[mode]; });
    }));
  });

  const modalEl = $('#screenModal');
  if (modalEl) {
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const img = $('#screenImg'), title = $('#screenTitle'), count = $('#screenCount');
    let list = [], idx = 0;

    const show = i => {
      idx = (i + list.length) % list.length;
      const b = list[idx];
      img.src = b.dataset.src;
      img.alt = 'Pantalla de ' + b.dataset.app + ': ' + b.dataset.title;
      title.textContent = b.dataset.app + ' · ' + b.dataset.title;
      count.textContent = (idx + 1) + ' / ' + list.length;
      modalEl.querySelector('.modal-body').scrollTop = 0;
    };

    $('.screen-btn', true).forEach(btn => btn.addEventListener('click', () => {
      // navega solo dentro de la galería de ese caso y del filtro activo
      const gallery = btn.closest('.screens');
      list = [...gallery.querySelectorAll('.screen:not(.is-hidden) .screen-btn')];
      show(list.indexOf(btn));
      modal.show();
    }));
    $('#screenPrev').addEventListener('click', () => show(idx - 1));
    $('#screenNext').addEventListener('click', () => show(idx + 1));
    modalEl.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* 7. Año -------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
