/* transparency.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc, $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Number(n).toLocaleString('zh-TW'); };
  /* 從頁尾或選單連到 #privacy / #security 時自動展開 */
  function openHash() { var t = location.hash && document.querySelector(location.hash); if (t && t.tagName === 'DETAILS') t.open = true; }
  openHash(); window.addEventListener('hashchange', openHash);

  SG.data.load('transparency').then(function (d) {
    /* ---------- 芳名錄 ---------- */
    $('donor-old').href = d.donorsUrl; $('ik-link').href = d.inKindUrl;
    var rows = d.donorsSample.toSorted(function (a, b) { return b.date.localeCompare(a.date); });
    var years = rows.map(function (r) { return r.year; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    $('f-year').insertAdjacentHTML('beforeend', years.map(function (y) { return '<option value="' + y + '">' + y + ' 年</option>'; }).join(''));
    $('f-month').insertAdjacentHTML('beforeend', Array.from({ length: 12 }, function (_, i) { return '<option value="' + (i + 1) + '">' + String(i + 1).padStart(2, '0') + ' 月</option>'; }).join(''));
    var PER = 15, page = 1, list = rows;
    function filter() {
      var y = $('f-year').value, m = $('f-month').value, kw = $('f-kw').value.trim();
      list = rows.filter(function (r) { return (!y || r.year == y) && (!m || r.month == m) && (!kw || r.name.indexOf(kw) > -1); });
      page = 1; draw();
    }
    function draw() {
      var pages = Math.max(1, Math.ceil(list.length / PER));
      $('s-count').textContent = fmt(list.length);
      $('s-sum').textContent = fmt(list.reduce(function (s, r) { return s + r.amount; }, 0));
      $('donor-caption').textContent = '捐款芳名錄查詢結果，共 ' + list.length + ' 筆，第 ' + page + ' / ' + pages + ' 頁';
      $('donor-body').innerHTML = list.length ? list.slice((page - 1) * PER, page * PER).map(function (r) {
        return '<tr><td>' + r.year + '</td><td>' + String(r.month).padStart(2, '0') + '</td><td>' + esc(r.date) + '</td><td class="text-right font-bold tabular-nums">' + fmt(r.amount) + '</td><td>' + esc(r.name) + '</td></tr>';
      }).join('') : '<tr><td colspan="5" class="text-center py-10 text-slate-600">查無符合條件的資料，請調整篩選條件。</td></tr>';
      $('pager').innerHTML = '<p class="text-sm text-slate-600">第 ' + page + ' / ' + pages + ' 頁</p><div class="flex gap-2">'
        + '<button type="button" class="btn btn-ghost !min-h-[44px] text-sm" data-p="-1"' + (page <= 1 ? ' disabled aria-disabled="true"' : '') + '>上一頁</button>'
        + '<button type="button" class="btn btn-ghost !min-h-[44px] text-sm" data-p="1"' + (page >= pages ? ' disabled aria-disabled="true"' : '') + '>下一頁</button></div>';
    }
    $('pager').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b || b.disabled) return; page += +b.dataset.p; draw(); $('donor-body').closest('.card').scrollIntoView({ block: 'start' }); });
    var t;
    $('donor-form').addEventListener('input', function () { clearTimeout(t); t = setTimeout(filter, 150); });
    $('donor-form').addEventListener('change', filter);
    $('donor-form').addEventListener('submit', function (e) { e.preventDefault(); filter(); });
    $('donor-form').addEventListener('reset', function () { setTimeout(filter, 0); });
    filter();

    /* ---------- 勸募 ---------- */
    $('pm-current').textContent = d.campaigns[0].permit;
    $('pm-list').innerHTML = d.campaigns.map(function (c) {
      var pending = /待填入/.test(c.permit);
      return '<li><a href="' + esc(c.url) + '" target="_blank" rel="noopener" class="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-5 transition">'
        + '<time class="text-sm text-slate-300 shrink-0 tabular-nums" datetime="' + esc(c.date) + '">' + esc(c.date).replace(/-/g, '.') + '</time>'
        + '<span class="flex-1"><span class="block font-bold leading-snug">' + esc(c.title) + '</span><span class="block mt-1 text-sm ' + (pending ? 'text-slate-400' : 'text-orange-200') + '">勸募字號：' + esc(c.permit) + '</span></span>'
        + '<span class="text-xs font-bold rounded-full px-3 py-1 self-start sm:self-center ' + (c.status === '進行中' ? 'bg-orange-200 text-[#7C2D12]' : 'bg-white/15 text-white') + '">' + esc(c.status || '已結案') + '</span>'
        + '<span class="sr-only">（另開新視窗）</span></a></li>';
    }).join('');

    /* ---------- 年度報告 ---------- */
    $('rp-list').innerHTML = d.reports.map(function (y, i) {
      return '<details class="acc card"' + (i === 0 ? ' open' : '') + '><summary class="p-6 md:p-7 flex items-center gap-4">'
        + '<span class="font-display text-3xl font-bold text-[#C2410C] w-24 shrink-0">' + esc(y.year) + '</span>'
        + '<span class="flex-1"><span class="block font-bold text-lg">民國 ' + esc(y.year) + ' 年度</span><span class="block text-sm text-slate-600">' + y.items.length + ' 份文件</span></span>'
        + '<span class="acc-icon acc-chev w-10 h-10 rounded-full border border-stone-200 grid place-items-center shrink-0">' + SG.icon('chevron', 'w-5 h-5') + '</span></summary>'
        + '<ul class="px-6 md:px-7 pb-7 space-y-3">' + y.items.map(function (r, j) {
          var pv = SG.drive.pdfPreview(r.driveId), dl = SG.drive.pdfDownload(r.driveId);
          return '<li class="rounded-2xl border border-stone-200 p-5"><div class="flex flex-col md:flex-row md:items-center gap-4">'
            + '<span class="w-11 h-11 rounded-xl bg-orange-50 text-[#C2410C] grid place-items-center shrink-0">' + SG.icon('file', 'w-5 h-5') + '</span>'
            + '<span class="flex-1"><span class="block font-bold">' + esc(r.title) + '</span><span class="block text-sm text-slate-600">' + esc(r.type) + '・公告 ' + esc(r.date).replace(/-/g, '.') + '</span></span>'
            + '<span class="flex flex-wrap gap-2">'
            + (pv ? '<button type="button" class="btn btn-ghost !min-h-[44px] text-sm" data-preview="' + esc(pv) + '" aria-expanded="false" aria-controls="pv-' + i + '-' + j + '">' + SG.icon('eye', 'w-4 h-4') + '線上預覽</button>'
                  + '<a class="btn btn-primary !min-h-[44px] text-sm" href="' + esc(dl) + '">' + SG.icon('download', 'w-4 h-4') + '下載 PDF</a>'
                  : '<a class="btn btn-ghost !min-h-[44px] text-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + SG.icon('external', 'w-4 h-4') + '檢視文件<span class="sr-only">：' + esc(r.title) + '（另開新視窗，舊官網）</span></a>')
            + '</span></div>' + (pv ? '<div id="pv-' + i + '-' + j + '" class="mt-4" hidden></div>' : '') + '</li>';
        }).join('') + '</ul></details>';
    }).join('');
    $('rp-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-preview]'); if (!b) return;
      var box = $(b.getAttribute('aria-controls')), open = b.getAttribute('aria-expanded') === 'true';
      if (!open && !box.firstChild) box.innerHTML = '<iframe src="' + b.dataset.preview + '" title="文件預覽" class="w-full h-[70vh] rounded-2xl border border-stone-200" loading="lazy"></iframe>';
      box.hidden = open; b.setAttribute('aria-expanded', String(!open));
    });
    SG.icons($('main'));
  });
});
