/* donate.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc, D = SG.config.DONATION, $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Number(n).toLocaleString('zh-TW'); };

  $('cc-pdf').href = D.creditCardForm;
  $('receipt').textContent = D.receiptNotice;
  $('receipt-note').textContent = ' ' + D.receiptNotice;

  SG.data.load('donate').then(function (data) {
    var P = data.purposes;

    /* ---------- 試算器 ---------- */
    $('purposes').innerHTML = P.map(function (p, i) {
      return '<div class="radio-card relative"><input type="radio" name="purpose" id="pp-' + p.id + '" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '>'
        + '<label for="pp-' + p.id + '" class="!justify-start gap-3 !text-left">' + SG.icon(p.icon, 'w-6 h-6 shrink-0') + '<span>' + esc(p.name) + '</span></label></div>';
    }).join('');

    var form = $('calc'), custom = $('custom');
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    function val(n) { var el = form.querySelector('input[name=' + n + ']:checked'); return el ? el.value : ''; }
    function update() {
      var freq = val('freq'), a = val('amt'), pid = val('purpose');
      var p = P.find(function (x) { return x.id === pid; });
      $('custom-wrap').hidden = a !== 'custom';
      var amt = a === 'custom' ? parseInt(custom.value, 10) : +a;
      var bad = a === 'custom' && (!amt || amt < 100);
      $('custom-err').hidden = !(bad && custom.value !== '');
      custom.setAttribute('aria-invalid', String(bad && custom.value !== ''));
      $('r-amt').textContent = bad ? '—' : fmt(amt);
      $('r-unit').textContent = freq === 'month' ? '元／每月' : '元／單筆';
      $('r-year').textContent = (freq === 'month' && !bad) ? '一年累計 NT$ ' + fmt(amt * 12) + '，持續陪伴最需要的人。' : '';
      $('r-purpose').textContent = '用於：' + p.name;
      $('r-impact').textContent = p.impact;
      var img = $('r-img'); if (img.dataset.drive !== p.image) { img.dataset.drive = p.image; img.removeAttribute('data-hydrated'); SG.drive.hydrate(img.parentNode); }

      /* 對應舊站實際的藍新金流頁面 */
      var url, note = '';
      if (freq === 'once') {
        url = D.online.once;
        if (pid !== 'campus') note = '單筆線上捐款頁為「複合型全人照護園區」專案；如需指定「' + p.short + '」，請於付款頁備註欄註明，或來電 ' + D.contact + '。';
      } else if (pid === 'meal') { url = D.online.monthlyMeal; }
      else if (pid === 'wig') { url = D.online.monthlyWig; }
      else {
        url = D.creditCardForm;
        note = '目前線上定期定額開放「老人送餐」與「癌友製髮」兩項；「' + p.short + '」定期捐款請下載信用卡授權書填寫後寄回。';
      }
      $('r-go').href = url;
      $('r-go-text').textContent = url === D.creditCardForm ? '下載信用卡授權書' : (freq === 'month' ? '前往定期定額付款頁' : '前往單筆捐款付款頁');
      $('r-go').setAttribute('aria-disabled', String(bad));
      $('r-go').classList.toggle('opacity-50', bad);
      $('r-go').classList.toggle('pointer-events-none', bad);
      $('r-note').hidden = !note; $('r-note').textContent = note;
    }
    form.addEventListener('change', update);
    custom.addEventListener('input', update);
    form.querySelector('#amt-custom').addEventListener('change', function () { custom.focus(); });
    update();

    /* ---------- 捐款管道 ---------- */
    $('ch-grid').innerHTML = data.channels.map(function (c) {
      var body = c.id === 'online'
        ? '<div class="mt-5 flex flex-col gap-2">'
          + '<a class="btn btn-primary !min-h-[48px] text-sm" target="_blank" rel="noopener" href="' + esc(D.online.once) + '">單筆捐款（照護園區）<span class="sr-only">（另開新視窗）</span></a>'
          + '<a class="btn btn-ghost !min-h-[48px] text-sm" target="_blank" rel="noopener" href="' + esc(D.online.monthlyMeal) + '">定期定額｜老人送餐<span class="sr-only">（另開新視窗）</span></a>'
          + '<a class="btn btn-ghost !min-h-[48px] text-sm" target="_blank" rel="noopener" href="' + esc(D.online.monthlyWig) + '">定期定額｜癌友製髮<span class="sr-only">（另開新視窗）</span></a></div>'
        : (c.detail ? '<ul class="mt-4 space-y-2 text-sm text-slate-600">' + c.detail.map(function (d) { return '<li class="flex gap-2"><span class="text-[#F37021] shrink-0" aria-hidden="true">•</span><span>' + esc(d) + '</span></li>'; }).join('') + '</ul>' : '');
      var big = c.id === 'postal' ? '<p class="mt-4 font-display text-3xl font-bold tracking-wider">2251-7405</p>'
        : c.id === 'invoice' ? '<p class="mt-4 font-display text-5xl font-bold tracking-[0.2em] text-[#C2410C]">9866</p>' : '';
      var copy = c.copy ? '<button type="button" class="btn btn-ghost !min-h-[44px] text-sm mt-5 self-start" data-copy="' + esc(c.copy) + '">' + (c.id === 'invoice' ? '複製愛心碼' : '複製帳號') + '</button>' : '';
      return '<article class="card p-7 md:p-8 flex flex-col' + '' + '">'
        + '<span class="w-12 h-12 rounded-2xl bg-orange-50 text-[#C2410C] grid place-items-center">' + SG.icon(c.icon, 'w-6 h-6') + '</span>'
        + '<h3 class="mt-5 text-xl font-bold">' + esc(c.name) + '</h3><p class="mt-2 text-slate-600">' + esc(c.desc) + '</p>' + big + body + copy + '</article>';
    }).join('');
    SG.bindCopy($('ch-grid'));

    /* ---------- 捐款方案 ---------- */
    var links = { campus: [['單筆捐款', D.online.once]], meal: [['定期定額捐款', D.online.monthlyMeal]], wig: [['定期定額捐款', D.online.monthlyWig]] };
    $('pj-grid').innerHTML = P.filter(function (p) { return links[p.id]; }).map(function (p, i) {
      return '<article class="card overflow-hidden flex flex-col' + (i === 0 ? ' lg:col-span-1' : '') + '">'
        + '<div class="img-frame aspect-[16/10]"><img data-drive="' + esc(p.image) + '" data-width="800" alt=""></div>'
        + '<div class="p-7 flex-1 flex flex-col"><h3 class="text-xl font-bold">' + esc(p.name) + '</h3>'
        + (p.permit ? '<p class="mt-2 text-xs font-bold text-[#C2410C]">勸募字號：' + esc(p.permit) + '</p>' : '')
        + '<p class="mt-3 text-slate-600 flex-1">' + esc(p.desc) + '</p>'
        + '<div class="mt-6 flex flex-wrap gap-2">' + links[p.id].map(function (l) { return '<a class="btn btn-primary !min-h-[48px] text-sm" target="_blank" rel="noopener" href="' + esc(l[1]) + '">' + l[0] + '<span class="sr-only">：' + esc(p.short) + '（另開新視窗）</span></a>'; }).join('') + '</div></div></article>';
    }).join('');

    /* ---------- 志工 ---------- */
    var V = data.volunteer;
    $('vol-doc').href = V.form;
    $('vol-types').innerHTML = V.types.map(function (t) { return '<div class="card p-6"><h3 class="font-bold text-lg">' + esc(t.name) + '</h3><p class="mt-2 text-slate-600 text-[0.95rem]">' + esc(t.desc) + '</p></div>'; }).join('');
    $('vol-groups').innerHTML = V.groups.map(function (g) { return '<li class="flex items-center gap-3 rounded-2xl bg-white border border-stone-200 p-4"><span class="text-[#C2410C]">' + SG.icon(g.icon, 'w-6 h-6') + '</span><span class="font-bold text-[0.95rem]">' + esc(g.name) + '</span></li>'; }).join('');
    $('vol-checks').innerHTML = V.groups.map(function (g, i) { return '<label class="flex gap-3 items-center rounded-xl border border-stone-200 bg-white px-4 py-3 cursor-pointer has-[:checked]:border-[#C2410C] has-[:checked]:bg-orange-50"><input type="checkbox" name="group" value="' + esc(g.name) + '" class="w-5 h-5 accent-[#C2410C]"><span>' + esc(g.name) + '</span></label>'; }).join('');

    /* ---------- 職缺 ---------- */
    $('jobs-more').href = data.jobsUrl;
    $('job-list').innerHTML = data.jobs.map(function (j) {
      return '<details class="acc card"><summary class="p-6 md:p-7 flex gap-4 items-start cursor-pointer list-none">'
        + '<span class="flex-1"><span class="flex flex-wrap gap-2 text-xs font-bold"><span class="rounded-full bg-orange-50 text-[#C2410C] px-3 py-1">' + esc(j.type) + '</span><span class="rounded-full bg-stone-100 text-slate-700 px-3 py-1">需求 ' + esc(j.need) + '</span></span>'
        + '<span class="block mt-3 text-xl font-bold">' + esc(j.title) + '</span><span class="block mt-1 font-bold text-[#C2410C]">' + esc(j.pay) + '</span></span>'
        + '<span class="acc-icon acc-chev w-10 h-10 rounded-full border border-stone-200 grid place-items-center shrink-0">' + SG.icon('chevron', 'w-5 h-5') + '</span></summary>'
        + '<dl class="px-6 md:px-7 pb-7 grid gap-3 text-[0.95rem]"><div><dt class="font-bold">工作內容</dt><dd class="text-slate-600">' + esc(j.duty) + '</dd></div><div><dt class="font-bold">任用資格</dt><dd class="text-slate-600">' + esc(j.req) + '</dd></div><div><dt class="font-bold">上班地點</dt><dd class="text-slate-600">' + esc(j.place) + '</dd></div>'
        + '<div class="pt-2"><a href="tel:+88647285420" class="btn btn-ghost !min-h-[44px] text-sm">' + SG.icon('phone', 'w-4 h-4') + '應徵洽詢 04-7285420</a></div></dl></details>';
    }).join('');

    /* ---------- 義賣 ---------- */
    $('shop-phone').textContent = data.shop.contact;
    $('shop-more').href = data.shop.more;
    $('shop-grid').innerHTML = data.shop.items.map(function (s) {
      return '<li class="card overflow-hidden"><div class="img-frame aspect-[4/3] bg-white"><img data-drive="' + esc(s.image) + '" data-width="400" alt="' + esc(s.name) + '商品照片" class="!object-contain"></div>'
        + '<div class="p-4"><h3 class="font-bold text-[0.95rem] leading-snug">' + esc(s.name) + '</h3><p class="mt-1 font-bold text-[#C2410C]">NT$ ' + fmt(s.price) + '</p></div></li>';
    }).join('');

    SG.drive.hydrate(document.getElementById('main'));
    SG.icons(document.getElementById('main'));
  });

  /* ---------- 志工表單驗證 ---------- */
  var vf = $('vol-form'), err = $('vol-err');
  vf.addEventListener('submit', function (e) {
    e.preventDefault();
    var msgs = [], first = null;
    function chk(el, ok, msg) { el.setAttribute('aria-invalid', String(!ok)); if (!ok) { msgs.push(msg); first = first || el; } }
    chk($('v-name'), $('v-name').value.trim() !== '', '請填寫姓名');
    chk($('v-phone'), /^[0-9\-#\s]{8,}$/.test($('v-phone').value.trim()), '請填寫正確的聯絡電話');
    var em = $('v-email').value.trim(); chk($('v-email'), !em || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em), '電子信箱格式不正確');
    chk($('vt-long'), !!vf.querySelector('input[name=vtype]:checked'), '請選擇志工類型');
    chk($('v-age'), $('v-age').checked, '請確認年齡條件');
    chk($('v-privacy'), $('v-privacy').checked, '請勾選同意隱私權宣告');
    if (msgs.length) {
      err.innerHTML = '請修正以下 ' + msgs.length + ' 個欄位：<ul class="list-disc pl-5 mt-2 font-normal">' + msgs.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>';
      err.classList.remove('hidden'); err.focus();
      return;
    }
    err.classList.add('hidden');
    vf.innerHTML = '<div class="text-center py-10" role="status"><span class="inline-grid w-16 h-16 rounded-full bg-green-50 text-green-700 place-items-center">' + SG.icon('check', 'w-8 h-8') + '</span><p class="mt-5 text-2xl font-bold">感謝您的報名！</p><p class="mt-2 text-slate-600">（原型展示）志工督導將於 7 個工作天內與您聯繫。</p></div>';
    vf.querySelector('[role=status]').setAttribute('tabindex', '-1'); vf.querySelector('[role=status]').focus();
  });

  /* 頁內導覽高亮 */
  var links = [].slice.call(document.querySelectorAll('#page-nav a'));
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { var on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('is-active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); s && io.observe(s); });
});
