/* services.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  'use strict';
  var esc = SG.esc;

  SG.data.load('services').then(function (d) {
    var items = d.items;
    var byId = {}; items.forEach(function (s) { byId[s.id] = s; });

    /* ---------- 服務導覽 ---------- */
    var nav = document.querySelector('#svc-nav ul');
    nav.innerHTML = items.map(function (s) {
      return '<li class="shrink-0"><a href="#' + s.id + '" class="chip text-sm whitespace-nowrap" data-spy="' + s.id + '">' + esc(s.name.replace('暨失智據點', '').replace('身障自立生活中心－', '')) + '</a></li>';
    }).join('');

    /* ---------- 服務內容 ---------- */
    var list = document.getElementById('svc-list');
    list.innerHTML = items.map(function (s, idx) {
      var flip = idx % 2 === 1;
      var html = '<section id="' + s.id + '" class="pt-20 md:pt-28 scroll-mt-40" aria-labelledby="' + s.id + '-title">'
        + '<div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">'
        /* 文字 */
        + '<div class="lg:col-span-7 ' + (flip ? 'lg:order-2' : '') + '">'
        + '<p class="flex items-center gap-3 text-sm font-bold text-[#C2410C]"><span class="w-11 h-11 grid place-items-center rounded-2xl bg-orange-50">' + SG.icon(s.icon, 'w-6 h-6') + '</span>服務 ' + String(idx + 1).padStart(2, '0') + '</p>'
        + '<h2 id="' + s.id + '-title" class="mt-4 font-display text-3xl md:text-[2.6rem] md:leading-tight font-bold">' + esc(s.name) + '</h2>'
        + '<p class="mt-2 text-xl text-slate-700 font-medium">' + esc(s.tagline) + '</p>'
        + '<p class="mt-5 text-lg text-slate-600 leading-relaxed">' + esc(s.intro) + '</p>'
        + '<div class="mt-8 rounded-3xl bg-orange-50 border border-orange-100 p-6">'
        + '<h3 class="font-bold flex items-center gap-2">' + SG.icon('users', 'w-5 h-5 text-[#C2410C]') + '服務對象</h3>'
        + '<ul class="mt-3 space-y-2">' + s.audience.map(function (a) { return '<li class="flex gap-2">' + SG.icon('check', 'w-5 h-5 text-[#C2410C] shrink-0 mt-1') + '<span>' + esc(a) + '</span></li>'; }).join('') + '</ul></div>'
        + '</div>'
        /* 圖片＋聯絡 */
        + '<div class="lg:col-span-5 ' + (flip ? 'lg:order-1' : '') + ' lg:sticky lg:top-40 space-y-4">'
        + '<div class="img-frame rounded-[2rem] aspect-[4/3]"><img data-drive="' + s.image + '" data-width="900" alt="' + esc(s.name) + '服務情境照片"></div>'
        + '<div class="card p-6 !bg-[#1E293B] !border-[#1E293B] text-white">'
        + '<p class="text-sm text-slate-300">' + esc(s.contact.label) + '</p>'
        + '<a href="' + SG.tel(s.contact.phone) + '" class="mt-1 flex items-center gap-3 text-2xl font-black text-white hover:text-orange-200">' + SG.icon('phone', 'w-6 h-6 text-[#F37021]') + esc(s.contact.phone) + '</a>'
        + (s.contact.extra ? '<p class="mt-2 text-sm text-slate-300">' + esc(s.contact.extra) + '</p>' : '')
        + (s.address ? '<p class="mt-2 text-sm text-slate-300 flex gap-2">' + SG.icon('pin', 'w-4 h-4 shrink-0 mt-1') + esc(s.address) + '</p>' : '')
        + '</div></div>'
        + '</div>';

      /* 服務內容 Bento */
      html += '<div class="mt-10"><h3 class="text-xl font-bold mb-5">服務內容</h3>'
        + '<ul class="grid sm:grid-cols-2 ' + (s.features.length > 3 ? 'lg:grid-cols-' + Math.min(s.features.length, 4) : 'lg:grid-cols-3') + ' gap-4">'
        + s.features.map(function (f, i) {
          var big = s.features.length === 5 && i === 0;
          return '<li class="card card-hover p-6 md:p-7 flex flex-col ' + (big ? 'lg:col-span-2 lg:row-span-1 !bg-orange-50 !border-orange-200' : '') + '">'
            + '<span class="w-11 h-11 grid place-items-center rounded-2xl ' + (big ? 'bg-white' : 'bg-orange-50') + ' text-[#C2410C]">' + SG.icon(f.icon || 'check', 'w-5 h-5') + '</span>'
            + '<h4 class="mt-4 text-lg font-bold">' + esc(f.name) + '</h4>'
            + '<p class="mt-2 text-slate-600 text-[0.95rem] flex-1">' + esc(f.desc) + '</p>'
            + (f.phone ? '<p class="mt-4 text-sm font-bold text-slate-800 flex items-center gap-1.5">' + SG.icon('phone', 'w-4 h-4 text-[#C2410C]') + esc(f.phone) + '</p>' : '')
            + '</li>';
        }).join('') + '</ul></div>';

      /* 收費表 */
      if (s.fees) {
        html += '<div class="mt-10 card p-6 md:p-8 overflow-hidden"><h3 class="text-xl font-bold">' + esc(s.fees.title) + '</h3>'
          + '<p class="mt-2 text-sm text-slate-600">' + esc(s.fees.note) + '</p>'
          + '<div class="mt-5 overflow-x-auto -mx-6 md:mx-0 px-6 md:px-0"><table class="data-table w-full min-w-[640px] text-left text-[0.95rem]">'
          + '<caption class="sr-only">' + esc(s.fees.title) + '（單位：新台幣元）</caption>'
          + '<thead><tr>' + s.fees.columns.map(function (c) { return '<th scope="col" class="px-4 py-3 font-bold border-b border-stone-200">' + esc(c) + '</th>'; }).join('') + '</tr></thead>'
          + '<tbody>' + s.fees.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row" class="px-4 py-3 font-bold border-b border-stone-100">' + esc(c) + '</th>' : '<td class="px-4 py-3 border-b border-stone-100 tabular-nums">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>'
          + '</table></div></div>';
      }

      /* 申請流程 */
      html += '<div class="mt-10"><h3 class="text-xl font-bold mb-5">申請流程</h3><ol class="grid md:grid-cols-' + Math.min(s.steps.length, 4) + ' gap-4">'
        + s.steps.map(function (st, i) {
          return '<li class="relative card p-6 pt-14"><span class="absolute top-5 left-6 font-black text-3xl text-[#F37021]/70 leading-none" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span><span class="sr-only">步驟 ' + (i + 1) + '：</span>' + esc(st) + '</li>';
        }).join('') + '</ol></div>';

      /* 下載與來源 */
      html += '<div class="mt-6 flex flex-wrap gap-3 text-sm">'
        + (s.downloads || []).map(function (dl) { return '<a href="' + esc(dl.url) + '" target="_blank" rel="noopener" class="chip">' + SG.icon('download', 'w-4 h-4') + esc(dl.name) + '</a>'; }).join('')
        + '<a href="' + esc(s.source) + '" target="_blank" rel="noopener" class="chip">' + SG.icon('external', 'w-4 h-4') + '舊官網原始頁面</a></div>';

      return html + '</section>';
    }).join('');
    SG.drive.hydrate(list);

    /* 捲動偵測：目前段落的分頁籤加亮 */
    var links = nav.querySelectorAll('[data-spy]');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.dataset.spy === e.target.id;
          a.classList.toggle('is-active', on);
          if (on) { a.setAttribute('aria-current', 'location'); a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    items.forEach(function (s) { io.observe(document.getElementById(s.id)); });

    if (location.hash && location.hash !== '#finder') {
      var t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { t.scrollIntoView(); }, 50);
    }

    /* ---------- 照護資源小幫手 ---------- */
    var Q1 = [
      { id: 'elder', label: '失能或年長的家人', icon: 'home' },
      { id: 'dementia', label: '失智症的家人', icon: 'brain' },
      { id: 'disabled', label: '身心障礙的家人或自己', icon: 'accessibility' },
      { id: 'cancer', label: '癌症病友', icon: 'ribbon' },
      { id: 'caregiver', label: '我是照顧者，需要喘口氣', icon: 'users' },
      { id: 'learn', label: '55 歲以上想學習／學生想申請獎學金', icon: 'school' },
    ];
    var Q2 = {
      elder: [['home', '有人到家協助照顧', ['longterm']], ['meal', '每天送餐', ['longterm']], ['car', '就醫復健接送', ['longterm']], ['bath', '到宅沐浴', ['longterm']]],
      dementia: [['home', '白天有地方安心托顧', ['dementia']], ['coffee', '輕度失智的活動與復能', ['banban']], ['pin', '防走失（BBCall）', ['dementia']], ['users', '家屬支持與課程', ['caregiver', 'dementia']]],
      disabled: [['accessibility', '自立生活、個人助理', ['independent']], ['home', '居家照顧與喘息', ['longterm']], ['users', '照顧者支持', ['caregiver']], ['home', '先體驗自立生活', ['independent']]],
      cancer: [['heart', '化療落髮需要假髮', ['cancer']], ['gift', '康復用品、飲食手冊', ['cancer']], ['phone', '癌症資源轉介諮詢', ['cancer']], ['users', '照顧家屬的支持', ['caregiver']]],
      caregiver: [['clock', '喘息服務（找人替手）', ['longterm']], ['heart', '心理協談、支持團體', ['caregiver']], ['hand', '學習照顧技巧', ['caregiver']], ['sparkle', '紓壓活動', ['caregiver']]],
      learn: [['school', '松年大學（55 歲以上）', ['senior-uni']], ['award', '醫護神學清寒獎學金', ['scholarship']], ['hand', '我想當志工', []], ['users', '來日照中心參訪', ['dementia']]],
    };
    var q1 = document.getElementById('q1-options'), q2 = document.getElementById('q2-options');
    var q2f = document.getElementById('q2'), out = document.getElementById('finder-result'), reset = document.getElementById('finder-reset');
    var radio = function (name, val, label, icon, i) {
      return '<div class="radio-card relative"><input type="radio" name="' + name + '" id="' + name + '-' + i + '" value="' + val + '">'
        + '<label for="' + name + '-' + i + '" class="!justify-start gap-3 !text-left !min-h-[64px]"><span class="w-10 h-10 shrink-0 grid place-items-center rounded-xl bg-orange-50 text-[#C2410C]">' + SG.icon(icon, 'w-5 h-5') + '</span>' + esc(label) + '</label></div>';
    };
    q1.innerHTML = Q1.map(function (o, i) { return radio('who', o.id, o.label, o.icon, i); }).join('');
    q1.addEventListener('change', function (e) {
      var opts = Q2[e.target.value];
      q2.innerHTML = opts.map(function (o, i) { return radio('need', i, o[1], o[0], i); }).join('');
      q2f.hidden = false; out.replaceChildren(); reset.hidden = false;
      q2f.querySelector('legend').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    q2.addEventListener('change', function (e) {
      var who = q1.querySelector('input:checked').value;
      var opt = Q2[who][+e.target.value];
      var ids = opt[2];
      if (!ids.length) {
        out.innerHTML = '<div class="rounded-3xl bg-orange-50 border border-orange-200 p-6 md:p-8"><p class="text-xl font-bold">歡迎加入志工行列！</p><p class="mt-2 text-slate-700">長期與短期志工都需要您，請到志工招募專區了解服務內容與報名方式。</p><a href="donate.html#volunteer" class="btn btn-primary mt-5">前往志工招募</a></div>';
      } else {
        out.innerHTML = '<p class="text-lg font-bold mb-4">建議您先了解：</p><div class="grid md:grid-cols-2 gap-4">' + ids.map(function (id) {
          var s = byId[id];
          return '<article class="card card-hover relative p-6 md:p-7 !bg-orange-50 !border-orange-200 flex flex-col">'
            + '<h3 class="text-2xl font-bold"><a href="#' + s.id + '" class="stretched-link">' + esc(s.name) + '</a></h3>'
            + '<p class="mt-2 text-slate-700">' + esc(s.tagline) + '</p>'
            + '<p class="mt-4 font-bold flex items-center gap-2">' + SG.icon('phone', 'w-5 h-5 text-[#C2410C]') + esc(s.contact.label) + '：<a href="' + SG.tel(s.contact.phone) + '" class="relative z-10 text-[#C2410C] underline underline-offset-4">' + esc(s.contact.phone) + '</a></p>'
            + '</article>';
        }).join('') + '</div>';
      }
      out.setAttribute('tabindex', '-1'); out.focus({ preventScroll: true });
      out.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    reset.addEventListener('click', function () {
      q1.querySelectorAll('input').forEach(function (i) { i.checked = false; });
      q2f.hidden = true; out.replaceChildren(); reset.hidden = true; q1.querySelector('input').focus();
    });
  });
});
