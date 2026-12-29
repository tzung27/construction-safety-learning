// 營建工程安全學士學位學程｜學習心得網站 共用腳本
(function () {
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function clean(s) { return s.replace(/\s+/g, ' ').trim(); }
  function store(k, v) { // 瀏覽器不允許儲存時，功能照常，只是不記住
    try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; }
  }
  function center(box, item) { if (box && item) box.scrollLeft += item.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - item.offsetWidth) / 2; }

  /* ---------- 導覽列：讓目前課程出現在畫面內 ---------- */
  var siteNav = $('.site-nav');

  /* ---------- 答案、圖卡、列印按鈕 ---------- */
  $$('[data-toggle-answers]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('data-toggle-answers') === 'open';
      $$('details.answer, details.best').forEach(function (d) { d.open = open; });
    });
  });
  var cards = $$('details.cards'), cardBtn = $('[data-toggle-cards]');
  if (cardBtn) {
    var syncCards = function () {
      var open = cards.every(function (d) { return d.open && d.closest('details.answer').open; });
      cardBtn.textContent = open ? '隱藏全部圖卡' : '顯示全部圖卡';
      cardBtn.setAttribute('aria-pressed', open);
    };
    cardBtn.addEventListener('click', function () {
      var show = cardBtn.getAttribute('aria-pressed') !== 'true';
      cards.forEach(function (d) { d.open = show; });
      if (show) $$('details.answer').forEach(function (d) { d.open = true; });
    });
    $$('details.cards, details.answer').forEach(function (d) { d.addEventListener('toggle', syncCards); });
  }
  var qaBtn = $('#qa-toggle'), qaAns = $$('#qa details.best');
  if (qaBtn) {
    var syncQa = function () {
      var hid = qaAns.every(function (d) { return !d.open; });
      qaBtn.textContent = hid ? '顯示所有解答' : '隱藏所有解答'; qaBtn.setAttribute('aria-pressed', hid);
    };
    qaBtn.addEventListener('click', function () { var open = qaBtn.getAttribute('aria-pressed') === 'true'; qaAns.forEach(function (d) { d.open = open; }); });
    qaAns.forEach(function (d) { d.addEventListener('toggle', syncQa); });
  }

  var embedded = false;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  $$('[data-print]').forEach(function (btn) {
    if (embedded) { btn.style.display = 'none'; return; }
    btn.addEventListener('click', function () { window.print(); });
  });
  $$('[data-sheet]').forEach(function (b) { // 只印練習題或問答題
    b.addEventListener('click', function () {
      var c = document.body.classList;
      c.add(b.dataset.of === 'qa' ? 'print-qa' : 'print-quiz'); c.toggle('print-key', b.dataset.sheet === 'key');
      window.print();
    });
  });
  var opened = [];
  window.addEventListener('beforeprint', function () { // 列印時展開，印完恢復原狀
    opened = $$('details').filter(function (d) { return !d.open; });
    opened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    opened.forEach(function (d) { d.open = false; }); opened = [];
    document.body.classList.remove('print-quiz', 'print-qa', 'print-key');
  });

  /* ---------- 手機表格：每列變成一張卡片 ---------- */
  $$('.table-wrap table').forEach(function (t) {
    var heads = $$('thead th', t).map(function (h) { return clean(h.textContent); });
    if (heads.length < 2) return;
    t.classList.add('stack');
    if (heads.length > 2) $$('tbody tr', t).forEach(function (r) { $$('td', r).forEach(function (c, i) { if (i) c.setAttribute('data-l', heads[i]); }); });
  });

  /* ---------- 一次顯示一章 ---------- */
  var pagers = [];
  $$('.layout').forEach(function (L) {
    var toc = $('.toc', L), main = $('main', L); if (!toc) return;
    var links = $$('a[href^="#"]', toc), secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if (secs.length < 2 || secs.indexOf(null) >= 0) return;
    var all = el('button', 'toc-all', '全部'); all.type = 'button'; all.title = '一次顯示所有章節'; toc.appendChild(all);
    var foot = el('nav', 'pager'), prev = el('a', 'pager-prev'), next = el('a', 'pager-next');
    foot.setAttribute('aria-label', '章節切換'); foot.appendChild(prev); foot.appendChild(next); main.appendChild(foot);
    var P = { L: L, secs: secs, cur: 0, all: false };
    function mark(i) {
      links.forEach(function (a, k) { var on = k === i; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      center(toc, links[i]);
    }
    P.show = function (i) {
      P.cur = i;
      secs.forEach(function (s, k) { s.classList.toggle('pg-off', !P.all && k !== i); });
      all.setAttribute('aria-pressed', P.all); all.classList.toggle('active', P.all);
      foot.hidden = P.all;
      [[prev, i - 1, '← 上一章'], [next, i + 1, '下一章 →']].forEach(function (x) {
        var a = x[0], s = secs[x[1]]; a.style.visibility = s ? '' : 'hidden';
        if (!s) { a.removeAttribute('href'); return; }
        a.href = '#' + s.id; a.textContent = ''; a.appendChild(el('small', '', x[2])); a.appendChild(el('b', '', links[x[1]].textContent));
      });
      mark(i);
    };
    P.spy = function () {
      if (!P.all || L.hidden) return;
      var i = 0; secs.forEach(function (s, k) { if (s.getBoundingClientRect().top <= 160) i = k; });
      if (i !== P.cur) { P.cur = i; mark(i); }
    };
    links.concat([prev, next]).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var h = a.getAttribute('href'); if (!h || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault(); if (location.hash !== h) history.pushState(null, '', h); route(true);
      });
    });
    all.addEventListener('click', function () { P.all = !P.all; P.show(P.cur); secs[P.cur].scrollIntoView({ behavior: 'instant' }); });
    P.show(0); pagers.push(P);
  });

  /* ---------- 期中考／期末考、重點／問答題分頁 ---------- */
  var tabs = $$('.exam-tabs [role="tab"]');
  function pane(t) { return document.getElementById(t.getAttribute('aria-controls')); }
  function pick(i) {
    tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; pane(t).hidden = !on; });
    pagers.forEach(function (P) { if (!P.L.hidden) P.show(P.cur); }); // 顯示後才量得到目錄位置
  }
  tabs.forEach(function (t, k) {
    function go(i) { history.pushState(null, '', tabs[i].dataset.hash ? '#' + tabs[i].dataset.hash : location.pathname + location.search); pick(i); }
    t.addEventListener('click', function () { go(k); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = (k + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; go(i); tabs[i].focus();
    });
  });

  /* 依網址 #編號 決定顯示哪個分頁、哪一章 */
  function route(scroll) {
    var id = decodeURIComponent(location.hash.slice(1)), target = id && document.getElementById(id);
    if (tabs.length) {
      var i = tabs.findIndex(function (t) { return id && (t.dataset.hash === id || (target && pane(t).contains(target))); });
      pick(i < 0 ? 0 : i);
    }
    if (!target) { pagers.forEach(function (P) { if (!P.L.hidden) P.show(0); }); return; } // 沒指定章節就回到第一章
    pagers.forEach(function (P) { var k = P.secs.findIndex(function (s) { return s.contains(target); }); if (k >= 0) P.show(k); });
    if (scroll) target.scrollIntoView({ behavior: 'instant' });
  }
  window.addEventListener('popstate', function () { route(true); });
  window.addEventListener('hashchange', function () { route(true); });
  route(true);

  /* ---------- 練習題 ---------- */
  var Q = $('#qz');
  if (Q) (function () {
    var KEY = 'quiz-wrong:' + location.pathname.split('/').pop(), items = $$('.quiz > li', Q);
    var bar = $('.quiz-bar'), score = $('.quiz-score'), allBox = $('#qz-all'), reset = $('#qz-reset'), article = Q.closest('.question');
    var wrong = store(KEY) || [], only = false, done = 0, ok = 0;
    items.forEach(function (li) {
      var p = $('p', li).cloneNode(true); $$('small', p).forEach(function (s) { s.remove(); }); li._id = clean(p.textContent);
      var b = $$('.opts button', li); li._mc = !li.dataset.fill && b.length > 2 ? b : null;
      if (!li._mc) return;
      li._mc.forEach(function (x, i) { x._from = 'ABCD'[i]; x._text = x.textContent.replace(/^\([A-D]\)\s*/, ''); });
      li._why = []; var w = document.createTreeWalker($('.why', li), NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) if (/\([A-D]\)/.test(n.nodeValue)) li._why.push([n, n.nodeValue]);
    });
    wrong = wrong.filter(function (id) { return items.some(function (li) { return li._id === id; }); });
    var wBtn = el('button', 'qz-wrong'); wBtn.type = 'button'; bar.appendChild(wBtn);
    var note = el('p', 'qz-note'); note.setAttribute('role', 'status'); bar.after(note);

    function live() { return items.filter(function (li) { return !li.classList.contains('qz-off'); }); }
    function draw() {
      score.innerHTML = '已作答 <b>' + done + '</b>／' + live().length + '，答對 <b>' + ok + '</b> 題';
      wBtn.textContent = only ? '← 回到全部題目' : '錯題本（' + wrong.length + '）';
      wBtn.disabled = !only && !wrong.length; wBtn.setAttribute('aria-pressed', only);
    }
    function shuffle(li) { // 打亂選項，解析裡的 (A)(B)(C)(D) 一起更新
      if (!li._mc) return;
      var a = li._mc.slice(), map = {};
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
      a.forEach(function (b, k) { map[b._from] = 'ABCD'[k]; b.textContent = '(' + 'ABCD'[k] + ') ' + b._text; b.parentNode.appendChild(b); });
      li._why.forEach(function (x) { x[0].nodeValue = x[1].replace(/\(([A-D])\)/g, function (m, c) { return '(' + map[c] + ')'; }); });
    }
    function clear(mix) {
      items.forEach(function (li) {
        li.classList.remove('answered', 'right', 'wrong'); $('.result', li).textContent = '';
        $$('.picked', li).forEach(function (b) { b.classList.remove('picked'); });
        var i = $('input', li); if (i) { i.value = ''; i.readOnly = false; }
        if (mix) shuffle(li);
      });
      done = ok = 0; allBox.checked = false; Q.classList.remove('reveal'); note.textContent = '';
    }
    function filter() {
      items.forEach(function (li) { li.classList.toggle('qz-off', only && wrong.indexOf(li._id) < 0); });
      $$('ol.quiz', Q).forEach(function (ol) { var none = !$('li:not(.qz-off)', ol); ol.classList.toggle('qz-off', none); if (ol.previousElementSibling) ol.previousElementSibling.classList.toggle('qz-off', none); });
    }
    function mark(li, right) {
      li.classList.add('answered', right ? 'right' : 'wrong');
      $('.result', li).textContent = right ? '答對了！' : '答錯了，已加入錯題本。';
      done++; if (right) ok++;
      var k = wrong.indexOf(li._id);
      if (right && k >= 0) wrong.splice(k, 1); else if (!right && k < 0) wrong.push(li._id);
      store(KEY, wrong); draw();
      if (done === live().length) note.textContent = only && !wrong.length ? '錯題都答對了，很棒！' : '全部做完了，答對 ' + ok + ' 題。' + (wrong.length ? '可以按「錯題本」只練答錯的題目。' : '');
    }
    // 統一全形／半形、大小寫與空白，並去掉常見單位
    function norm(s) { return s.normalize('NFKC').toUpperCase().replace(/\s/g, '').replace(/(分貝|DB|DBA|小時|年|人|分鐘|毫升|ML|種|項)$/, ''); }
    items.forEach(function (li) {
      if (li.dataset.fill) {
        $('form', li).addEventListener('submit', function (e) {
          e.preventDefault(); var i = $('input', li), v = norm(i.value);
          if (li.classList.contains('answered')) return;
          if (!v) { i.focus(); return; }
          i.readOnly = true; mark(li, li.dataset.fill.split('|').some(function (a) { return norm(a) === v; }));
        });
        return;
      }
      $$('.opts button', li).forEach(function (b) {
        b.addEventListener('click', function () {
          if (li.classList.contains('answered')) return;
          b.classList.add('picked'); mark(li, b.dataset.v === li.dataset.ans);
        });
      });
    });
    allBox.addEventListener('change', function () { Q.classList.toggle('reveal', allBox.checked); });
    reset.textContent = '重新作答（打亂選項）';
    reset.addEventListener('click', function () { clear(true); filter(); draw(); article.scrollIntoView({ behavior: 'instant' }); });
    wBtn.addEventListener('click', function () { only = !only; clear(true); filter(); draw(); article.scrollIntoView({ behavior: 'instant' }); });
    draw();
  })();

  /* ---------- 錯誤選項：作答後滑鼠移入、點選或用鍵盤停留時，顯示音標與中文 ---------- */
  if ($('.opts [data-w]')) (function () {
    var tip = el('div'); tip.id = 'opt-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.appendChild(tip);
    var cur = null;
    function hide() { if (cur) cur.removeAttribute('aria-describedby'); cur = null; tip.hidden = true; }
    function show(b) {
      if (!b.closest('.answered, .reveal')) return; // 作答前不顯示，避免透露答案
      if (cur && cur !== b) hide();
      cur = b; tip.textContent = '';
      var d = b.dataset.w.split('#');
      if (d[0]) tip.appendChild(el('div', '', d[0]));
      d[1].split(';').forEach(function (x) {
        var p = x.split('|'), r = el('div'), w = el('b', '', p[0]), k = el('i', '', '[' + p[1] + ']'); w.lang = k.lang = 'en';
        r.appendChild(w); r.appendChild(k); r.appendChild(document.createTextNode(p[2])); tip.appendChild(r);
      });
      tip.hidden = false; b.setAttribute('aria-describedby', 'opt-tip');
      var q = b.getBoundingClientRect(), t = tip.getBoundingClientRect(), top = q.top - t.height - 8;
      tip.style.left = Math.max(8, Math.min(q.left, document.documentElement.clientWidth - t.width - 8)) + 'px';
      tip.style.top = (top < 130 ? q.bottom + 8 : top) + 'px'; // 上方有固定選單，放不下就放下面
    }
    function at(e) { return e.target.closest && e.target.closest('.opts [data-w]'); }
    document.addEventListener('mouseover', function (e) { var b = at(e); if (b) show(b); else if (cur) hide(); });
    document.addEventListener('focusin', function (e) { var b = at(e); if (b) show(b); else if (cur) hide(); });
    document.addEventListener('click', function (e) { var b = at(e); if (b) show(b); else if (cur) hide(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) hide(); });
    window.addEventListener('scroll', function () { if (cur) hide(); }, { passive: true });
  })();

  /* ---------- 全站搜尋 ---------- */
  var openBtn = el('button', 'search-btn', '搜尋'); openBtn.type = 'button'; openBtn.setAttribute('aria-haspopup', 'dialog');
  $('.site-header .inner').appendChild(openBtn);
  center(siteNav, $('.site-nav a.active')); // 搜尋按鈕放好後才量得準
  var dlg = el('dialog', 'search'); dlg.setAttribute('aria-label', '全站搜尋');
  dlg.innerHTML = '<div class="search-top"><input type="search" placeholder="輸入關鍵字，例如 PDCA、噪音" aria-label="搜尋關鍵字" autocomplete="off"><button type="button" class="btn">關閉</button></div><p class="search-info" role="status"></p><div class="search-list"></div>';
  document.body.appendChild(dlg);
  var box = $('input', dlg), info = $('.search-info', dlg), list = $('.search-list', dlg), index = null, timer;
  function plain(s) { return s.normalize('NFKC').toLowerCase(); }
  function kind(n) {
    return n.closest('.quiz') ? '練習題' : n.closest('.best') ? '最佳解答' : n.closest('.memo') ? '記憶技巧' : n.closest('.stem') ? '題目' : n.closest('.icard, .info') ? '圖卡' : '重點';
  }
  var PICK = 'p, li, tr, dl > div, div.stem, h3, h4';
  function scan(doc, url, course) {
    var out = [], seen = {};
    $$('main .question[id], main .reflection[id]', doc).forEach(function (s) {
      var h = $('h2', s), title = h ? clean(h.textContent) : '';
      $$('h2, ' + PICK, s).forEach(function (n) {
        if ($(PICK, n) || n.closest('.why, .result, .sheet-head, thead')) return;
        var x = clean($$('th, td, dt, dd', n).length ? $$('th, td, dt, dd', n).map(function (c) { return clean(c.textContent); }).join('　') : n.textContent);
        if (x.length < 2 || seen[x]) return; seen[x] = 1;
        out.push({ u: url, id: s.id, c: course, t: title, k: kind(n), x: x, r: clean(n.textContent), q: plain(x) });
      });
    });
    return out;
  }
  function load() {
    if (index) return index;
    index = Promise.all($$('a', siteNav).filter(function (a) { return !/index\.html$/.test(a.getAttribute('href')); }).map(function (a) {
      return fetch(a.href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { return scan(new DOMParser().parseFromString(h, 'text/html'), a.href, a.textContent); });
    })).then(function (r) { return [].concat.apply([], r); });
    index.catch(function () { index = null; });
    return index;
  }
  function paint(parent, text, words) { // 只截取關鍵字附近並標示，全程當純文字處理
    var low = plain(text), same = low.length === text.length, at = same ? Math.min.apply(null, words.map(function (w) { return low.indexOf(w); })) : 0;
    var a = Math.max(0, at - 24), s = text.slice(a, a + 110), l = plain(s), i = 0;
    if (a) parent.append('…');
    while (i < s.length) {
      var hit = same && words.filter(function (w) { return l.startsWith(w, i); }).sort(function (p, q) { return q.length - p.length; })[0];
      if (hit) { parent.appendChild(el('mark', '', s.substr(i, hit.length))); i += hit.length; } else { parent.append(s[i]); i++; }
    }
    if (a + 110 < text.length) parent.append('…');
  }
  function run() {
    var words = plain(box.value).split(/\s+/).filter(Boolean); list.textContent = '';
    if (!words.length) { info.textContent = '可以搜尋所有課程的重點、解答和練習題。多個關鍵字用空格分開。'; return; }
    info.textContent = '搜尋中…';
    load().then(function (idx) {
      if (plain(box.value).split(/\s+/).filter(Boolean).join() !== words.join()) return;
      var hits = idx.filter(function (e) { return words.every(function (w) { return e.q.indexOf(w) >= 0; }); });
      info.textContent = hits.length ? '找到 ' + hits.length + ' 筆' + (hits.length > 60 ? '，先顯示前 60 筆' : '') : '找不到「' + box.value.trim() + '」，換個關鍵字試試。';
      hits.slice(0, 60).forEach(function (e) {
        var a = el('a'); a.href = e.u.split('#')[0] + '#' + e.id;
        a.appendChild(el('small', '', e.c + '｜' + e.t + '｜' + e.k)); var s = el('span'); paint(s, e.x, words); a.appendChild(s);
        a.addEventListener('click', function (ev) {
          try { sessionStorage.setItem('jump', JSON.stringify([e.id, e.r])); } catch (x) {}
          if (new URL(a.href).pathname !== location.pathname) return;
          ev.preventDefault(); dlg.close(); if (location.hash !== '#' + e.id) history.pushState(null, '', '#' + e.id); route(true); jump();
        });
        list.appendChild(a);
      });
    }, function () { info.textContent = '無法載入搜尋資料。請確認網路連線，或改用線上網站。'; });
  }
  function jump() { // 從搜尋結果進來時，捲到那一段並短暫標示
    var j; try { j = JSON.parse(sessionStorage.getItem('jump')); sessionStorage.removeItem('jump'); } catch (e) {}
    if (!j || location.hash !== '#' + j[0]) return;
    var s = document.getElementById(j[0]), n = s && $$('h2, ' + PICK, s).filter(function (x) { return clean(x.textContent) === j[1]; })[0];
    if (!n) return;
    for (var d = n.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    requestAnimationFrame(function () { n.scrollIntoView({ block: 'center', behavior: 'instant' }); n.classList.add('flash'); setTimeout(function () { n.classList.remove('flash'); }, 2500); });
  }
  function openSearch() { if (!dlg.open) dlg.showModal(); box.select(); run(); load().catch(function () {}); }
  openBtn.addEventListener('click', openSearch);
  $$('[data-open-search]').forEach(function (b) { b.addEventListener('click', openSearch); });
  $('.btn', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  document.addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } });
  jump();

  /* ---------- 英文發音 ---------- */
  $$('[data-say]').forEach(function (b) {
    if (!window.speechSynthesis) { if (!b.matches('.wd')) b.hidden = true; return; }
    b.addEventListener('click', function () {
      var u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = 'en-US'; u.rate = .9;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    });
  });

  /* ---------- 單獨的音標：播放音檔 ---------- */
  var snd;
  $$('[data-snd]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (window.speechSynthesis) speechSynthesis.cancel();
      if (snd) snd.pause();
      snd = new Audio('../assets/sound/' + b.dataset.snd + '.wav');
      snd.play().then(function () { b.textContent = '發音'; }, function (e) { if (e.name !== 'AbortError') b.textContent = '再按一次'; });
    });
  });

  /* ---------- 複製設定值 ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.dataset.copy).then(function () { b.textContent = '已複製'; }, function () { b.textContent = '請長按複製'; });
      setTimeout(function () { b.textContent = '複製'; }, 2000);
    });
  });

  /* ---------- 加密檔案：輸入密碼後在瀏覽器內解密 ---------- */
  var fileKey = null, TYPES = { pdf: 'application/pdf', mp3: 'audio/mpeg', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  function getEnc(b) {
    return fetch('../files/' + b.dataset.file + '.enc').then(function (r) { if (!r.ok) throw new Error('net'); return r.arrayBuffer(); });
  }
  function makeKey(pw, salt) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: 1000000 }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    });
  }
  function unlock(b, pw) {
    return getEnc(b).then(function (buf) {
      return (pw === undefined ? Promise.resolve(fileKey) : makeKey(pw, buf.slice(0, 16))).then(function (k) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(16, 28) }, k, buf.slice(28)).then(function (d) {
          fileKey = k; return URL.createObjectURL(new Blob([d], { type: TYPES[b.dataset.file.split('.').pop()] }));
        });
      });
    });
  }
  function useFile(b, url) {
    if (b.dataset.act === 'play') {
      var au = el('audio'); au.controls = true; au.src = url; au.setAttribute('aria-label', b.dataset.name);
      b.closest('li').insertBefore(au, b.closest('.file-act')); b.remove(); au.play().catch(function () {}); return;
    }
    if (b.dataset.act === 'open') { if (!window.open(url, '_blank')) location.href = url; return; }
    var a = el('a'); a.href = url; a.download = b.dataset.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  if ($('[data-file]')) (function () {
    var dlg = el('dialog', 'pw'), f = el('form'), h = el('h2', '', '請輸入密碼'), what = el('p'), la = el('label', '', '密碼'), inp = el('input'), msg = el('p', 'pw-msg'), act = el('div', 'file-act'), no = el('button', 'btn', '取消'), ok = el('button', 'btn primary', '確定'), cur;
    inp.type = 'password'; inp.inputMode = 'numeric'; inp.autocomplete = 'off'; inp.required = true; msg.setAttribute('role', 'alert'); no.type = 'button'; h.id = 'pw-h'; dlg.setAttribute('aria-labelledby', 'pw-h');
    la.appendChild(inp); act.appendChild(no); act.appendChild(ok); [h, what, la, msg, act].forEach(function (x) { f.appendChild(x); }); dlg.appendChild(f); document.body.appendChild(dlg);
    function ask(b, text) { cur = b; what.textContent = b.dataset.name; inp.value = ''; msg.textContent = text || ''; if (!dlg.open) dlg.showModal(); inp.focus(); }
    no.addEventListener('click', function () { dlg.close(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = cur; ok.disabled = true; msg.textContent = '解密中…';
      unlock(b, inp.value).then(function (u) { if (dlg.open) { dlg.close(); useFile(b, u); } }, function (x) {
        msg.textContent = x.name === 'OperationError' ? '密碼不正確，請再試一次。' : '檔案讀取失敗，請檢查網路後再試。'; inp.select();
      }).then(function () { ok.disabled = false; inp.focus(); });
    });
    $$('[data-file]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!fileKey) return ask(b);
        unlock(b).then(function (u) { useFile(b, u); }, function () { ask(b, '檔案讀取失敗，請再試一次。'); });
      });
    });
  })();

  /* ---------- 待辦事項頁與首頁提醒 ---------- */
  var TK = 'todo-checks';
  function day(d) { return Date.parse(new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' })) / 864e5; }
  function left(due) { // 以臺灣日期計算剩餘天數
    if (!due) return ['', 'none'];
    if (new Date(due) < Date.now()) return ['已過期', 'past'];
    var n = Math.round(day(due) - day(Date.now()));
    return [n === 0 ? '今天' : n === 1 ? '明天' : '剩 ' + n + ' 天', n <= 1 ? 'now' : n <= 7 ? 'near' : 'far'];
  }
  function badge(node, due) { var x = left(due); node.textContent = x[0]; node.className = 'todo-left ' + x[1]; }
  var todos = $$('.todo');
  if (todos.length) (function () {
    var saved = store(TK) || {}, sum = $('.todo-sum'), ul = $('#todo-mine'), form = $('#todo-form'), mine = store('todo-mine') || [];
    function draw() {
      var open = 0;
      todos.forEach(function (t) {
        var os = $('.todo-open span', t);
        if (os && t.dataset.open) { var w = new Date(t.dataset.open) > Date.now(), end = new Date(t.dataset.due) < Date.now(); os.textContent = w ? '尚未開放' : end ? '' : '已開放'; os.className = w ? 'wait' : ''; }
        var b = $$('.checks input', t), n = b.filter(function (x) { return x.checked; }).length, all = n === b.length;
        t.classList.toggle('finished', all); if (!all) open++;
        var tag = $('.todo-left', t); if (all) { tag.textContent = '已完成'; tag.className = 'todo-left done'; } else badge(tag, t.dataset.due);
      });
      cal();
      sum.textContent = open ? '還有 ' + open + ' 件要完成，依期限由近到遠排列。' : '全部完成了！';
    }
    $$('.todo .checks input').forEach(function (b) {
      b.checked = !!saved[b.dataset.k];
      b.addEventListener('change', function () { saved[b.dataset.k] = b.checked; store(TK, saved); draw(); });
    });
    function list() {
      cal();
      ul.textContent = '';
      mine.slice().sort(function (a, b) { return (a.d || '9') < (b.d || '9') ? -1 : 1; }).forEach(function (m) {
        var li = el('li'), la = el('label'), c = el('input'), s = el('span', '', m.t), g = el('span'), x = el('button', 'todo-del', '刪除');
        c.type = 'checkbox'; c.checked = !!m.ok; x.type = 'button'; x.setAttribute('aria-label', '刪除 ' + m.t);
        la.appendChild(c); la.appendChild(s); li.appendChild(la);
        if (m.d) { s.textContent += '（' + m.d.slice(5).replace('-', '/') + '）'; if (!m.ok) { badge(g, m.d + 'T23:59:59+08:00'); li.appendChild(g); } }
        li.appendChild(x); ul.appendChild(li);
        c.addEventListener('change', function () { m.ok = c.checked; store('todo-mine', mine); list(); });
        x.addEventListener('click', function () { mine.splice(mine.indexOf(m), 1); store('todo-mine', mine); list(); });
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var t = form.t.value.trim(); if (!t) return;
      mine.push({ t: t, d: form.d.value }); store('todo-mine', mine); form.reset(); list(); form.t.focus();
    });
    var cur = new Date(day(Date.now()) * 864e5), y = cur.getUTCFullYear(), m0 = cur.getUTCMonth(); // 行事曆
    function key(d) { return d.toISOString().slice(0, 10); }
    function cal() {
      var grid = $('.cal-grid'), ol = $('.cal-list'), now = key(new Date(day(Date.now()) * 864e5)), ev = [];
      if (!grid) return;
      todos.forEach(function (t) { // 開始日與截止日不同天才另外標示
        var o = t.dataset.open;
        if (o && day(o) !== day(t.dataset.due)) ev.push({ d: key(new Date(day(o) * 864e5)), t: '開始繳交：' + clean($('h2', t).textContent), h: '#' + t.id, ok: t.classList.contains('finished'), c: ' open' });
        if (t.dataset.due) ev.push({ d: key(new Date(day(t.dataset.due) * 864e5)), t: (/考/.test($('.q-no', t).textContent) ? '' : '截止：') + clean($('h2', t).textContent), h: '#' + t.id, ok: t.classList.contains('finished'), c: /考/.test($('.q-no', t).textContent) ? ' exam' : '' });
      });
      mine.forEach(function (x) { if (x.d) ev.push({ d: x.d, t: x.t, h: '#mine', ok: x.ok, c: '' }); });
      function link(e, cls) { var a = el('a', cls + (e.ok ? ' ok' : ''), e.t); a.href = e.h; if (e.ok) a.setAttribute('aria-label', e.t + '（已完成）'); return a; }
      var first = new Date(Date.UTC(y, m0, 1)), days = new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(), n = Math.ceil((first.getUTCDay() + days) / 7) * 7;
      $('#cal-h').textContent = y + ' 年 ' + (m0 + 1) + ' 月'; grid.textContent = ''; ol.textContent = '';
      for (var i = 0; i < n; i++) {
        var d = new Date(Date.UTC(y, m0, 1 - first.getUTCDay() + i)), k = key(d), c = el('div', 'cal-day' + (d.getUTCMonth() !== m0 ? ' out' : '') + (k === now ? ' today' : '')), b = el('button', 'cal-num', String(d.getUTCDate()));
        b.type = 'button'; b.dataset.day = k; b.setAttribute('aria-label', (d.getUTCMonth() + 1) + ' 月 ' + d.getUTCDate() + ' 日' + (k === now ? '（今天）' : '') + '，新增事項'); c.appendChild(b);
        if (k.slice(5) === '01-01') c.appendChild(el('small', '', '元旦'));
        ev.filter(function (e) { return e.d === k; }).forEach(function (e) {
          c.appendChild(link(e, 'cal-ev' + e.c));
          var li = el('li'); li.appendChild(el('b', '', (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + '日一二三四五六'[d.getUTCDay()] + '）')); li.appendChild(link(e, '')); ol.appendChild(li);
        });
        grid.appendChild(c);
      }
      if (!ol.children.length) ol.appendChild(el('li', '', '這個月沒有事項。'));
    }
    $$('[data-cal]').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = +b.dataset.cal, d = s ? new Date(Date.UTC(y, m0 + s, 1)) : new Date(day(Date.now()) * 864e5);
        y = d.getUTCFullYear(); m0 = d.getUTCMonth(); cal();
      });
    });
    if ($('.cal-grid')) $('.cal-grid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-day]'); if (!b) return;
      form.d.value = b.dataset.day; form.scrollIntoView({ block: 'center' }); form.t.focus({ preventScroll: true });
    });
    draw(); list();
  })();
  var soon = $('#soon');
  if (soon) fetch('courses/todo.html').then(function (r) { return r.text(); }).then(function (h) {
    var saved = store(TK) || {}, box = $('.soon-list', soon);
    $$('.todo[data-due]', new DOMParser().parseFromString(h, 'text/html')).filter(function (t) {
      return t.dataset.due && new Date(t.dataset.due) > Date.now() && !$$('.checks input', t).every(function (b) { return saved[b.dataset.k]; });
    }).slice(0, 4).forEach(function (t) {
      var a = el('a'), g = el('span'); a.href = 'courses/todo.html#' + t.id; badge(g, t.dataset.due);
      a.appendChild(g); a.appendChild(el('b', '', clean($('h2', t).textContent))); a.appendChild(el('small', '', $('.todo-when b', t).textContent)); box.appendChild(a);
    });
    soon.hidden = !box.children.length;
  }).catch(function () {});

  /* ---------- 回到頂端 ---------- */
  var topBtn = $('.to-top');
  function onScroll() { if (topBtn) topBtn.classList.toggle('show', window.scrollY > 600); pagers.forEach(function (P) { P.spy(); }); }
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
