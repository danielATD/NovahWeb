/* ============================================
   NOVAH WEB — Interactions & Animations
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  // --- Particle Canvas (subtle tech grid) ---
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [], w, h;
    const COUNT = 50, MAX_D = 130;
    let mouse = { x: null, y: null };

    function resize() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
    function init() {
      particles = [];
      for (let i = 0; i < COUNT; i++) {
        particles.push({ x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3, r: Math.random()*1.5+0.5, o: Math.random()*0.4+0.1 });
      }
    }
    function draw() {
      ctx.clearRect(0,0,w,h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(59,130,246,${p.o})`; ctx.fill();
        for (let j = i+1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x-p2.x, dy = p.y-p2.y, dist = Math.sqrt(dx*dx+dy*dy);
          if (dist < MAX_D) {
            ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p2.x,p2.y);
            ctx.strokeStyle = `rgba(37,99,235,${0.06*(1-dist/MAX_D)})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
        if (mouse.x !== null) {
          const mdx = p.x-mouse.x, mdy = p.y-mouse.y, md = Math.sqrt(mdx*mdx+mdy*mdy);
          if (md < 180) {
            ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(mouse.x,mouse.y);
            ctx.strokeStyle = `rgba(59,130,246,${0.1*(1-md/180)})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    canvas.addEventListener('mousemove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top; });
    canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
    window.addEventListener('resize', () => { resize(); init(); });
    resize(); init(); draw();
  }

  // --- Scroll Reveal ---
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));

  // --- Nav Scroll ---
  const navBg = document.getElementById('nav-bg');
  window.addEventListener('scroll', () => {
    navBg.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // --- Mobile Menu ---
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('open');
      document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('active'); links.classList.remove('open'); document.body.style.overflow = '';
    }));
  }

  // --- FAQ ---
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const ans = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(fi => { fi.classList.remove('open'); fi.querySelector('.faq-a').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
    });
  });

  // --- Counter ---
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target, target = parseInt(el.dataset.count);
        let cur = 0; const step = target / 35;
        const timer = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(timer); }
          el.textContent = Math.floor(cur) + '+';
        }, 25);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(c => counterObs.observe(c));

  // --- Work Item Hover Preview ---
  const preview = document.getElementById('work-preview');
  const previewImg = preview ? preview.querySelector('img') : null;
  document.querySelectorAll('.work-item[data-img]').forEach(item => {
    item.addEventListener('mouseenter', () => {
      const src = item.dataset.img;
      if (previewImg && src) { previewImg.src = src; preview.classList.add('visible'); }
    });
    item.addEventListener('mousemove', e => {
      if (preview) { preview.style.left = e.clientX + 20 + 'px'; preview.style.top = e.clientY - 120 + 'px'; }
    });
    item.addEventListener('mouseleave', () => { if (preview) preview.classList.remove('visible'); });
  });

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const t = document.querySelector(id);
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
    });
  });

});
