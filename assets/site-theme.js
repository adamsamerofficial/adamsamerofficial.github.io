(function () {
  // Sync Dark/Light theme with homepage localStorage key ('adam_theme')
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    var btn = document.getElementById('adamThemeBtn');
    if (!btn) return;
    btn.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  try {
    if (localStorage.getItem('adam_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (_) {}

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Add Dark/Light toggle button inside .top-in
    var topIn = document.querySelector('.top-in');
    if (topIn && !document.getElementById('adamThemeBtn')) {
      var btn = document.createElement('button');
      btn.id = 'adamThemeBtn';
      btn.type = 'button';
      btn.className = 'adam-theme-btn';
      btn.setAttribute('aria-label', 'تبديل الوضع الداكن والفاتح');
      btn.addEventListener('click', function () {
        var next = !document.documentElement.classList.contains('dark');
        applyTheme(next);
        try { localStorage.setItem('adam_theme', next ? 'dark' : 'light'); } catch (_) {}
      });
      topIn.appendChild(btn);
      applyTheme(document.documentElement.classList.contains('dark'));
    }

    // 2. Native Lightbox for all gallery images (.gal img, .shot img)
    var imgs = document.querySelectorAll('.gal img, .shot img');
    if (imgs.length) {
      var dlg = document.createElement('dialog');
      dlg.className = 'adam-lb';
      dlg.innerHTML = '<button class="lb-close" type="button" aria-label="إغلاق">×</button><img src="" alt="">';
      document.body.appendChild(dlg);
      var dlgImg = dlg.querySelector('img');
      dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

      imgs.forEach(function (img) {
        img.addEventListener('click', function () {
          dlgImg.src = img.currentSrc || img.src;
          dlgImg.alt = img.alt || '';
          dlg.showModal();
        });
      });
    }
  });
})();

/* Visible Storm Rain & Lightning across subpages */
document.addEventListener('DOMContentLoaded', function(){ (function initWinterRain() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const old = document.getElementById('rainCanvas');
  if (old) old.remove();
  const c = document.createElement('canvas');
  c.id = 'rainCanvas';
  c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9998;transition:opacity .3s ease;';
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  let w = 0, h = 0, drops = [], splashes = [], bolt = null, flashAlpha = 0, nextBoltAt = performance.now() + 2600;
  let active = localStorage.getItem('adam_rain') !== 'off';
  c.style.opacity = active ? '1' : '0';

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    const n = Math.min(120, Math.max(55, Math.floor(w / 11)));
    drops = Array.from({ length: n }, () => ({
      x: Math.random() * (w + 220) - 110,
      y: Math.random() * h,
      len: Math.random() * 20 + 16,
      vy: Math.random() * 8 + 11,
      vx: -2.4 - Math.random() * 1.2,
      lw: Math.random() * 1.0 + 1.4,
      a: Math.random() * 0.32 + 0.34
    }));
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function makeBolt() {
    const startX = w * (0.15 + Math.random() * 0.70);
    const segs = [];
    let x = startX, y = 0;
    const endY = h * (0.48 + Math.random() * 0.28);
    while (y < endY) {
      const nx = x + (Math.random() - 0.5) * 68;
      const ny = y + 26 + Math.random() * 34;
      segs.push([x, y, nx, ny, 3.2]);
      if (Math.random() < 0.32) {
        let bx = nx, by = ny;
        for (let k = 0; k < 3; k++) {
          const bnx = bx + (Math.random() - 0.5) * 52;
          const bny = by + 18 + Math.random() * 24;
          segs.push([bx, by, bnx, bny, 1.5]);
          bx = bnx; by = bny;
        }
      }
      x = nx; y = ny;
    }
    bolt = { segs, life: 1.0 };
    flashAlpha = 0.32;
  }

  const btn = document.getElementById('rainToggle');
  if (btn) {
    btn.style.opacity = active ? '1' : '0.45';
    btn.addEventListener('click', () => {
      active = !active;
      c.style.opacity = active ? '1' : '0';
      btn.style.opacity = active ? '1' : '0.45';
      try { localStorage.setItem('adam_rain', active ? 'on' : 'off'); } catch (_) {}
      if (active) makeBolt();
    });
  }

  function loop(now) {
    ctx.clearRect(0, 0, w, h);
    if (active) {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark' || document.documentElement.classList.contains('dark');

      // Trigger periodic lightning + sky flash
      if (now >= nextBoltAt) {
        makeBolt();
        nextBoltAt = now + 4500 + Math.random() * 4500;
      }

      // Sky lightning flash overlay
      if (flashAlpha > 0.005) {
        ctx.fillStyle = dark ? `rgba(210,235,255,${flashAlpha})` : `rgba(180,210,255,${flashAlpha * 0.7})`;
        ctx.fillRect(0, 0, w, h);
        flashAlpha *= 0.84;
      }

      // Forked lightning bolt
      if (bolt && bolt.life > 0.02) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.shadowColor = dark ? '#7DD3FC' : '#38BDF8';
        ctx.shadowBlur = 24;
        for (const [x1, y1, x2, y2, lw] of bolt.segs) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          ctx.lineWidth = lw * 2.2;
          ctx.strokeStyle = `rgba(125,211,252,${bolt.life * 0.55})`;
          ctx.stroke();
          ctx.lineWidth = lw;
          ctx.strokeStyle = `rgba(255,255,255,${bolt.life})`;
          ctx.stroke();
        }
        ctx.restore();
        bolt.life *= 0.84;
      }

      // Crisp falling rain streaks
      ctx.lineCap = 'round';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y += d.vy;
        d.x += d.vx;
        if (d.y > h + 20 || d.x < -30) {
          if (Math.random() < 0.25) splashes.push({ x: d.x, y: h - 4, r: 2, a: 0.45 });
          d.y = -24 - Math.random() * 80;
          d.x = Math.random() * (w + 220);
        }
        ctx.beginPath();
        ctx.lineWidth = d.lw;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.vx * 2.1, d.y + d.len);
        ctx.strokeStyle = dark ? `rgba(195,228,255,${d.a})` : `rgba(45,78,122,${d.a * 0.88})`;
        ctx.stroke();
      }

      // Subtle bottom splash ripples
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        s.r += 0.9; s.a *= 0.86;
        if (s.a < 0.03) { splashes.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r * 2.2, s.r * 0.6, 0, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? `rgba(195,228,255,${s.a})` : `rgba(45,78,122,${s.a})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})(); });
/* Google Analytics 4 (G-2C73WP6ZG9) across all subpages */
(function () {
  if (window.__adamGaLoaded) return;
  window.__adamGaLoaded = true;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-2C73WP6ZG9';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', 'G-2C73WP6ZG9');
})();