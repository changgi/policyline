/*!
 * i18n.template.js v2.1 — KO/EN bilingual overlay, zero network requests.
 *
 *   <script src="./i18n.js" data-base="ko" data-slot=".topbar__inner" data-theme="light" defer></script>
 *
 * Language resolution, highest priority first:
 *   1. URL            ?lang=ko | ?lang=en      (explicit; remembered for this browser)
 *   2. localStorage   i18n-lang                (the visitor pressed KO | EN)
 *   3. automatic      timezone Asia/Seoul or navigator.language "ko*" → ko, else en
 * Search/preview bots are left on the base language so the Korean original stays indexed.
 *
 * The KO/EN control sits in the header (data-slot); on ≤640px, or inside a header that
 * has backdrop-filter/transform, it moves to <body> as a fixed 44×44 pill (a fixed child
 * of a filtered element would be positioned by that element, not the viewport).
 * <html lang> and data-lang are set synchronously so hub-nav.js (which watches them)
 * follows without extra wiring.
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Inline markup (<em>, <b>, <a>) is allowed in values.
 */
(function () {
  'use strict';

  var DICT = {
"01 — 방침": "01 — Policy",
"02 — 판정": "02 — Verdict",
"03 — 항목": "03 — Items",
"04 — 할 일": "04 — To do",
"05 — 보고서": "05 — Report",
"06 — 기준": "06 — Rules",
"25줄 · 항목 16 · 지적 7건": "25 lines · 16 items · 7 findings",
"CSV 저장": "Save CSV",
"GitHub 저장소": "GitHub repository",
"MIT 라이선스": "MIT licence",
"Markdown 저장": "Save Markdown",
"Policyline 홈": "Policyline home",
"© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data processed (no server)",
"· 외부 CDN 0 · 정적 페이지": "· 0 external CDNs · static page",
"“개인정보를 파기합니다”라는 한 줄은 파기 항목이 있는 것이지만, 절차와 방법을 말하지 않으면 부실입니다. 이 도구는 항목마다 요건을 나누어(예: 파기 = 절차 + 방법, 제3자 제공 = 받는 자 + 목적 + 항목 + 보유 기간) 몇 개를 채웠는지 셉니다. 요건의 절반만 있으면 절반으로 봅니다.": "The single line “personal data is destroyed” means the item exists, but without a procedure and a method it is incomplete. The tool splits each item into details (destruction = procedure + method; provision to third parties = recipient + purpose + items + retention) and counts how many are met. Half the details counts as half.",
"「개인정보 보호법」 제30조 제1항은 처리 목적, 처리 및 보유 기간, 제3자 제공, 파기 절차·방법, 민감정보의 공개 가능성, 위탁, 가명정보, 정보주체의 권리와 행사 방법, 보호책임자 연락처, 자동 수집 장치, 그 밖에 대통령령으로 정한 사항을 처리방침에 담도록 정합니다. 시행령 제31조 제1항은 그 대통령령 사항으로 처리하는 개인정보의 항목, 국외 이전, 안전성 확보 조치, 국외 직접 수집 시 국가명을 듭니다. 이 도구의 16개 항목이 그 열거를 그대로 옮긴 것입니다.": "Article 30(1) of the Personal Information Protection Act requires a privacy policy to cover the purposes of processing, the retention period, provision to third parties, the destruction procedure and method, the publicity of sensitive data, outsourcing, pseudonymised data, the data subject's rights and how to exercise them, the privacy officer's contact, automatic collection devices, and what the Enforcement Decree adds. Article 31(1) of the Decree adds the items of personal data processed, transfer abroad, security safeguards, and the country name where data is collected directly from abroad. The 16 items in this tool are that list.",
"갖춤": "Present",
"개인정보 처리방침": "Privacy policy",
"개인정보 처리방침 판정": "Privacy policy check",
"개인정보 처리방침을 「개인정보 보호법」 제30조와 같은 법 시행령 제31조의 법정 기재 항목 16개로 판정하고, 누락·부실 항목을 줄 번호로 짚는 정적 페이지입니다. 방침을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a privacy policy against the 16 statutory items of Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree, and points out missing or thin items by line. It neither stores the policy nor sends it anywhere.",
"개인정보 처리방침을 그대로 붙여넣으면 「개인정보 보호법」 제30조와 같은 법 시행령 제31조가 요구하는 법정 기재 항목 16개를 찾아 — 처리 목적, 항목, 보유 기간, 파기 방법, 제3자 제공, 위탁, 국외 이전, 권리와 행사 방법, 보호책임자 연락처, 안전성 확보 조치, 쿠키, 시행일과 변경 안내 — 네 축으로 판정하고, 빠진 항목을 줄 번호로 짚습니다. 파기 방법이 없고, 수탁자가 없고, 보호책임자 연락처가 없는 방침은 그 조항이 있는 것처럼 보이지만 감독 점검에서는 없는 것과 같습니다. 처리방침은 저장되지도 전송되지도 않습니다.": "Paste a privacy policy as it is: the 16 statutory items required by Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree — purposes, items, retention, destruction method, provision to third parties, outsourcing, transfer abroad, rights and how to exercise them, the officer's contact, security safeguards, cookies, effective date and change notice — are judged on four axes, and what is missing is pointed out by line. A policy with no destruction method, no processor and no officer contact looks as if the clause is there, but in an inspection it is the same as absent. The policy is neither stored nor sent.",
"게시된 처리방침을 그대로 넣으세요. 항목 이름이 조금 달라도 알아보고, 표의 칸 이름(제공받는 자·목적·항목·보유 기간, 수탁자·위탁 업무)도 함께 읽습니다. 판정은 글에 적힌 것만 봅니다.": "Paste the published policy as it is. Slightly different item names are recognised, and the columns of provision and outsourcing tables (recipient, purpose, items, retention; processor, scope) are read too. The verdict sees only what the text says.",
"공개·운영": "Publication and operation",
"권리·책임·안전": "Rights, officer, security",
"근거": "Basis",
"기준": "Rules",
"낮음": "Low",
"내 방침 넣기": "Try my own policy",
"네 축": "Four axes",
"네 축 가운데 넷": "All four axes",
"높은 지적": "high findings",
"높음": "High",
"누락": "Missing",
"만든 사람": "Made by",
"목적·항목·보유": "Purpose, items, retention",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
"문장 복사": "Copy sentences",
"문장마다 그 숫자가 나온 조건(줄 수, 항목 수, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 방침을 대신 고치지 않고, 개인정보 영향 점검과 다음 개정에 올릴 근거만 남깁니다.": "Every sentence carries the conditions behind its number — how many lines, how many items, which rules and on what basis. This report does not fix the policy; it leaves only the grounds for a privacy impact check and the next revision.",
"바닥글 링크": "Footer links",
"바로 판정하기": "Judge the sample",
"발견한 것": "What was found",
"방침": "Policy",
"방침 파일 고르기": "Choose a policy file",
"버전": "version",
"법이 열거한 항목이 기준이다": "The items the law lists are the standard",
"법이 정한 것을 말하는가": "say what the law requires",
"법정 기재 항목": "statutory items",
"법정 항목": "statutory items",
"보고서": "Report",
"보통": "Medium",
"보호책임자 연락처": "Privacy officer contact",
"부실": "Incomplete",
"비우기": "Clear",
"사용 안내": "Guide",
"상태": "Status",
"숫자에 조건을 붙여": "Numbers with their conditions",
"심각도 필터": "Severity filter",
"안전성 확보 조치": "Security safeguards",
"열여섯 항목 가운데 무엇이 있고 무엇이 없나": "Of sixteen items, which are there and which are not",
"이 도구는 붙여넣은 글만 읽습니다. 실제 게시 화면과 링크, 내부 처리 절차, 위탁 계약의 내용, 정보주체의 동의를 받은 기록, 개인정보 영향평가의 결과는 확인하지 못합니다. 기관의 방침 작성지침이 이 기준과 다르면 그 지침을 먼저 따르세요.": "This tool reads the pasted text only. It cannot verify the published page and its links, internal procedures, the content of outsourcing contracts, records of consent, or the result of a privacy impact assessment. If your institution's policy guidance differs from these standards, follow the guidance first.",
"이 도구는 브라우저에서 방침을 읽습니다. JavaScript를 켜 주세요.": "This tool reads the policy in your browser. Please turn on JavaScript.",
"이 방침으로 설명이 되는가": "Can this policy explain the processing",
"이 방침은": "Does this policy",
"이번에 바꿀 세 가지": "Three things to change now",
"인쇄 · PDF": "Print · PDF",
"전송": "sent",
"전체": "All",
"점수를 가장 많이 잃은 축부터 정합니다. 새 문장을 쓰는 것보다 이미 있는 조항에 빠진 칸을 채우는 일이 먼저입니다 — 파기 방법 한 줄, 수탁자 이름 한 칸, 보호책임자 이메일 한 칸이 대개 가장 큰 구멍을 메웁니다. 고친 뒤 같은 글을 다시 넣어 점수와 항목 상태가 어떻게 움직이는지 남기세요.": "Start with the axis that lost the most. Filling the blank in an existing clause comes before writing anything new — one line of destruction method, one processor name, one officer email usually fills the largest holes. After fixing, put the same text back in and record how the score and item states moved.",
"제3자 제공·위탁·국외 이전·가명정보·민감정보·쿠키는 처리하는 경우에만 적는 항목입니다. 글이 그 처리를 다루지 않으면 분모에서 빼고, “제3자에게 제공하지 않습니다”처럼 밝히면 해당 없음으로 적습니다. 다만 그 밝힘이 실제 처리와 맞는지는 이 도구가 확인할 수 없습니다.": "Provision to third parties, outsourcing, transfer abroad, pseudonymised data, sensitive data and cookies are recorded only where the processing happens. Where the text does not deal with that processing it is left out of the denominator, and where it states “we do not provide data to third parties” it is marked not applicable. Whether that statement matches the actual processing, the tool cannot check.",
"제공·위탁·국외": "Provision, outsourcing, abroad",
"주요 섹션": "Main sections",
"줄": "Line",
"지적 7건": "7 findings",
"처리 위탁": "Outsourced processing",
"처리방침 기재 점수": "Policy completeness score",
"처리방침 넣기로 바로 가기": "Skip to the policy",
"처리방침을 그대로 붙여넣으세요": "Paste the policy as it is",
"축 점수는 항목마다 갖춘 정도(갖춤 1 · 부실 절반 · 누락 0)를 가중해 합한 값입니다. 해당되지 않는 항목(제3자 제공을 하지 않는다고 밝힌 경우 등)은 분모에서 뺍니다. 여기에 누락된 필수 항목의 비율만큼 감점을 적용합니다 — 필수 항목 하나가 없으면 나머지가 좋아도 그 방침은 법이 정한 것을 다 말하지 못한 것입니다.": "An axis score weights how complete each item is (present 1, incomplete half, missing 0) and sums it. Items that do not apply (where the text states that no data is provided to third parties, for example) are left out of the denominator. A deduction is then applied for the share of required items missing — with one required item absent, a policy cannot say everything the law requires, however good the rest is.",
"충족": "Met",
"칸 하나가 법정 기재 항목 하나입니다. 초록은 갖춤, 노랑은 부실(항목은 있으나 세부 요건이 모자람), 붉음은 누락, 회색은 해당 없음입니다. 아래 표는 항목마다 근거 조문과 충족한 요건 수, 글이 처음 나온 줄을 보여 줍니다 — 그 줄로 가서 무엇이 비었는지 바로 고칠 수 있습니다.": "Each cell is one statutory item. Green is present, yellow incomplete (the item exists but details are short), red missing, grey not applicable. The table below shows, for every item, the legal basis, how many details were met, and the line where the text first appears — go to that line and fix what is blank.",
"파기 절차·방법": "Destruction procedure and method",
"판정": "Verdict",
"판정 기준": "Verdict rules",
"판정 축": "judging axes",
"판정하기": "Judge",
"표본 · 한빛기록원 개인정보 처리방침": "Sample · Hanbit Records Centre privacy policy",
"표본 — 갖춘 방침": "Sample — a complete policy",
"표본 — 빠진 곳이 많은 방침": "Sample — a policy with gaps",
"표본 개인정보 처리방침의 판정 요약": "Verdict summary of the sample policy",
"표본 지적": "sample findings",
"할 일": "To do",
"항목": "Items",
"항목 충족 지도": "Item coverage map",
"항목별 근거와 줄": "Items, basis and line",
"항목이 있는 것과 갖춘 것은 다르다": "Having the item is not the same as meeting it",
"해당 없음": "Not applicable",
"해당 없음은 밝혀야 해당 없음이다": "Not applicable must be said to be not applicable",
"홈페이지에 게시한 처리방침 전문을 그대로 넣으면 됩니다. 번호가 붙은 항목(1. 2. …)이나 마크다운 제목(#)으로 나뉘어 있으면 항목마다 그 절 안에서 요건을 찾고, 나뉘어 있지 않으면 글 전체에서 찾습니다. 표로 붙인 제공·위탁 내역도 그대로 읽습니다. 붙여넣은 글은 브라우저 안에서만 읽습니다.": "Paste the full policy as published on the website. Where it is divided by numbered items (1. 2. …) or markdown headings (#), each item's details are looked for inside that section; where it is not divided, the whole text is used. Tables of provision and outsourcing paste as they are. The pasted text is read in the browser only.",
"확인 목록": "Checklist"
};
  var RULES = [];
  var TITLE_EN = "Policyline — does this policy say what the law requires";
  var META_EN = {"og:locale": "en_US", "og:title": "Does this policy say what the law requires", "og:description": "Paste a privacy policy and Policyline checks the 16 statutory items under Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree, judges them on four axes, and points out what is missing, by line. The policy is never sent.", "twitter:title": "Policyline — does this policy say what the law requires", "twitter:description": "No destruction method, no processor, no officer contact — by line. In the browser only.", "description": "Judge a privacy policy against the 16 statutory items of the Personal Information Protection Act and its Enforcement Decree on four axes, and see what is missing or thin, by line. The policy never leaves the browser."};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
