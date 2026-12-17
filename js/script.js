// KejarOrder — kejarorder.web.id
(function () {
  'use strict';

  // Navbar shadow saat scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar && navbar.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((i) => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Animasi hitung angka di hero
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const countObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(e.target);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => countObs.observe(c));
  } else {
    counters.forEach((c) => (c.textContent = c.dataset.count));
  }

  // Animasi muncul saat di-scroll
  const revealTargets = document.querySelectorAll(
    '.problem-card, .fitur-card, .step, .manfaat-card, .testi-card, .harga-card, .dashboard-mockup, .dashboard-benefit'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => revealObs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  // Form pendaftaran: tujuan diatur lewat atribut data-daftar-url di HTML
  const form = document.getElementById('ctaForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('namaWorkshop').value.trim();
      const wa = document.getElementById('noWA').value.trim();
      const target = form.dataset.daftarUrl || '';
      const text = `Halo KejarOrder, saya mau daftar.\nNama workshop: ${nama}\nNo. WA: ${wa}`;
      if (target.includes('wa.me')) {
        const sep = target.includes('?') ? '&' : '?';
        window.open(`${target}${sep}text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      } else if (target) {
        window.open(target, '_blank', 'noopener');
      }
      const note = document.getElementById('ctaNote');
      if (note) note.innerHTML = '✅ Terima kasih! Data Anda sudah kami terima. Tim kami akan menghubungi Anda.';
    });
  }
})();
