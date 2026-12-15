/* =====================================================================
 * 無障礙工具：鍵盤焦點、導盲磚、螢幕報讀即時通知。
 * （字級切換、高對比模式依使用者決議移除；需要時可用瀏覽器縮放 Ctrl + / Ctrl -）
 * ===================================================================== */
(function () {
  'use strict';
  window.SG = window.SG || {};
  var root = document.documentElement;
  function announce(msg) {
    var live = document.getElementById('sg-live');
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 50);
  }

  /* 字級切換、高對比模式已依使用者決議移除：清除舊設定，避免曾調整者卡在放大字級或黑底畫面 */
  try { localStorage.removeItem('sg-font-size'); localStorage.removeItem('sg-high-contrast'); } catch (e) { /* 忽略 */ }

  SG.a11y = {
    bind: function () {},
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
