/* index.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc;

  /* ---------- 輪播橫幅 ---------- */
  SG.data.load('banners').then(function (d) {
    var items = d.items, n = items.length, cur = 0, timer = null, paused = false;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var track = document.getElementById('banner-track'), dots = document.getElementById('banner-dots');
    var bannerEl = document.getElementById('banner');
    var pad = function (i) { return String(i).padStart(2, '0'); };
    document.getElementById('banner-total').textContent = pad(n);
    track.innerHTML = items.map(function (b, i) {
      var label = 'role="group" aria-roledescription="slide" aria-label="第 ' + (i + 1) + ' 張，共 ' + n + ' 張"';
      if (b.type === 'image') {
        return '<div class="slide absolute inset-0" ' + label + ' style="background:' + (b.bg || '#1E293B') + '">'
          + '<a href="' + esc(b.href || '#') + '" class="absolute inset-0 flex items-center justify-center pb-36 md:pb-40">'
          + '<img data-drive="' + esc(b.image) + '" data-width="1920" alt="' + esc(b.alt) + '" class="w-full max-w-[1600px] h-auto max-h-full object-contain"' + (i ? '' : ' loading="eager"') + '></a></div>';
      }
      return '<div class="slide absolute inset-0" ' + label + '>'
        + '<div class="img-frame absolute inset-0 !bg-slate-800"><img data-drive="' + esc(b.image) + '" data-width="1920" alt="' + esc(b.alt) + '" class="kb absolute inset-0"' + (i ? '' : ' loading="eager" fetchpriority="high"') + '></div>'
        + '<div class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/5" aria-hidden="true"></div>'
        + '<div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" aria-hidden="true"></div>'
        + '<div class="relative h-full max-w-7xl mx-auto px-5 md:px-6 flex flex-col justify-center pb-36 md:pb-40">'
        + '<p class="slide-in inline-flex self-start items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/25 px-4 py-1.5 text-sm font-bold"><span class="w-2 h-2 rounded-full bg-[#F37021]"></span>' + esc(b.eyebrow) + '</p>'
        + '<' + (i ? 'h2' : 'h1') + ' class="slide-in mt-5 font-display text-[2.1rem] leading-[1.25] sm:text-5xl lg:text-6xl lg:leading-[1.18] font-bold max-w-5xl text-balance drop-shadow-lg">' + b.title + '</' + (i ? 'h2' : 'h1') + '>'
        + '<p class="slide-in mt-5 text-base md:text-xl text-white/90 max-w-2xl">' + esc(b.text) + '</p>'
        + '<div class="slide-in mt-8 flex flex-wrap gap-3">' + (b.cta || []).map(function (c) {
          return '<a href="' + esc(c.href) + '" class="btn ' + (c.primary ? 'btn-primary' : 'bg-white/15 backdrop-blur border border-white/40 text-white hover:bg-white hover:text-slate-900') + '">' + esc(c.label) + (c.primary ? ' ' + SG.icon('arrow', 'w-4 h-4') : '') + '</a>';
        }).join('') + '</div></div></div>';
    }).join('');
    dots.innerHTML = items.map(function (b, i) {
      return '<button type="button" class="dot relative h-11 w-7 md:w-12 group" aria-label="第 ' + (i + 1) + ' 張橫幅"><span class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-white/35 overflow-hidden"><span class="dot-fill absolute inset-y-0 left-0 w-0 bg-white"></span></span></button>';
    }).join('');
    SG.drive.hydrate(track);
    var slides = track.querySelectorAll('.slide'), dotBtns = dots.querySelectorAll('.dot');

    function show(i) {
      cur = (i + n) % n;
      slides.forEach(function (s, k) {
        var on = k === cur;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        s.querySelectorAll('a,button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      });
      dotBtns.forEach(function (d, k) {
        d.setAttribute('aria-current', k === cur ? 'true' : 'false');
        var f = d.querySelector('.dot-fill');
        f.style.transition = 'none'; f.style.width = k < cur ? '100%' : '0';
        if (k === cur) {
          void f.offsetWidth;
          if (!paused && !reduce) { f.style.transition = 'width ' + d.ownerDocument.defaultView.SG_INTERVAL + 'ms linear'; f.style.width = '100%'; }
          else f.style.width = '100%';
        }
      });
      document.getElementById('banner-cur').textContent = pad(cur + 1);
      schedule();
    }
    window.SG_INTERVAL = d.interval || 6500;
    function schedule() {
      clearTimeout(timer);
      if (!paused && !reduce) timer = setTimeout(function () { show(cur + 1); }, window.SG_INTERVAL);
    }
    function setPaused(p, byUser) {
      paused = p;
      var btn = document.getElementById('banner-pause');
      btn.setAttribute('aria-pressed', String(p));
      btn.setAttribute('aria-label', p ? '播放輪播' : '暫停輪播');
      btn.querySelector('.i-pause').classList.toggle('hidden', p);
      btn.querySelector('.i-play').classList.toggle('hidden', !p);
      if (byUser) bannerEl.dataset.userPaused = p ? '1' : '';
      show(cur);
    }
    if (reduce) setPaused(true, true);
    document.getElementById('banner-prev').addEventListener('click', function () { show(cur - 1); });
    document.getElementById('banner-next').addEventListener('click', function () { show(cur + 1); });
    document.getElementById('banner-pause').addEventListener('click', function () { setPaused(!paused, true); });
    dotBtns.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
    /* 滑鼠移入或鍵盤焦點在橫幅內時暫停（WCAG 2.2.2） */
    bannerEl.addEventListener('mouseenter', function () { if (!bannerEl.dataset.userPaused) { paused = true; clearTimeout(timer); } });
    bannerEl.addEventListener('mouseleave', function () { if (!bannerEl.dataset.userPaused) { paused = false; show(cur); } });
    bannerEl.addEventListener('focusin', function () { if (!bannerEl.dataset.userPaused) { paused = true; clearTimeout(timer); } });
    /* 手機左右滑動 */
    var x0 = null;
    track.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    track.addEventListener('pointerup', function (e) {
      if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else schedule(); });
    show(0);
  });

  /* 年數依今年自動計算 */
  var y = new Date().getFullYear();
  document.getElementById('years-since').dataset.count = y - 1992;
  document.getElementById('uni-years').dataset.count = y - 1993;

  /* ---------- Bento Grid ---------- */
  var layout = {
    dementia: 'lg:col-span-2 lg:row-span-2 sm:col-span-2 lg:order-first feature',
    longterm: 'lg:col-span-2 sm:col-span-2 wide',
    caregiver: '', cancer: '', banban: '', independent: '', 'senior-uni': '', scholarship: ''
  };
  SG.data.load('services').then(function (d) {
    var html = d.items.map(function (s, i) {
      var cls = layout[s.id] || '';
      var feature = cls.indexOf('feature') > -1, wide = cls.indexOf('wide') > -1;
      if (feature) {
        return '<article class="reveal card card-hover relative overflow-hidden min-h-[460px] lg:min-h-0 flex flex-col justify-end ' + cls + ' !border-0 !bg-slate-800 text-white">'
          + '<div class="img-frame absolute inset-0"><img data-drive="' + s.image + '" data-width="1200" alt="' + esc(s.name) + '服務情境" class="absolute inset-0"></div>'
          + '<div class="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/45 to-slate-900/0" aria-hidden="true"></div>'
          + '<div class="relative p-8 md:p-10">'
          + '<span class="w-12 h-12 grid place-items-center rounded-2xl bg-[#F37021] text-[#1E293B] mb-5">' + SG.icon(s.icon, 'w-6 h-6') + '</span>'
          + '<h3 class="text-3xl md:text-4xl font-bold font-display text-white"><a href="services.html#' + s.id + '" class="stretched-link">' + esc(s.name) + '</a></h3>'
          + '<p class="mt-3 text-lg text-white/90 max-w-md">' + esc(s.tagline) + '</p>'
          + '<ul class="mt-5 flex flex-wrap gap-2">' + s.features.slice(0, 4).map(function (f) { return '<li class="rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm">' + esc(f.name) + '</li>'; }).join('') + '</ul>'
          + '</div></article>';
      }
      if (wide) {
        return '<article class="reveal card card-hover relative overflow-hidden ' + cls + ' grid sm:grid-cols-2">'
          + '<div class="p-8 flex flex-col">'
          + '<span class="w-12 h-12 grid place-items-center rounded-2xl bg-orange-50 text-[#C2410C]">' + SG.icon(s.icon, 'w-6 h-6') + '</span>'
          + '<h3 class="mt-5 text-2xl font-bold"><a href="services.html#' + s.id + '" class="stretched-link">' + esc(s.name) + '</a></h3>'
          + '<p class="mt-2 text-slate-600 flex-1">' + esc(s.tagline) + '</p>'
          + '<span class="card-arrow mt-5 w-11 h-11 grid place-items-center rounded-full bg-stone-100">' + SG.icon('arrow') + '</span></div>'
          + '<div class="img-frame relative min-h-[220px]"><img data-drive="' + s.image + '" data-width="700" alt="' + esc(s.name) + '服務情境" class="absolute inset-0"></div></article>';
      }
      return '<article class="reveal reveal-delay-' + (i % 4) + ' card card-hover relative p-7 flex flex-col">'
        + '<span class="w-12 h-12 grid place-items-center rounded-2xl bg-orange-50 text-[#C2410C]">' + SG.icon(s.icon, 'w-6 h-6') + '</span>'
        + '<h3 class="mt-5 text-xl font-bold leading-snug"><a href="services.html#' + s.id + '" class="stretched-link">' + esc(s.name) + '</a></h3>'
        + '<p class="mt-2 text-slate-600 text-[0.95rem] flex-1">' + esc(s.tagline) + '</p>'
        + '<span class="card-arrow mt-5 w-10 h-10 grid place-items-center rounded-full bg-stone-100">' + SG.icon('arrow', 'w-4 h-4') + '</span></article>';
    }).join('');
    var box = document.getElementById('bento');
    box.innerHTML = html; SG.drive.hydrate(box); SG.reveal(box);
  });

  /* ---------- 最新動態 + 愛的故事 + 影片 ---------- */
  Promise.all([SG.data.news(), SG.data.load('news')]).then(function (r) {
    var items = r[0], videos = r[1].videos || [];
    var news = items.filter(function (n) { return ['最新公告', '活動花絮', '媒體報導'].indexOf(n.category) > -1; });
    var f = news[0], rest = news.slice(1, 5);
    var box = document.getElementById('home-news');
    box.innerHTML =
      '<article class="reveal lg:col-span-7 card card-hover relative overflow-hidden flex flex-col">'
      + '<div class="img-frame aspect-[16/9]"><img data-drive="' + esc(f.image) + '" data-width="1200" alt="' + esc(f.title) + '"></div>'
      + '<div class="p-7 md:p-8"><p class="flex items-center gap-3 text-sm"><span class="rounded-full bg-orange-50 text-[#C2410C] font-bold px-3 py-0.5">' + esc(f.category) + '</span><time class="text-slate-600" datetime="' + f.date + '">' + f.date.replace(/-/g, '.') + '</time></p>'
      + '<h3 class="mt-3 text-2xl font-bold leading-snug"><a href="' + esc(f.link) + '" class="stretched-link" target="_blank" rel="noopener">' + esc(f.title) + '</a></h3>'
      + '<p class="mt-3 text-slate-600 line-clamp-3">' + esc(f.summary) + '</p></div></article>'
      + '<ul class="lg:col-span-5 flex flex-col gap-3">' + rest.map(function (n, i) {
        return '<li class="reveal reveal-delay-' + (i + 1) + ' card card-hover relative flex gap-4 p-3 pr-5 items-center">'
          + '<div class="img-frame w-28 h-24 md:w-32 md:h-24 rounded-2xl shrink-0"><img data-drive="' + esc(n.image) + '" data-width="400" alt=""></div>'
          + '<div class="min-w-0"><p class="text-xs text-slate-600"><span class="font-bold text-[#C2410C]">' + esc(n.category) + '</span>・<time datetime="' + n.date + '">' + n.date.replace(/-/g, '.') + '</time></p>'
          + '<h3 class="mt-1 font-bold leading-snug line-clamp-2"><a href="' + esc(n.link) + '" class="stretched-link" target="_blank" rel="noopener">' + esc(n.title) + '</a></h3></div></li>';
      }).join('') + '</ul>';
    SG.drive.hydrate(box); SG.reveal(box);

    var love = items.filter(function (n) { return n.category === '愛的故事'; });
    var track = document.getElementById('love-track');
    track.innerHTML = love.map(function (n) {
      return '<li class="snap-start shrink-0 w-[80vw] sm:w-[22rem]"><article class="card card-hover relative overflow-hidden h-full flex flex-col">'
        + '<div class="img-frame aspect-[4/3]"><img data-drive="' + esc(n.image) + '" data-width="600" alt=""></div>'
        + '<div class="p-6 flex-1 flex flex-col"><h3 class="text-xl font-bold"><a href="' + esc(n.link) + '" class="stretched-link" target="_blank" rel="noopener">' + esc(n.title) + '</a></h3>'
        + '<p class="mt-3 text-slate-600 line-clamp-3 font-display">「' + esc(n.summary) + '」</p></div></article></li>';
    }).join('');
    SG.drive.hydrate(track);
    document.querySelectorAll('[data-scroll]').forEach(function (b) {
      b.addEventListener('click', function () { track.scrollBy({ left: track.clientWidth * 0.8 * b.dataset.scroll, behavior: 'smooth' }); });
    });

    /* 影片：點擊後才載入 YouTube（隱私與效能） */
    var v = videos[0];
    if (v) {
      var hv = document.getElementById('home-video');
      hv.innerHTML = '<button type="button" class="group relative block w-full aspect-video rounded-[2rem] overflow-hidden bg-slate-800" aria-label="播放影片：' + esc(v.title) + '">'
        + '<img src="https://img.youtube.com/vi/' + v.youtube + '/hqdefault.jpg" alt="" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition">'
        + '<span class="absolute inset-0 grid place-items-center"><span class="w-20 h-20 rounded-full bg-white/95 grid place-items-center text-[#C2410C] shadow-xl group-hover:scale-110 transition">' + SG.icon('play', 'w-10 h-10') + '</span></span>'
        + '<span class="absolute left-0 right-0 bottom-0 p-6 text-left text-white font-bold bg-gradient-to-t from-black/70">' + esc(v.title) + '</span></button>';
      hv.querySelector('button').addEventListener('click', function () {
        hv.innerHTML = '<div class="aspect-video rounded-[2rem] overflow-hidden"><iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/' + v.youtube + '?autoplay=1" title="' + esc(v.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      });
    }
  });
});
