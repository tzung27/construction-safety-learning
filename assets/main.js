// 營建工程安全學士學位學程｜學習心得網站 共用腳本
(function () {
  // 解析全部展開／收合
  document.querySelectorAll('[data-toggle-answers]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-toggle-answers') === 'open';
      document.querySelectorAll('details.answer').forEach(function (d) { d.open = mode; });
    });
  });

  // 列印按鈕：嵌入框架（線上發佈版）中無法列印，故隱藏
  var embedded = false;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    if (embedded) { btn.style.display = 'none'; return; }
    btn.addEventListener('click', function () { window.print(); });
  });

  // 列印前展開全部解析
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details.answer').forEach(function (d) { d.open = true; });
  });

  // 目錄 scroll spy
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + 120, idx = -1;
    targets.forEach(function (t, i) { if (t && t.offsetTop <= y) idx = i; });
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
