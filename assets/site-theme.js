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

/* Subtle realistic winter rain across subpages */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('rainCanvas')) return;
    var c = document.createElement('canvas');
    c.id = 'rainCanvas';
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:50;transition:opacity .3s ease;';
    if (localStorage.getItem('adam_rain') === 'off') c.style.opacity = '0';
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), w, h, drops = [];
    function rz() {
      w = c.width = window.innerWidth; h = c.height = window.innerHeight;
      var n = Math.min(70, Math.max(32, Math.floor(w / 18)));
      drops = Array.from({ length: n }, function () {
        return {
          x: Math.random() * (w + 160) - 80,
          y: Math.random() * h,
          len: Math.random() * 14 + 10,
          vy: Math.random() * 5.5 + 7.5,
          vx: -1.6 - Math.random() * 0.9,
          a: Math.random() * 0.28 + 0.14
        };
      });
    }
    rz(); window.addEventListener('resize', rz, { passive: true });
    function loop() {
      ctx.clearRect(0, 0, w, h);
      if (c.style.opacity !== '0') {
        var dark = document.documentElement.classList.contains('dark');
        ctx.lineWidth = 1.25;
        ctx.lineCap = 'round';
        for (var i = 0; i < drops.length; i++) {
          var d = drops[i];
          d.y += d.vy; d.x += d.vx;
          if (d.y > h + 20 || d.x < -30) { d.y = -20 - Math.random() * 80; d.x = Math.random() * (w + 180); }
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.vx * 1.8, d.y + d.len);
          ctx.strokeStyle = dark ? 'rgba(186,220,255,' + d.a + ')' : 'rgba(90,125,165,' + (d.a * 0.85) + ')';
          ctx.stroke();
        }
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