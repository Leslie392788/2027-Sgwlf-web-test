/* sitemap.html 專用腳本（由 components.js 觸發 sg:ready 後執行） */
document.addEventListener('sg:ready', function () {
  var esc = SG.esc, n = 0;
  var home = '<section class="card p-8"><h3 class="text-xl font-bold"><a href="index.html" class="hover:text-[#B45309]">' + (++n) + '. 首頁</a></h3><ul class="mt-4 space-y-2 text-slate-700"><li>主視覺輪播橫幅</li><li>快捷選單</li><li>家屬／支持者雙軌入口</li><li>服務 Bento 卡片、影響力數據、最新消息、愛的故事</li></ul></section>';
  document.getElementById('tree').innerHTML = home + SG.NAV.map(function (c) {
    var idx = ++n;
    return '<section class="card p-8"><h3 class="text-xl font-bold"><a href="' + esc(c.href) + '" class="hover:text-[#B45309]">' + idx + '. ' + esc(c.label) + '</a></h3>'
      + c.groups.map(function (g, gi) {
        return '<h4 class="mt-5 text-sm font-bold text-[#B45309]">' + idx + '.' + (gi + 1) + ' ' + esc(g.title) + '</h4><ul class="mt-2 space-y-1.5">'
          + g.links.map(function (l) { return '<li><a href="' + esc(l[1]) + '" class="text-slate-700 hover:text-[#B45309] underline-offset-4 hover:underline">' + esc(l[0]) + '</a></li>'; }).join('') + '</ul>';
      }).join('') + '</section>';
  }).join('');
});
