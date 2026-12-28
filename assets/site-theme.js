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

/* Festive subtle snow across subpages */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('snowCanvas')) return;
    var c = document.createElement('canvas');
    c.id = 'snowCanvas';
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:50;';
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), w, h, flakes = [];
    function rz() {
      w = c.width = window.innerWidth; h = c.height = window.innerHeight;
      var n = Math.min(44, Math.max(20, Math.floor(w / 32)));
      flakes = Array.from({ length: n }, function () {
        return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.5 + 1.1, vy: Math.random() * 0.75 + 0.3, vx: (Math.random() - 0.5) * 0.4, a: Math.random() * 0.5 + 0.25 };
      });
    }
    rz(); window.addEventListener('resize', rz, { passive: true });
    function loop() {
      ctx.clearRect(0, 0, w, h);
      var dark = document.documentElement.classList.contains('dark');
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy; f.x += f.vx + Math.sin(f.y * 0.012) * 0.2;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? 'rgba(255,255,255,' + f.a + ')' : 'rgba(130,165,195,' + (f.a * 0.8) + ')';
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });
})();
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