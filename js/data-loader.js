/* =====================================================================
 * 資料載入：data/*.json、Google Sheets CSV、Google Drive 圖片與 PDF
 * 對外介面：
 *   SG.data.load('services')      → Promise<資料>
 *   SG.data.news()                 → 先讀 Google Sheets（若有設定），失敗退回 news.json
 *   SG.drive.id(連結或ID)          → 純檔案 ID
 *   SG.drive.img(鍵名或ID, 寬度)   → 圖片網址
 *   SG.drive.hydrate(容器)         → 把 <img data-drive="鍵名"> 轉成真正圖片
 *   SG.drive.pdfPreview(ID) / pdfDownload(ID)
 * ===================================================================== */
(function () {
  'use strict';
  window.SG = window.SG || {};
  var cfg = function () { return SG.config || {}; };
  var cache = {};

  /* ---------------- JSON ---------------- */
  function load(name) {
    if (cache[name]) return cache[name];
    var p = fetch('data/' + name + '.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status + ' ' + r.statusText);
        return r.json();
      })
      .catch(function (err) {
        delete cache[name];
        if (location.protocol === 'file:') showFileProtocolNotice();
        console.error('[SG] 無法載入 data/' + name + '.json：', err);
        throw err;
      });
    cache[name] = p;
    return p;
  }

  function showFileProtocolNotice() {
    if (document.getElementById('sg-file-notice')) return;
    var box = document.createElement('div');
    box.id = 'sg-file-notice';
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;left:1rem;right:1rem;bottom:6rem;z-index:90;max-width:40rem;margin:auto;background:#1E293B;color:#fff;padding:1rem 1.25rem;border-radius:1rem;line-height:1.7;box-shadow:0 20px 40px -10px rgba(0,0,0,.4)';
    box.innerHTML = '<strong>本機預覽提示：</strong>直接雙擊開啟 HTML 時，瀏覽器會擋住資料檔讀取。'
      + '請在專案資料夾執行 <code style="background:#334155;padding:.1rem .4rem;border-radius:.4rem">python3 -m http.server 8000</code>，'
      + '再開啟 http://localhost:8000 ；上傳到 GitHub Pages 後即可正常顯示。';
    document.body.appendChild(box);
  }

  /* ---------------- CSV（Google Sheets 發布到網路） ---------------- */
  function parseCSV(text) {
    var rows = [], row = [], field = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') q = false;
        else field += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field); rows.push(row); row = []; field = '';
      } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return h.trim(); });
    return rows
      .filter(function (r) { return r.some(function (v) { return v.trim(); }); })
      .map(function (r) {
        var o = {};
        head.forEach(function (h, idx) { o[h] = (r[idx] || '').trim(); });
        return o;
      });
  }

  function loadCSV(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(parseCSV);
  }

  /* 最新消息：Google Sheets 優先，失敗退回 JSON */
  function news() {
    var url = (cfg().SHEETS || {}).newsCsv;
    var fromJson = function () { return load('news').then(function (d) { return d.items || d; }); };
    if (!url) return fromJson();
    return loadCSV(url).catch(function (e) {
      console.warn('[SG] Google Sheets 讀取失敗，改用 news.json', e);
      return fromJson();
    });
  }

  /* ---------------- Google Drive ---------------- */
  function driveId(v) {
    if (!v) return '';
    var m = String(v).match(/\/d\/([\w-]{10,})/) || String(v).match(/[?&]id=([\w-]{10,})/);
    if (m) return m[1];
    return /^[\w-]{10,}$/.test(v) ? v : '';
  }
  function raw(keyOrId) {
    var images = cfg().IMAGES || {};
    return Object.prototype.hasOwnProperty.call(images, keyOrId) ? images[keyOrId] : keyOrId;
  }
  /* 本機路徑（assets/…、http…非 Drive）直接使用 */
  function localPath(v) {
    return v && !driveId(v) && /[./]/.test(v) ? v : '';
  }
  /* lh3.googleusercontent.com 可直接嵌入公開分享的 Drive 圖片，=w 參數可要求縮圖寬度 */
  function img(keyOrId, width) {
    var v = raw(keyOrId);
    var id = driveId(v);
    if (id) return 'https://lh3.googleusercontent.com/d/' + id + '=w' + (width || 1600);
    return localPath(v);
  }

  var PH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';

  function placeholder(el, reason) {
    var frame = el.parentElement;
    if (!frame || frame.querySelector('.img-placeholder')) return;
    el.hidden = true;
    var ph = document.createElement('div');
    ph.className = 'img-placeholder';
    ph.setAttribute('role', 'img');
    ph.setAttribute('aria-label', el.getAttribute('alt') || '圖片');
    ph.innerHTML = PH_ICON + '<span>' + (el.getAttribute('alt') || '') + '</span>'
      + (cfg().PROTOTYPE ? '<span style="opacity:.75;font-size:.72rem">' + reason + '</span>' : '');
    frame.appendChild(ph);
  }

  function hydrate(root) {
    (root || document).querySelectorAll('img[data-drive]').forEach(function (el) {
      if (el.dataset.hydrated) return;
      el.dataset.hydrated = '1';
      var key = el.dataset.drive;
      var w = parseInt(el.dataset.width || '1600', 10);
      var src = img(key, w);
      if (!src) { placeholder(el, '圖片待上傳：config.js → IMAGES.' + key); return; }
      el.addEventListener('error', function () { placeholder(el, '圖片載入失敗，請確認 Drive 已開放「知道連結的任何人」'); }, { once: true });
      if (!el.hasAttribute('loading')) el.loading = 'lazy';
      el.decoding = 'async';
      if (driveId(raw(key))) {
        el.srcset = [Math.round(w / 2), w, w * 2].map(function (x) { return img(key, x) + ' ' + x + 'w'; }).join(', ');
        el.sizes = el.sizes || '100vw';
      }
      el.src = src;
    });
  }

  SG.data = { load: load, news: news, parseCSV: parseCSV, loadCSV: loadCSV };
  SG.drive = {
    id: driveId,
    img: img,
    hydrate: hydrate,
    pdfPreview: function (v) { var id = driveId(v); return id ? 'https://drive.google.com/file/d/' + id + '/preview' : ''; },
    pdfDownload: function (v) { var id = driveId(v); return id ? 'https://drive.google.com/uc?export=download&id=' + id : ''; },
  };
})();
