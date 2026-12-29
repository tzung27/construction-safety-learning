// 營建工程安全學士學位學程｜學習心得網站 共用腳本
(function () {
  // 解析全部展開／收合
  document.querySelectorAll('[data-toggle-answers]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-toggle-answers') === 'open';
      document.querySelectorAll('details.answer, details.best').forEach(function (d) { d.open = mode; });
    });
  });

  // 圖卡全部顯示／隱藏（預設隨答案區一起展開）
  var cards = document.querySelectorAll('details.cards'), cardBtn = document.querySelector('[data-toggle-cards]');
  function syncCards() {
    var open = Array.prototype.every.call(cards, function (d) { return d.open && d.closest('details.answer').open; }); // 看得到才算顯示
    cardBtn.textContent = open ? '隱藏全部圖卡' : '顯示全部圖卡';
    cardBtn.setAttribute('aria-pressed', open);
  }
  if (cardBtn) {
    cardBtn.addEventListener('click', function () {
      var show = cardBtn.getAttribute('aria-pressed') !== 'true';
      cards.forEach(function (d) { d.open = show; });
      if (show) document.querySelectorAll('details.answer').forEach(function (d) { d.open = true; }); // 答案區收合時也要看得到圖卡
    });
    document.querySelectorAll('details.cards, details.answer').forEach(function (d) { d.addEventListener('toggle', syncCards); });
  }

  // 列印按鈕：嵌入框架（線上發佈版）中無法列印，故隱藏
  var embedded = false;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    if (embedded) { btn.style.display = 'none'; return; }
    btn.addEventListener('click', function () { window.print(); });
  });

  // 列印前展開全部解析
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });

  // 目錄 scroll spy
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + 160, idx = -1;
    targets.forEach(function (t, i) { if (t && t.offsetParent && t.offsetTop <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
    var top = document.querySelector('.to-top');
    if (top) top.classList.toggle('show', window.scrollY > 600);
  }
  if (links.length) { window.addEventListener('scroll', spy, { passive: true }); spy(); }

  // 回到頂端
  var topBtn = document.querySelector('.to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
  }
})();
