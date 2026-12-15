/* =====================================================================
 * 無障礙工具：字級切換（標準 16 / 放大 18 / 特大 20）、高對比模式、鍵盤支援
 * 本檔放在 <head> 不加 defer，先套用使用者偏好，避免畫面閃動。
 * ===================================================================== */
(function () {
  'use strict';
  window.SG = window.SG || {};
  var root = document.documentElement;
  var KEY_SIZE = 'sg-font-size';
  var KEY_HC = 'sg-high-contrast';
  var SIZES = { normal: '16px', large: '18px', xlarge: '20px' };
  var LABELS = { normal: '標準', large: '放大', xlarge: '特大' };

  function read(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* 隱私模式下忽略 */ }
  }

  function applySize(size) {
    if (!SIZES[size]) size = 'normal';
    root.style.fontSize = SIZES[size];
    root.dataset.fontSize = size;
    document.querySelectorAll('[data-font-size]').forEach(function (btn) {
      if (btn === root) return;
      btn.setAttribute('aria-pressed', String(btn.dataset.fontSize === size));
    });
  }

  function applyContrast(on) {
    root.classList.toggle('hc', on);
    document.querySelectorAll('[data-toggle-contrast]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function announce(msg) {
    var live = document.getElementById('sg-live');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 50);
  }

  /* 立即套用（尚未載入 body 時也可執行） */
  applySize(read(KEY_SIZE, 'normal'));
  applyContrast(read(KEY_HC, '0') === '1');

  SG.a11y = {
    setSize: function (size) {
      write(KEY_SIZE, size);
      applySize(size);
      announce('字級已調整為' + LABELS[size]);
    },
    toggleContrast: function () {
      var on = !root.classList.contains('hc');
      write(KEY_HC, on ? '1' : '0');
      applyContrast(on);
      announce(on ? '已開啟高對比模式' : '已關閉高對比模式');
    },
    /* 由 components.js 在頁首渲染完成後呼叫，綁定按鈕 */
    bind: function () {
      document.querySelectorAll('button[data-font-size]').forEach(function (btn) {
        btn.addEventListener('click', function () { SG.a11y.setSize(btn.dataset.fontSize); });
      });
      document.querySelectorAll('[data-toggle-contrast]').forEach(function (btn) {
        btn.addEventListener('click', SG.a11y.toggleContrast);
      });
      applySize(root.dataset.fontSize);
      applyContrast(root.classList.contains('hc'));
    },
    announce: announce,
  };

  /* 鍵盤操作：滑鼠點擊時不顯示焦點框、鍵盤操作時顯示（搭配 :focus-visible） */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') root.classList.add('using-keyboard');
  });
  document.addEventListener('mousedown', function () {
    root.classList.remove('using-keyboard');
  });

  /* 導盲磚：Alt+U / Alt+C / Alt+Z 會觸發 accesskey，這裡確保焦點移到該區塊 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.sg-accesskey');
    if (!a) return;
    e.preventDefault();
    a.focus();
  });
})();
