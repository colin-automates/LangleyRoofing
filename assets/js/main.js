// ============================================
// LANGLEY ROOFING — INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('progressBar');

  function onScroll(){
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);

    // progress bar
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';

    // hero subtle zoom-out parallax
    const heroImg = document.getElementById('heroImg');
    if (heroImg){
      const heroHeight = window.innerHeight;
      if (y < heroHeight){
        const scale = 1.08 - Math.min(y / heroHeight, 1) * 0.08;
        const translate = y * 0.25;
        heroImg.style.transform = `scale(${scale}) translateY(${translate}px)`;
      }
    }

    // parallax banner image
    const parallaxImg = document.getElementById('parallaxImg');
    if (parallaxImg){
      const rect = parallaxImg.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0){
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const shift = (progress - 0.5) * 80;
        parallaxImg.style.transform = `translateY(${shift}px)`;
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    if (isOpen){
      mainNav.style.cssText = `
        display:flex; position:fixed; top:72px; left:16px; right:16px;
        flex-direction:column; background:#fff; padding:16px;
        border-radius:18px; box-shadow:0 24px 48px rgba(11,13,16,.18); gap:4px;`;
    } else {
      mainNav.removeAttribute('style');
    }
  });
  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mainNav.removeAttribute('style');
    });
  });

  /* ---------- Scroll reveal via IntersectionObserver ---------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-clip, .reveal-line');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.trust-num');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        animateCounter(entry.target);
        counterIO.unobserve(entry.target);
      }
    });
  }, { threshold:0.5 });
  counters.forEach(c => counterIO.observe(c));

  function animateCounter(el){
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();
    function tick(now){
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Smooth anchor scrolling with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior:'smooth' });
    });
  });

  /* ---------- Contact form (demo submit) ---------- */
  const form = document.getElementById('contactForm');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
          form.reset();
        }, 2200);
      }, 900);
    });
  }

});
