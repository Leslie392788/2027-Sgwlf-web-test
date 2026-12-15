/* about.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc, S = SG.config.SITE;

  /* 頁內導覽捲動偵測 */
  var spyLinks = document.querySelectorAll('#about-nav [data-spy]');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      spyLinks.forEach(function (a) { var on = a.dataset.spy === e.target.id; a.classList.toggle('is-active', on); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  spyLinks.forEach(function (a) { var t = document.getElementById(a.dataset.spy); t && spy.observe(t); });

  /* 大事紀（依舊官網資料整理） */
  var T = [
    ['1896', '彰化基督教醫院創立', '宣教師蘭大衛醫師來到彰化行醫，創立彰化醫館（彰化基督教醫院前身）。'],
    ['1928', '切膚之愛', '連瑪玉女士自腿上取下四塊皮膚，蘭大衛醫師為 13 歲的周金耀進行台灣首例植皮手術。'],
    ['1992', '切膚之愛慈善基金成立', '民國 81 年 11 月 14 日，由社會善心人士高信義等人捐助成立。'],
    ['1993', '松年大學彰基分校成立', '落實「老人服務老人」理念，國內唯一具醫院背景的松年大學。'],
    ['1994', '設立切膚之愛獎助學金', '民國 83 年 7 月制定，提攜醫學、護理及神學清寒學子。'],
    ['2003', '財團法人立案', '民國 92 年 7 月 3 日完成內政部「財團法人切膚之愛社會福利慈善事業基金會」立案。'],
    ['2007', '接手咱e厝癌友服務中心', '民國 96 年 1 月 1 日正式接下中心業務，並開創免費假髮製作之始。'],
    ['2009', '開創中部瑞智學堂', '民國 98 年起推展失智症照顧暨家屬支持服務。'],
    ['2013', '失智專責日照中心', '起陸續於彰化縣成立五家「純」失智專責日間照顧中心。'],
    ['2016', 'A 級社區整合型服務中心', '取得衛福部長照推動社區整體照顧模式試辦計畫資格。'],
    ['2025', '第 11 面 TTQS 金牌', '人才發展品質管理系統評核再創紀錄。'],
    ['2026', '全齡照顧社福大樓啟用・翔夢園揭牌', '持續籌建埔心鄉「複合型全人照護園區」與彰化首家 24 小時失智團體家屋。'],
  ];
  document.getElementById('timeline-list').innerHTML = T.map(function (t, i) {
    var right = i % 2 === 1;
    return '<li class="reveal relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14">'
      + '<span class="timeline-dot absolute left-[0.85rem] md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full bg-[#F37021]" aria-hidden="true"></span>'
      + '<div class="' + (right ? 'md:col-start-2' : 'md:text-right') + '">'
      + '<p class="font-display text-4xl md:text-5xl font-bold text-[#C2410C]">' + t[0] + '</p>'
      + '<h3 class="mt-2 text-xl font-bold">' + esc(t[1]) + '</h3>'
      + '<p class="mt-2 text-slate-600">' + esc(t[2]) + '</p></div></li>';
  }).join('');
  SG.reveal(document.getElementById('timeline-list'));

  /* 聯絡資訊 */
  document.getElementById('contact-info').innerHTML = [
    ['pin', '會址', esc(S.address)],
    ['phone', '電話', '<a href="' + SG.tel(S.phone) + '" class="underline underline-offset-4">' + esc(S.phoneDisplay) + '</a>'],
    ['file', '傳真', esc(S.fax)],
    ['mail', 'Email', '<a href="mailto:' + esc(S.email) + '" class="underline underline-offset-4">' + esc(S.email) + '</a>'],
  ].map(function (r) {
    return '<div class="flex gap-4"><dt class="w-12 h-12 shrink-0 grid place-items-center rounded-2xl bg-orange-50 text-[#C2410C]">' + SG.icon(r[0]) + '<span class="sr-only">' + r[1] + '</span></dt><dd><span class="block text-sm text-slate-600" aria-hidden="true">' + r[1] + '</span><span class="text-lg font-bold">' + r[2] + '</span></dd></div>';
  }).join('');

  /* 服務據點 */
  SG.data.load('locations').then(function (d) {
    var items = d.items, type = '全部';
    var filter = document.getElementById('loc-filter'), list = document.getElementById('loc-list');
    var map = document.getElementById('loc-map'), detail = document.getElementById('loc-detail');
    filter.innerHTML = ['全部'].concat(d.types).map(function (t) { return '<button type="button" class="chip text-sm" aria-pressed="' + (t === '全部') + '" data-type="' + t + '">' + t + '</button>'; }).join('');
    function select(loc, scroll) {
      list.querySelectorAll('[data-loc]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.loc === loc.id)); });
      var q = loc.address.indexOf('待確認') > -1 ? loc.name + ' 彰化' : loc.address.replace(/（.*）/, '');
      map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';
      map.title = loc.name + ' 位置地圖';
      detail.innerHTML = '<p class="text-sm font-bold text-[#C2410C]">' + esc(loc.type) + '・' + esc(loc.town) + '</p><h3 class="text-2xl font-bold mt-1">' + esc(loc.name) + '</h3>'
        + (loc.style ? '<p class="mt-2 text-slate-600">' + esc(loc.style) + '</p>' : '')
        + '<div class="mt-4 grid sm:grid-cols-2 gap-3 text-[0.95rem]">'
        + '<p class="flex gap-2">' + SG.icon('pin', 'w-5 h-5 shrink-0 mt-0.5 text-[#C2410C]') + esc(loc.address) + '</p>'
        + '<p class="flex gap-2">' + SG.icon('phone', 'w-5 h-5 shrink-0 mt-0.5 text-[#C2410C]') + '<a href="' + SG.tel(loc.phone) + '" class="font-bold underline underline-offset-4">' + esc(loc.phone) + '</a>' + (loc.contact ? '<span class="text-slate-600">' + esc(loc.contact) + '</span>' : '') + '</p>'
        + '<p class="flex gap-2">' + SG.icon('clock', 'w-5 h-5 shrink-0 mt-0.5 text-[#C2410C]') + esc(loc.hours) + '</p>'
        + (loc.shuttle ? '<p class="flex gap-2">' + SG.icon('car', 'w-5 h-5 shrink-0 mt-0.5 text-[#C2410C]') + '接送區域：' + esc(loc.shuttle) + '</p>' : '')
        + '</div><a class="btn btn-ghost mt-5" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '">' + SG.icon('external', 'w-4 h-4') + '在 Google 地圖開啟導航</a>';
    }
    function render() {
      var shown = items.filter(function (l) { return type === '全部' || l.type === type; });
      list.innerHTML = shown.map(function (l) {
        return '<li><button type="button" data-loc="' + l.id + '" aria-pressed="false" class="loc-btn card w-full text-left p-3 pr-5 flex gap-4 items-center">'
          + '<span class="img-frame w-24 h-20 rounded-2xl shrink-0"><img data-drive="' + esc(l.image) + '" data-width="300" alt=""></span>'
          + '<span class="min-w-0"><span class="block text-xs font-bold text-[#C2410C]">' + esc(l.type) + '・' + esc(l.town) + '</span><span class="block font-bold text-lg leading-snug">' + esc(l.name) + '</span><span class="block text-sm text-slate-600 truncate">' + esc(l.phone) + '</span></span></button></li>';
      }).join('');
      SG.drive.hydrate(list);
      list.querySelectorAll('[data-loc]').forEach(function (b) {
        b.addEventListener('click', function () { select(items.find(function (x) { return x.id === b.dataset.loc; })); });
      });
      if (shown[0]) select(shown[0]);
    }
    filter.addEventListener('click', function (e) {
      var b = e.target.closest('[data-type]'); if (!b) return;
      type = b.dataset.type;
      filter.querySelectorAll('[data-type]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
    });
    render();
  });

  /* 聯絡表單驗證（原型） */
  var form = document.getElementById('contact-form'), err = document.getElementById('c-error');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    form.querySelectorAll('[required]').forEach(function (f) {
      var ok = f.type === 'checkbox' ? f.checked : f.value.trim() && f.checkValidity();
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok) bad.push(f);
    });
    if (bad.length) {
      err.hidden = false;
      err.textContent = '請檢查以下欄位：' + bad.map(function (f) { return document.querySelector('label[for="' + f.id + '"]').textContent.replace('*', '').replace('（必填）', '').trim(); }).join('、');
      bad[0].focus(); return;
    }
    err.hidden = true;
    form.innerHTML = '<div class="text-center py-10"><span class="inline-grid place-items-center w-16 h-16 rounded-full bg-orange-50 text-[#C2410C]">' + SG.icon('check', 'w-8 h-8') + '</span><p class="mt-5 text-2xl font-bold">謝謝您的來信！</p><p class="mt-2 text-slate-600">（原型展示，資料未實際送出）</p></div>';
    form.setAttribute('tabindex', '-1'); form.focus();
  });
});
