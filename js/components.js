/* =====================================================================
 * 共用元件：原型提示條、雙層毛玻璃頁首（無障礙列＋主導覽 Mega Menu）、
 * 手機抽屜選單、頁尾、手機底部快捷列、捲動進場動畫、數字跳動
 *
 * 每頁 HTML 只需放：
 *   <div id="sg-header"></div> … <main id="main"> … </main> <div id="sg-footer"></div>
 *   並在 <body data-page="首頁代號"> 標示目前頁面（home/about/services/news/donate/transparency/sitemap）
 * ===================================================================== */
(function () {
  'use strict';
  window.SG = window.SG || {};
  var C = function () { return SG.config; };

  /* ---------------- 圖示（線條風格，aria-hidden） ---------------- */
  var ICONS = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',
    brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    accessibility: '<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>',
    ribbon: '<path d="M12 2a5 5 0 0 0-5 5c0 3 2 5 5 9 3-4 5-6 5-9a5 5 0 0 0-5-5Z"/><path d="m8.5 13-3.5 9 3-1.5L9.5 23 12 16M15.5 13l3.5 9-3-1.5-1.5 2.5L12 16"/>',
    school: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5Z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    contrast: '<circle cx="12" cy="12" r="10"/><path d="M12 2v20" /><path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor"/>',
    sitemap: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M5 17v-3h14v3M12 7v7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    hand: '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z" fill="currentColor"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    sparkle: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M10 5 8 7M2 12h20M7 19v2M17 19v2"/>',
    meal: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  };
  SG.icon = function (name, cls) {
    return '<svg class="' + (cls || 'w-5 h-5') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  };
  /* 把 <span data-icon="名稱"> 填入對應圖示 */
  SG.icons = function (root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (!el.innerHTML.trim()) el.innerHTML = SG.icon(el.dataset.icon, el.dataset.iconClass || 'w-5 h-5');
    });
  };
  /* 複製按鈕：<button data-copy="文字"> */
  SG.bindCopy = function (root) {
    (root || document).querySelectorAll('[data-copy]:not([data-copy-bound])').forEach(function (b) {
      b.dataset.copyBound = '1';
      b.addEventListener('click', function () {
        var label = b.textContent;
        var done = function () { b.textContent = '已複製 ✓'; SG.a11y && SG.a11y.announce('已複製 ' + b.dataset.copy); setTimeout(function () { b.textContent = label; }, 2000); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () { window.prompt('請手動複製', b.dataset.copy); });
        else window.prompt('請手動複製', b.dataset.copy);
      });
    });
  };
  SG.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  SG.tel = function (s) { return 'tel:' + String(s || '').split(/[#分轉]/)[0].replace(/[^\d+]/g, ''); };

  /* ---------------- 導覽結構（5 大分類） ---------------- */
  SG.NAV = [
    {
      id: 'about', label: '認識切膚', href: 'about.html',
      intro: '1928 年的一次植皮手術，延續成為近百年的照顧行動。',
      groups: [
        { title: '關於我們', links: [
          ['切膚之愛事蹟', 'about.html#story'], ['宗旨・願景・使命', 'about.html#mission'],
          ['服務大事紀', 'about.html#timeline'], ['數字看切膚', 'about.html#impact'] ] },
        { title: '找到我們', links: [
          ['服務據點地圖', 'about.html#locations'], ['聯絡我們', 'about.html#contact'] ] },
      ],
      feature: { title: '切膚之愛的故事', text: '蘭大衛醫師與連瑪玉女士', href: 'about.html#story', img: 'story' },
    },
    {
      id: 'services', label: '服務項目', href: 'services.html',
      intro: '從長照、失智照顧到癌友與身障者支持，陪伴每一個家庭。',
      groups: [
        { title: '長照與失智', links: [
          ['長照服務', 'services.html#longterm'], ['失智照顧・日照中心', 'services.html#dementia'],
          ['半伴公益復能咖啡館', 'services.html#banban'] ] },
        { title: '家庭與病友', links: [
          ['家庭照顧者支持', 'services.html#caregiver'], ['身障自立生活・樂翔居', 'services.html#independent'],
          ['咱e厝癌友服務', 'services.html#cancer'] ] },
        { title: '學習與培育', links: [
          ['松年大學彰基分校', 'services.html#senior-uni'], ['切膚之愛獎學金', 'services.html#scholarship'],
          ['照護資源小幫手', 'services.html#finder'] ] },
      ],
      feature: { title: '不知道從哪裡開始？', text: '回答兩個問題，找到適合的服務', href: 'services.html#finder', img: 'svc-dementia' },
    },
    {
      id: 'news', label: '最新動態', href: 'news.html',
      intro: '公告、活動、媒體報導與愛的故事，一站看完。',
      groups: [
        { title: '動態', links: [
          ['最新公告', 'news.html?cat=最新公告'], ['活動花絮', 'news.html?cat=活動花絮'],
          ['媒體報導', 'news.html?cat=媒體報導'] ] },
        { title: '故事與影音', links: [
          ['愛的故事', 'news.html?cat=愛的故事'],
          ['影音專區', 'news.html#videos'] ] },
      ],
      feature: { title: '愛的故事', text: '照顧路上的真實陪伴', href: 'news.html?cat=愛的故事', img: 'volunteer' },
    },
    {
      id: 'donate', label: '捐款與參與', href: 'donate.html',
      intro: '每一份支持，都讓照顧走得更遠。',
      groups: [
        { title: '捐款', links: [
          ['捐款試算', 'donate.html#calculator'], ['捐款方式', 'donate.html#channels'],
          ['捐款方案', 'donate.html#projects'] ] },
        { title: '參與', links: [
          ['志工招募', 'donate.html#volunteer'], ['員工招募', 'donate.html#jobs'],
          ['愛心購物', 'donate.html#shop'] ] },
      ],
      feature: { title: '複合型全人照護園區', text: '彰化首家 24 小時失智團體家屋', href: 'donate.html#projects', img: 'donate' },
    },
    {
      id: 'transparency', label: '公開徵信', href: 'transparency.html',
      intro: '每一筆善款都清楚交代，這是我們對您的承諾。',
      groups: [
        { title: '徵信', links: [
          ['捐款芳名錄查詢', 'transparency.html#donors'], ['實物捐贈芳名錄', 'transparency.html#in-kind'],
          ['勸募徵信', 'transparency.html#permits'] ] },
        { title: '報告與政策', links: [
          ['年度工作報告與財報', 'transparency.html#reports'], ['隱私權宣告', 'transparency.html#privacy'],
          ['資訊安全政策', 'transparency.html#security'] ] },
      ],
      feature: { title: '年度財務報告', text: '工作報告・財務報表・補助收入公開', href: 'transparency.html#reports', img: 'founder' },
    },
  ];

  function logo() {
    var s = C().SITE;
    /* Logo 圖檔本身已含完整會名，因此不再重複文字；alt 提供完整名稱 */
    return '<a href="index.html" class="flex items-center shrink-0 rounded-xl" aria-label="' + SG.esc(s.fullName) + '（回首頁）">'
      + '<img src="' + SG.drive.img('logo', 600) + '" alt="' + SG.esc(s.fullName) + '" width="600" height="132" class="h-10 sm:h-12 lg:h-16 w-auto max-w-[calc(100vw-12rem)] object-contain object-left">'
      + '</a>';
  }

  /* ---------------- 頁首 ---------------- */
  function header(page) {
    var s = C().SITE;
    var proto = C().PROTOTYPE
      ? '<div class="proto-bar text-white text-xs sm:text-sm"><div class="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-center gap-2 text-center">'
        + SG.icon('info', 'w-4 h-4 shrink-0') + '<span><strong>新世代官網設計原型</strong>｜非正式網站，供內部討論與發包參考</span></div></div>'
      : '';

    /* 上方功能區（使用者決議：不另設頂部橫列；網站導覽、閱讀設定亦移除，只留「芳名錄查詢」） */
    var tools =
      '<a href="transparency.html#donors" class="hidden md:inline-flex h-11 items-center gap-1.5 px-3 rounded-full font-bold text-[0.95rem] text-slate-700 whitespace-nowrap hover:bg-orange-50 hover:text-[#B45309]" title="捐款芳名錄查詢">' + SG.icon('list', 'w-5 h-5') + '<span class="max-xl:sr-only">芳名錄查詢</span></a>';

    var links = SG.NAV.map(function (n) {
      var cur = n.id === page;
      return '<li><button type="button" class="nav-link h-[72px] px-2.5 xl:px-4 inline-flex items-center gap-1 whitespace-nowrap font-bold text-base xl:text-[1.05rem] text-slate-800 hover:text-[#B45309]" '
        + 'aria-expanded="false" aria-controls="mega-' + n.id + '" data-mega="' + n.id + '"' + (cur ? ' aria-current="page"' : '') + '>'
        + n.label + SG.icon('chevron', 'w-4 h-4 transition-transform') + '</button></li>';
    }).join('');

    var megas = SG.NAV.map(function (n) {
      return '<div id="mega-' + n.id + '" class="mega absolute inset-x-0 top-full hidden lg:block" data-mega-panel="' + n.id + '">'
        + '<div class="max-w-7xl mx-auto px-6 pt-2"><div class="card shadow-2xl shadow-slate-900/10 p-8 grid grid-cols-12 gap-8">'
        + '<div class="col-span-3"><p class="text-sm font-bold text-[#B45309] tracking-widest mb-2">' + n.label + '</p>'
        + '<p class="text-2xl font-bold leading-snug text-slate-800 mb-5 font-display">' + n.intro + '</p>'
        + '<a href="' + n.href + '" class="btn btn-ghost !min-h-[44px] text-sm">前往' + n.label + SG.icon('arrow', 'w-4 h-4') + '</a></div>'
        + '<div class="col-span-5 grid grid-cols-' + Math.min(n.groups.length, 3) + ' gap-6">'
        + n.groups.map(function (g) {
          return '<div><p class="text-xs font-bold text-slate-600 tracking-widest mb-3">' + g.title + '</p><ul class="space-y-1">'
            + g.links.map(function (l) {
              return '<li><a href="' + l[1] + '" class="group flex items-center justify-between gap-2 py-2 px-3 -mx-3 rounded-xl text-slate-800 font-medium hover:bg-orange-50 hover:text-[#B45309]">'
                + l[0] + '<span class="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition">' + SG.icon('arrow', 'w-4 h-4') + '</span></a></li>';
            }).join('') + '</ul></div>';
        }).join('') + '</div>'
        + '<a href="' + n.feature.href + '" class="col-span-4 group relative rounded-2xl overflow-hidden min-h-[200px] block">'
        + '<div class="img-frame absolute inset-0"><img data-drive="' + n.feature.img + '" data-width="800" alt="' + n.feature.title + '" sizes="400px"></div>'
        + '<div class="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/20 to-transparent"></div>'
        + '<div class="absolute bottom-0 p-5 text-white"><p class="font-bold text-lg">' + n.feature.title + '</p><p class="text-sm text-white/85">' + n.feature.text + '</p></div></a>'
        + '</div></div></div>';
    }).join('');

    var mainbar =
      '<div class="relative"><a href="#U" id="U" accesskey="U" class="sg-accesskey absolute left-1 top-1 z-10 text-sm" title="上方功能區塊">:::</a>'
      + '<div class="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-4 h-[72px] md:h-[88px]">'
      + logo()
      + '<nav aria-label="主選單" class="hidden lg:block shrink-0"><ul class="flex items-center">' + links + '</ul></nav>'
      + '<div class="flex items-center gap-2 shrink-0">'
      + tools
      /* 子頁面顯示「首頁」按鈕（首頁本身不顯示） */
      + (page && page !== 'home'
        ? '<a href="index.html" class="h-11 inline-flex items-center gap-1.5 px-3 sm:px-4 rounded-full bg-white border border-stone-200 font-bold text-slate-800 whitespace-nowrap hover:border-[#E98725] hover:text-[#B45309]">' + SG.icon('home', 'w-5 h-5 text-[#B45309]') + '<span class="max-sm:sr-only">首頁</span></a>'
        : '')
      + '<a href="news.html#search" class="w-11 h-11 grid place-items-center rounded-full hover:bg-orange-50 hover:text-[#B45309]" aria-label="搜尋網站內容">' + SG.icon('search') + '</a>'
      + '<a href="donate.html" class="btn btn-primary !min-h-[44px] !px-5 hidden sm:inline-flex whitespace-nowrap">' + SG.icon('heart', 'w-4 h-4') + '立即支持</a>'
      + '<button type="button" class="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-stone-200 hover:border-[#E98725] hover:text-[#B45309]" aria-label="開啟網站選單" aria-expanded="false" aria-controls="sg-drawer" data-drawer-open>' + SG.icon('menu') + '</button>'
      + '</div></div>' + megas + '</div>';

    var drawer =
      '<div class="drawer-backdrop fixed inset-0 bg-slate-900/40 z-[60] lg:hidden" data-drawer-close></div>'
      + '<div id="sg-drawer" class="drawer fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#FAFAF9] z-[70] overflow-y-auto lg:hidden" role="dialog" aria-modal="true" aria-label="網站選單" hidden>'
      + '<div class="flex items-center justify-between p-4 border-b border-stone-200">' + logo()
      + '<button type="button" class="w-11 h-11 grid place-items-center rounded-full bg-white border border-stone-200" aria-label="關閉選單" data-drawer-close>' + SG.icon('x') + '</button></div>'
      + '<div class="p-4 space-y-2">'
      + SG.NAV.map(function (n) {
        return '<details class="acc card !rounded-2xl overflow-hidden"' + (n.id === page ? ' open' : '') + '>'
          + '<summary class="flex items-center justify-between p-4 font-bold text-lg">' + n.label
          + '<span class="acc-icon text-[#B45309] text-2xl leading-none" aria-hidden="true">+</span></summary>'
          + '<ul class="px-4 pb-4 grid grid-cols-1 gap-1">'
          + n.groups.reduce(function (a, g) { return a.concat(g.links); }, []).map(function (l) {
            return '<li><a href="' + l[1] + '" class="flex items-center min-h-[48px] px-3 rounded-xl bg-stone-50 font-medium hover:bg-orange-50">' + l[0] + '</a></li>';
          }).join('') + '</ul></details>';
      }).join('')
      + '</div></div>';

    return '<span id="top" tabindex="-1" class="sr-only">頁面頂端</span>'
      + proto
      + '<a href="#main" class="sg-skip">跳到主要內容</a>'
      + '<header class="sg-header glass sticky top-0 z-50 border-b border-stone-200/70">' + mainbar + '</header>'
      + drawer
      + '<div id="sg-live" class="sr-only" aria-live="polite"></div>';
  }

  /* ---------------- 頁尾 ---------------- */
  function footer() {
    var s = C().SITE, d = C().DONATION;
    var col = function (title, items) {
      return '<div><p class="font-bold text-orange-300 mb-4">' + title + '</p><ul class="space-y-2.5">'
        + items.map(function (l) { return '<li><a href="' + l[1] + '" class="text-slate-300 hover:text-white hover:underline underline-offset-4">' + l[0] + '</a></li>'; }).join('')
        + '</ul></div>';
    };
    return '<footer class="bg-[#1E293B] text-slate-300 mt-24 relative overflow-hidden border-t-4 border-[#E98725]" aria-label="頁尾">'
      + '<div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#E98725]/10 blur-3xl" aria-hidden="true"></div>'
      + '<div class="max-w-7xl mx-auto px-6 pt-16 pb-8 relative">'
      + '<a href="#Z" id="Z" accesskey="Z" class="sg-accesskey !text-slate-500 focus:!text-white" title="下方功能區塊">:::</a>'
      + '<div class="grid gap-12 lg:grid-cols-12">'
      + '<div class="lg:col-span-5 space-y-5">'
      + '<p class="text-2xl font-bold text-white font-display leading-snug">愛人如己，<br>把切膚之愛延續到每個家庭。</p>'
      + '<address class="not-italic space-y-2 text-[0.95rem]">'
      + '<p class="flex gap-3">' + SG.icon('pin', 'w-5 h-5 shrink-0 mt-1 text-[#E98725]') + '<span>會址：' + s.address + '</span></p>'
      + '<p class="flex gap-3">' + SG.icon('phone', 'w-5 h-5 shrink-0 mt-1 text-[#E98725]') + '<span>電話：<a class="hover:underline text-white" href="' + SG.tel(s.phone) + '">' + s.phoneDisplay + '</a>　傳真：' + s.fax + '</span></p>'
      + '<p class="flex gap-3">' + SG.icon('mail', 'w-5 h-5 shrink-0 mt-1 text-[#E98725]') + '<span>Email：<a class="hover:underline text-white" href="mailto:' + s.email + '">' + s.email + '</a></span></p>'
      + '<p class="flex gap-3">' + SG.icon('clock', 'w-5 h-5 shrink-0 mt-1 text-[#E98725]') + '<span>' + s.hours + '</span></p>'
      + '</address>'
      + '<div class="flex gap-2">'
      + '<a href="' + s.social.facebook + '" class="w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-[#B45309]" aria-label="Facebook 粉絲專頁（另開新視窗）" target="_blank" rel="noopener">' + SG.icon('facebook', 'w-5 h-5') + '</a>'
      + '<a href="' + s.social.youtube + '" class="w-11 h-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-[#B45309]" aria-label="YouTube 頻道（另開新視窗）" target="_blank" rel="noopener">' + SG.icon('youtube', 'w-5 h-5') + '</a>'
      + '</div>'
      + '<div class="rounded-2xl bg-white/5 border border-white/10 p-4 text-sm space-y-1">'
      + '<p class="font-bold text-white">郵政劃撥捐款</p><p>帳號：<span class="text-white font-bold tracking-wider">' + d.postal.account + '</span></p><p>戶名：' + d.postal.name + '</p></div>'
      + '</div>'
      + '<div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[0.95rem]">'
      + col('認識切膚', [['切膚之愛事蹟', 'about.html#story'], ['宗旨與使命', 'about.html#mission'], ['服務據點', 'about.html#locations'], ['聯絡我們', 'about.html#contact']])
      + col('服務項目', [['長照服務', 'services.html#longterm'], ['失智照顧', 'services.html#dementia'], ['家庭照顧者', 'services.html#caregiver'], ['咱e厝癌友', 'services.html#cancer'], ['松年大學', 'services.html#senior-uni']])
      + col('支持與徵信', [['我要捐款', 'donate.html'], ['志工招募', 'donate.html#volunteer'], ['捐款芳名錄', 'transparency.html#donors'], ['年度財報', 'transparency.html#reports'], ['網站導覽', 'sitemap.html']])
      + '</div></div>'
      + '<div class="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm">'
      + '<div class="space-y-1"><p>' + s.registration + '　' + s.taxId + '</p><p>' + s.fundraisingPermit + '</p>'
      + '<p>© ' + new Date().getFullYear() + ' ' + s.fullName + '</p></div>'
      + '<div class="flex flex-wrap items-center gap-x-5 gap-y-2">'
      + '<a href="transparency.html#privacy" class="hover:text-white hover:underline">隱私權宣告</a>'
      + '<a href="transparency.html#security" class="hover:text-white hover:underline">資訊安全政策</a>'
      + '<a href="sitemap.html" class="hover:text-white hover:underline">網站導覽</a>'
      + '<span class="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-2.5 py-1 text-xs">' + SG.icon('accessibility', 'w-4 h-4') + '無障礙標章（申請中・示意）</span>'
      + '</div></div></div></footer>'
      /* 手機底部快捷列 */
      + '<nav class="mobile-bar md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-stone-200 pb-[env(safe-area-inset-bottom)]" aria-label="手機快捷功能">'
      + '<ul class="grid grid-cols-3">'
      + '<li><a href="services.html#finder" class="flex flex-col items-center justify-center gap-1 h-[68px] font-bold text-sm text-slate-800">' + SG.icon('search', 'w-6 h-6 text-[#B45309]') + '尋找資源</a></li>'
      + '<li><a href="' + SG.tel(s.phone) + '" class="flex flex-col items-center justify-center gap-1 h-[68px] font-bold text-sm text-slate-800">' + SG.icon('phone', 'w-6 h-6 text-[#B45309]') + '撥打專線</a></li>'
      + '<li class="p-2 h-[68px]"><a href="donate.html" class="btn btn-primary w-full h-full !min-h-0 !rounded-2xl flex-col !gap-0.5 !py-1 !px-2 text-sm whitespace-nowrap">' + SG.icon('heart', 'w-5 h-5') + '立即捐款</a></li>'
      + '</ul></nav>'
      /* 回到頁首（顯示時機由 CSS scroll-state 查詢控制，舊瀏覽器由 JS 補上 .sg-show-top） */
      + '<a href="#top" class="to-top" aria-label="回到頁首" title="回到頁首" data-to-top>' + SG.icon('arrowUp', 'w-6 h-6') + '</a>';
  }

  /* ---------------- 互動綁定 ---------------- */
  function bindMega() {
    var buttons = document.querySelectorAll('[data-mega]');
    var openId = null, closeTimer = null;
    function set(id) {
      openId = id;
      buttons.forEach(function (b) {
        var on = b.dataset.mega === id;
        b.setAttribute('aria-expanded', String(on));
        b.querySelector('svg').style.transform = on ? 'rotate(180deg)' : '';
      });
      document.querySelectorAll('[data-mega-panel]').forEach(function (p) {
        var on = p.dataset.megaPanel === id;
        p.classList.toggle('is-open', on);
        if (on) SG.drive.hydrate(p);
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { set(openId === b.dataset.mega ? null : b.dataset.mega); });
      b.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) { clearTimeout(closeTimer); set(b.dataset.mega); } });
    });
    var bar = document.querySelector('.sg-header');
    bar.addEventListener('mouseleave', function () { closeTimer = setTimeout(function () { set(null); }, 200); });
    bar.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openId) {
        var btn = document.querySelector('[data-mega="' + openId + '"]');
        set(null); btn && btn.focus();
      }
    });
    document.addEventListener('focusin', function (e) {
      if (openId && !e.target.closest('.sg-header')) set(null);
    });
    document.addEventListener('click', function (e) {
      if (openId && !e.target.closest('.sg-header')) set(null);
    });
  }

  function bindDrawer() {
    var drawer = document.getElementById('sg-drawer');
    var backdrop = document.querySelector('.drawer-backdrop');
    var opener = document.querySelector('[data-drawer-open]');
    if (!drawer) return;
    function open() {
      drawer.hidden = false;
      requestAnimationFrame(function () { drawer.classList.add('is-open'); backdrop.classList.add('is-open'); });
      opener.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      SG.drive.hydrate(drawer);
      setTimeout(function () { drawer.querySelector('[data-drawer-close]').focus(); }, 50);
    }
    function close() {
      drawer.classList.remove('is-open'); backdrop.classList.remove('is-open');
      opener.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      setTimeout(function () { drawer.hidden = true; }, 350);
      opener.focus();
    }
    opener.addEventListener('click', open);
    document.querySelectorAll('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', close); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a[href]')) close(); });
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { /* 焦點困在抽屜內 */
        var f = drawer.querySelectorAll('a[href],button,summary');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function bindScroll() {
    var h = document.querySelector('.sg-header');
    var setH = function () { document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px'); };
    /* 字級放大（A+）或視窗偏窄時，主選單放不下就自動改用漢堡選單，避免文字擠成多行 */
    var html = document.documentElement;
    var scrollState = window.CSS && CSS.supports && CSS.supports('container-type', 'scroll-state');
    if (!scrollState) html.classList.toggle('sg-show-top', scrollY > 8);
    var nav = document.querySelector('nav[aria-label="主選單"]');
    var fit = function () {
      if (!nav) return setH();
      if (C().HEADER_NAV === false) { html.classList.add('nav-compact', 'nav-menu-only'); return setH(); }
      html.classList.remove('nav-compact');
      var row = nav.parentElement;
      if (innerWidth >= 1024 && row.scrollWidth > row.clientWidth + 1) html.classList.add('nav-compact');
      setH();
    };
    fit(); addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var tick = false;
    addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        h.classList.toggle('is-scrolled', scrollY > 8);
        if (!scrollState) html.classList.toggle('sg-show-top', scrollY > 8);
        tick = false;
      });
    }, { passive: true });
  }

  /* ---------------- 回到頁首 ---------------- */
  function bindToTop() {
    var btn = document.querySelector('[data-to-top]'), top = document.getElementById('top');
    if (!btn || !top) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      /* 焦點移到頁面頂端，鍵盤使用者下一個 Tab 從頁首開始；按鈕隨即隱藏，不會把焦點留在看不見的元素上 */
      top.focus({ preventScroll: true });
    });
  }

  /* ---------------- 頁內分頁籤（sticky 子導覽）：點擊定位＋目前段落加亮 ----------------
   * 用於 認識切膚／服務項目／捐款 的分頁籤列。
   * - 點擊：段落內容對齊到分頁籤列下方 24px（扣除頁首與分頁籤高度、段落上內距）
   * - 點擊後「鎖定」該分頁籤，直到使用者自己捲動（滾輪、觸控、鍵盤）為止，避免短段落被誤判
   * - 分頁籤列只做水平捲動（不用 scrollIntoView，避免打斷頁面捲動）
   * - 從其他頁帶 #錨點 進來時，同樣精準定位
   */
  SG.pageNav = function (nav) {
    if (!nav) return null;
    var root = document.documentElement;
    var list = nav.querySelector('ul') || nav;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var items = [].slice.call(nav.querySelectorAll('a[href^="#"]')).map(function (a) {
      return { a: a, el: document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))) };
    }).filter(function (x) { return x.el; });
    if (!items.length) return null;
    var lock = null, cur = null, tick = false;

    var setH = function () { root.style.setProperty('--subnav-h', nav.offsetHeight + 'px'); };
    var line = function () { var h = document.querySelector('.sg-header'); return (h ? h.offsetHeight : 0) + nav.offsetHeight + 24; };
    var contentTop = function (el) { return el.getBoundingClientRect().top + (parseFloat(getComputedStyle(el).paddingTop) || 0); };
    var find = function (id) { for (var i = 0; i < items.length; i++) if (items[i].el.id === id) return items[i]; return null; };

    function activate(x) {
      if (x === cur) return;
      cur = x;
      items.forEach(function (it) {
        var on = it === x;
        it.a.classList.toggle('is-active', on);
        if (on) it.a.setAttribute('aria-current', 'location'); else it.a.removeAttribute('aria-current');
      });
      if (x && list.scrollWidth > list.clientWidth) {
        var lr = list.getBoundingClientRect(), ar = x.a.getBoundingClientRect();
        list.scrollTo({ left: list.scrollLeft + (ar.left - lr.left) - (list.clientWidth - ar.width) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    function spy() {
      tick = false;
      if (lock) return;
      var limit = line() + innerHeight * 0.25, hit = null;
      items.forEach(function (x) { if (contentTop(x.el) <= limit) hit = x; });
      /* 捲到頁底：最後一個已進入畫面的段落 */
      if (innerHeight + scrollY >= root.scrollHeight - 4) items.forEach(function (x) { if (x.el.getBoundingClientRect().top < innerHeight * 0.8) hit = x; });
      activate(hit);
    }
    function go(id, smooth) {
      var x = find(id); if (!x) return false;
      lock = x; activate(x);
      var y = scrollY + contentTop(x.el) - line();
      scrollTo({ top: Math.max(0, y), behavior: smooth && !reduce ? 'smooth' : 'instant' });
      if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
      if (!x.el.hasAttribute('tabindex')) x.el.setAttribute('tabindex', '-1');
      x.el.classList.add('pn-target');
      x.el.focus({ preventScroll: true });
      return true;
    }
    var unlock = function () { if (lock) { lock = null; requestAnimationFrame(spy); } };
    ['wheel', 'touchstart', 'keydown'].forEach(function (t) {
      addEventListener(t, function (e) { if (t === 'keydown' && (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ')) return; unlock(); }, { passive: true });
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      if (find(id)) { e.preventDefault(); go(id, true); }
    });
    addEventListener('hashchange', function () { go(decodeURIComponent(location.hash.slice(1)), true); });
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(spy); } }, { passive: true });
    addEventListener('resize', function () { setH(); spy(); });
    setH();
    /* 帶 #錨點 進入：版面穩定後再定位一次（圖片、字型載入可能改變高度） */
    var initial = decodeURIComponent(location.hash.slice(1));
    if (find(initial)) {
      var again = function () { if (lock && lock.el.id === initial) go(initial, false); };
      requestAnimationFrame(function () { go(initial, false); });
      /* 瀏覽器自己的錨點跳轉可能晚於本程式（內容由 JS 產生時），載入完成後再校正一次 */
      if (document.readyState === 'complete') setTimeout(again, 200);
      else addEventListener('load', function () { setTimeout(again, 50); }, { once: true });
      /* 前 2 秒內若版面高度變動（圖片載入等），持續對齊；使用者一捲動就停止 */
      if ('ResizeObserver' in window) {
        var until = Date.now() + 2000;
        var ro = new ResizeObserver(function () { if (Date.now() > until || !lock) { ro.disconnect(); return; } again(); });
        ro.observe(document.body);
        setTimeout(function () { ro.disconnect(); }, 2100);
      }
    } else spy();
    return { go: go, refresh: function () { setH(); spy(); } };
  };

  /* ---------------- 進場動畫與數字跳動（各頁可重複呼叫） ---------------- */
  SG.reveal = function (root) {
    var els = (root || document).querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-visible'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  };
  SG.counters = function (root) {
    var els = (root || document).querySelectorAll('[data-count]');
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var run = function (el) {
      var to = parseFloat(el.dataset.count), dur = reduce ? 0 : 1800, t0 = performance.now();
      var fmt = function (v) { return Math.round(v).toLocaleString('zh-TW'); };
      (function step(t) {
        var p = dur ? Math.min((t - t0) / dur, 1) : 1;
        el.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---------------- 啟動 ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.remove('no-js');
    var page = document.body.dataset.page || '';
    var hd = document.getElementById('sg-header');
    var ft = document.getElementById('sg-footer');
    if (hd) hd.outerHTML = header(page);
    if (ft) ft.outerHTML = footer();
    /* 中央內容區導盲磚 */
    var main = document.getElementById('main');
    if (main && !document.getElementById('C')) {
      main.insertAdjacentHTML('afterbegin', '<a href="#C" id="C" accesskey="C" class="sg-accesskey absolute left-2 z-10" title="中央內容區塊">:::</a>');
      main.style.position = main.style.position || 'relative';
    }
    SG.a11y && SG.a11y.bind();
    bindMega(); bindDrawer(); bindScroll(); bindToTop();
    SG.icons(); SG.bindCopy();
    SG.drive.hydrate(document);
    SG.reveal(); SG.counters();
    document.dispatchEvent(new CustomEvent('sg:ready'));
  });
})();
