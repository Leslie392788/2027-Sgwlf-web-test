/* news.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc, PAGE = 9;
  var params = new URLSearchParams(location.search);
  var state = { cat: params.get('cat') || '全部', q: params.get('q') || '', shown: PAGE };
  var all = [], cats = [];
  var grid = document.getElementById('grid'), catBox = document.getElementById('cats');
  var more = document.getElementById('more'), count = document.getElementById('count'), q = document.getElementById('q');
  q.value = state.q;

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.cat !== '全部') p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
  }
  function card(n) {
    return '<article class="card card-hover relative overflow-hidden flex flex-col">'
      + '<div class="img-frame aspect-[16/10]"><img data-drive="' + esc(n.image) + '" data-width="700" alt=""></div>'
      + '<div class="p-6 flex-1 flex flex-col">'
      + '<p class="flex items-center gap-3 text-sm"><span class="rounded-full bg-orange-50 text-[#B45309] font-bold px-3 py-0.5">' + esc(n.category) + '</span><time class="text-slate-600" datetime="' + esc(n.date) + '">' + esc(n.date).replace(/-/g, '.') + '</time></p>'
      + '<h2 class="mt-3 text-lg font-bold leading-snug"><a href="' + esc(n.link) + '" class="stretched-link" target="_blank" rel="noopener">' + esc(n.title) + '<span class="sr-only">（另開新視窗）</span></a></h2>'
      + '<p class="mt-2 text-slate-600 text-[0.95rem] line-clamp-3">' + esc(n.summary) + '</p></div></article>';
  }
  function render() {
    var kw = state.q.trim().toLowerCase();
    var list = all.filter(function (n) {
      return (state.cat === '全部' || n.category === state.cat) && (!kw || (n.title + n.summary).toLowerCase().indexOf(kw) > -1);
    });
    catBox.querySelectorAll('[role=tab]').forEach(function (t) {
      var on = t.dataset.cat === state.cat;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      if (on) grid.setAttribute('aria-labelledby', t.id);
    });
    grid.innerHTML = list.length ? list.slice(0, state.shown).map(card).join('')
      : '<div class="sm:col-span-2 lg:col-span-3 card p-12 text-center"><p class="text-xl font-bold">找不到符合「' + esc(state.q) + '」的消息</p><p class="mt-2 text-slate-600">試試其他關鍵字，或切換分類。</p></div>';
    SG.drive.hydrate(grid);
    count.textContent = '共 ' + list.length + ' 則' + (kw ? '（關鍵字：' + state.q + '）' : '');
    more.hidden = list.length <= state.shown;
    syncUrl();
  }

  Promise.all([SG.data.news(), SG.data.load('news')]).then(function (r) {
    all = r[0];
    cats = ['全部'].concat(r[1].categories || []);
    catBox.innerHTML = cats.map(function (c, i) {
      var n = c === '全部' ? all.length : all.filter(function (x) { return x.category === c; }).length;
      return '<button type="button" role="tab" id="tab-' + i + '" aria-controls="grid" data-cat="' + c + '" class="chip shrink-0 text-sm">' + c + '<span class="text-xs opacity-70">' + n + '</span></button>';
    }).join('');
    catBox.addEventListener('click', function (e) {
      var t = e.target.closest('[role=tab]'); if (!t) return;
      state.cat = t.dataset.cat; state.shown = PAGE; render();
    });
    /* 分頁籤方向鍵操作 */
    catBox.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowLeft'].indexOf(e.key) < 0) return;
      var tabs = [].slice.call(catBox.querySelectorAll('[role=tab]'));
      var i = tabs.indexOf(document.activeElement) + (e.key === 'ArrowRight' ? 1 : -1);
      var t = tabs[(i + tabs.length) % tabs.length]; t.focus(); t.click();
    });
    render();

    var vids = r[1].videos || [];
    var vg = document.getElementById('video-grid');
    vg.innerHTML = vids.map(function (v, i) {
      return '<div class="video-item"><button type="button" data-v="' + i + '" class="group relative block w-full aspect-video rounded-3xl overflow-hidden bg-slate-700" aria-label="播放影片：' + esc(v.title) + '">'
        + '<img src="https://img.youtube.com/vi/' + esc(v.youtube) + '/hqdefault.jpg" alt="" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-500">'
        + '<span class="absolute inset-0 grid place-items-center"><span class="w-16 h-16 rounded-full bg-white/95 grid place-items-center text-[#B45309] shadow-xl group-hover:scale-110 transition">' + SG.icon('play', 'w-8 h-8') + '</span></span></button>'
        + '<p class="mt-3 font-bold leading-snug">' + esc(v.title) + '</p></div>';
    }).join('');
    vg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      var v = vids[+b.dataset.v];
      b.outerHTML = '<div class="aspect-video rounded-3xl overflow-hidden"><iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/' + v.youtube + '?autoplay=1" title="' + esc(v.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
    });
  });

  /* 縮圖載入失敗時改用備用圖（不用 inline onerror，以符合 CSP） */
  document.getElementById('video-grid').addEventListener('error', function (e) { if (e.target.tagName === 'IMG' && !/video-bg/.test(e.target.src)) e.target.src = 'assets/img/video-bg.jpg'; }, true);
  q.form.addEventListener('submit', function (e) { e.preventDefault(); state.q = q.value; state.shown = PAGE; render(); });
  var t;
  q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { state.q = q.value; state.shown = PAGE; render(); }, 200); });
  more.addEventListener('click', function () {
    var first = state.shown; state.shown += PAGE; render();
    var target = grid.children[first]; if (target) { var a = target.querySelector('a'); a && a.focus(); }
  });
  if (location.hash === '#search') setTimeout(function () { q.focus(); }, 300);
});
