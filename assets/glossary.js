// 名詞浮動註解：在下表新增一行 [詞, 說明, 同義寫法…] 即可，頁面會自動標上虛線底線
(function () {
  var TERMS = [
    // 領導
    ['權變獎賞', '先講好條件，達成目標就給獎酬。例：整月零事故，全組發獎金。口訣：做到就有。'],
    ['例外管理', '平常不多干預，出現偏差才糾正。主動型像巡邏，先找問題；被動型像救火，出事才處理。'],
    ['4I', '轉型型領導的四項特色：理想化影響、激勵鼓舞、智力啟發、個別關懷。'],
    ['理想化影響', '主管以身作則，成為員工敬佩並想效法的榜樣。'],
    ['激勵鼓舞', '主管描繪吸引人的願景，讓員工覺得工作有意義、有希望。'],
    ['智力啟發', '鼓勵員工質疑舊做法、提出新點子，不因想法不同而責備。'],
    ['個別關懷', '了解每位員工的需求與長處，分別給予指導和發展機會。'],
    ['道德的人', '主管本身誠實、公正、值得信賴。重點在「自己做得正」。'],
    ['道德的管理者', '主管把道德標準講清楚，並用獎懲讓大家遵守。重點在「帶著大家做得正」。'],
    ['賦能', '給員工權限、資源和能力，讓他們能自己做決定、解決問題。'],
    ['SMART 目標', '好目標的五個條件：具體、可衡量、可達成、相關、有期限。'],
    ['KPI', '關鍵績效指標，用來衡量工作成果的數字。例：每月事故件數。'],
    // 職業壓力
    ['JD-C', '工作要求－控制模型：工作要求高、自己又不能作主時，壓力最大。'],
    ['JD-R', '工作要求－資源模型：要求會消耗人，資源會支持人，兩者失衡就容易倦怠。'],
    ['JDCS', 'JD-C 再加上「社會支持」。主管和同事的支持可以減輕壓力。'],
    ['高壓力', '要求高、控制低。事情多又不能作主，最傷身心。'],
    ['主動型', '要求高、控制也高。有挑戰但能作主，最能學習成長。'],
    ['被動型', '要求低、控制也低。事情少又不能作主，技能和動力會慢慢退化。'],
    ['低壓力', '要求低、控制高。事情不多又能自己安排，壓力最小。'],
    ['健康損耗歷程', '長期高要求 → 身心耗竭 → 健康變差、績效下降。'],
    ['動機歷程', '資源充足 → 更投入工作 → 績效和向心力提高。'],
    ['孤立高壓', '要求高、不能作主、又沒人支持，是風險最高的工作狀態。'],
    ['緩衝', '像避震器一樣，減輕工作要求對身心的衝擊。'],
    ['情緒耗竭', '心力被用光的感覺，是職業倦怠最核心的症狀。', '耗竭'],
    ['倦怠', '長期工作壓力造成的身心俱疲，對工作變得冷淡、提不起勁。', '職業倦怠'],
    ['離職意圖', '想要離開公司的念頭，還沒真的離職，但通常是離職的前兆。'],
    ['EAP', '員工協助方案：公司提供的心理諮商、法律或家庭等協助服務。'],
    // 組織文化
    ['器物', '文化中看得到、聽得到的部分，例如制服、標語、制度和設備。'],
    ['宣示的價值觀', '公司公開說自己重視什麼，例如「安全第一」，但不一定真的做到。'],
    ['深層假設', '大家視為理所當然、很少說出口的信念。真正決定行為的是它。', '基本深層假設'],
    ['內化', '把外在的規定或觀念，變成自己真心相信的想法。'],
    ['心理安全感', '相信自己提問、認錯或提出異議，不會被羞辱或處罰。'],
    ['無責回報', '主動通報錯誤或異常時，重點放在改善，不急著處罰通報的人。', '無責通報'],
    ['垃圾進、垃圾出', '輸入的資料是錯的，再好的系統也只會算出錯的結果。'],
    ['領域教練', '由熟悉該專業的資深員工擔任，把現場經驗教給同事和系統。'],
    // AI 與員工心理
    ['認知評估', '面對一件事時，先判斷對自己是好是壞，再判斷自己能不能應付。'],
    ['挑戰評估', '覺得「有難度，但我做得到，而且有收穫」。'],
    ['威脅評估', '覺得「這會傷害我，而我應付不來」。'],
    ['工作不安全感', '擔心失去工作，或擔心薪水、職位等重要條件變差。'],
    ['AI 焦慮', '對 AI 感到害怕和不安，例如怕學不會、怕被取代。'],
    ['科技壓力', '因使用科技而產生的壓力，例如訊息太多、系統太複雜。'],
    ['AI 自我效能', '相信自己學得會、也用得好 AI 的信心。'],
    ['專業認同威脅', '覺得自己多年的專業和地位，不再被重視。'],
    ['自主權', '自己決定工作方法、步調和順序的空間。', '工作自主權'],
    ['內在動機', '因為有興趣或覺得有意義而去做，不是為了獎金或怕被罰。'],
    ['組織承諾', '員工對公司的認同和歸屬感，願意留下來一起努力。'],
    ['演算法派工', '由系統自動分配工作、順序和時間，而不是由主管安排。'],
    ['黑箱', '只看得到結果，看不到 AI 是怎麼判斷的。'],
    // AI 管理
    ['自動化偏誤', '太相信系統，沒有查證就照著做，連系統出錯也沒發現。'],
    ['社會技術轉型', '改變的不只是技術，還包括人、制度和工作方式，兩邊要一起調整。'],
    ['技術系統', '設備、軟體、AI 和作業流程等「工具」的部分。'],
    ['社會系統', '員工、主管、制度、文化和人際關係等「人」的部分。'],
    ['同儕教練', '由先學會的同事來教其他同事，問問題比較沒有壓力。'],
    ['自我效能', '相信自己有能力完成某件事的信心，由心理學家 Bandura 提出。'],
    ['人在迴路', 'AI 提供建議，但關鍵步驟一定要由人確認，責任也由人承擔。'],
    ['覆核', '由另一個人再檢查一次，確認結果正確才採用。'],
    ['公正文化', '分清楚無心之過與故意違規：無心之過重在改善，故意違規仍要負責。'],
    ['組織公平', '員工覺得分配結果、決策過程和對待方式都公平。'],
    ['AI 治理', '訂出 AI 的使用規則、負責人和檢查方式，確保安全、公平、可追究。'],
    ['稽核', '定期檢查制度或系統有沒有照規定運作，並找出缺失。']
  ];

  // 企業概論分頁專用名詞（避免影響其他頁的一般用詞）
  var BIZ = [
    ['效能', '做對的事：看目標有沒有達成。'],
    ['效率', '把事做對：用最少的資源得到最多的成果。'],
    ['Drucker', '彼得・杜拉克，現代管理學之父，提出「效能是做對的事，效率是把事做對」。'],
    ['企業社會責任', '企業在賺錢之外，也對員工、顧客、環境與社會負責，英文縮寫 CSR。', 'CSR'],
    ['Carroll 企業社會責任金字塔', '由下到上分為經濟、法律、倫理、慈善四層責任。', 'Carroll 金字塔'],
    ['ESG', '環境（Environment）、社會（Social）、公司治理（Governance）三個面向的永續表現。'],
    ['永續報告書', '企業公開說明環境、社會與治理表現的年度報告。'],
    ['利害關係人', '會影響企業，或受企業影響的人與團體，例如員工、顧客、股東、社區、政府。'],
    ['POLC', '四大管理功能的縮寫：規劃、組織、領導、控制。'],
    ['費堯', '法國管理學者 Fayol，最早提出管理的五項功能。']
  ];
  if (/business/.test(location.pathname)) TERMS = TERMS.concat(BIZ);
  var tips = {}, names = [];
  TERMS.forEach(function (t) {
    [t[0]].concat(t.slice(2)).forEach(function (n) { tips[n] = { name: n, text: t[1], key: t[0] }; names.push(n); });
  });
  names.sort(function (a, b) { return b.length - a.length; }); // 長詞優先
  var re = new RegExp(names.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g');

  // 每個區塊中，同一個詞只標第一次，避免滿版底線
  document.querySelectorAll('.icard, .info-bar, .memo, .oneline, .best').forEach(function (box) {
    var seen = {}, nodes = [], n;
    var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while ((n = w.nextNode())) {
      if (!n.parentElement.closest('svg, summary, header, dt, b, a')) nodes.push(n);
    }
    nodes.forEach(function (node) {
      var s = node.nodeValue, last = 0, f = document.createDocumentFragment(), m;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        var t = tips[m[0]];
        if (seen[t.key]) continue;
        seen[t.key] = true;
        f.appendChild(document.createTextNode(s.slice(last, m.index)));
        var e = document.createElement('span');
        e.className = 'term'; e.tabIndex = 0; e.setAttribute('role', 'button');
        e.setAttribute('aria-describedby', 'term-tip'); e.textContent = m[0];
        f.appendChild(e);
        last = m.index + m[0].length;
      }
      if (last) { f.appendChild(document.createTextNode(s.slice(last))); node.parentNode.replaceChild(f, node); }
    });
  });

  var tip = document.createElement('div');
  tip.id = 'term-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  var head = document.createElement('b'), body = document.createElement('span');
  tip.appendChild(head); tip.appendChild(body); document.body.appendChild(tip);
  var cur = null, timer;

  function show(el) {
    clearTimeout(timer);
    var t = tips[el.textContent];
    if (cur) cur.classList.remove('on');
    cur = el; el.classList.add('on');
    head.textContent = t.name; body.textContent = t.text;
    tip.hidden = false;
    var r = el.getClientRects()[0], vw = document.documentElement.clientWidth;
    var x = Math.max(8, Math.min(r.left + r.width / 2 - tip.offsetWidth / 2, vw - tip.offsetWidth - 8));
    var top = r.top - tip.offsetHeight - 8;
    if (top < 130) top = r.bottom + 8; // 上方會被導覽列擋住時，改顯示在下方
    tip.style.left = x + 'px'; tip.style.top = top + 'px';
  }
  function hide() { clearTimeout(timer); if (cur) cur.classList.remove('on'); cur = null; tip.hidden = true; }
  function later() { clearTimeout(timer); timer = setTimeout(hide, 150); }
  function term(e) { return e.target.closest ? e.target.closest('.term') : null; }

  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var t = term(e);
    if (t) show(t); else if (tip.contains(e.target)) clearTimeout(timer); else if (cur && cur !== document.activeElement) later();
  });
  document.addEventListener('click', function (e) {
    var t = term(e);
    if (t) show(t); else if (!tip.contains(e.target)) hide();
  });
  document.addEventListener('focusin', function (e) { var t = term(e); if (t) show(t); else hide(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hide();
    else if ((e.key === 'Enter' || e.key === ' ') && term(e)) { e.preventDefault(); show(term(e)); }
  });
  window.addEventListener('scroll', function () { // 捲動時跟著詞移動，離開畫面才關閉
    if (!cur) return;
    var r = cur.getBoundingClientRect();
    if (r.bottom < 120 || r.top > window.innerHeight) hide(); else show(cur);
  }, { passive: true });
  window.addEventListener('resize', hide);
})();
