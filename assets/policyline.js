/*!
 * policyline.js — 개인정보 처리방침의 필수 기재·공개 판정 셈.
 * 화면(app.js)은 이 파일의 analyze·toCsv·AXES·ITEMS 만 쓴다. 서버·외부 요청 없음.
 *
 * 근거는 「개인정보 보호법」 제30조(개인정보 처리방침의 수립 및 공개) 제1항 각 호와
 * 같은 법 시행령 제31조(개인정보 처리방침의 내용 및 공개방법 등) 제1항 각 호·제2항·제3항이다.
 * 이 파일은 붙여넣은 글에 적힌 것만 본다.
 */

export const VERSION = "1.0.0";
export const RULE_DATE = "2026-12-09";

export const AXES = [
  { key: "a", ko: "목적·항목·보유", en: "Purpose, items, retention", max: 28 },
  { key: "b", ko: "제공·위탁·국외", en: "Provision, outsourcing, transfer", max: 26 },
  { key: "c", ko: "권리·책임·안전", en: "Rights, officer, security", max: 24 },
  { key: "d", ko: "공개·운영", en: "Publication and operation", max: 22 },
];

/*
 * need = 그 항목이 갖추어야 하는 세부 요건(정규식). 하나라도 비면 '부실'.
 * find = 이 항목을 다루는 문장이 있는지. conditional = 해당될 때만 적는 항목.
 * neg  = "제공하지 않습니다"처럼 해당 없음을 밝힌 문장.
 */
export const ITEMS = [
  {
    id: "purpose", axis: "a", weight: 8, conditional: false,
    ko: "처리 목적", en: "Purposes of processing", basisKo: "법 제30조①1", basisEn: "Art. 30(1)1",
    find: /(처리\s*목적|이용\s*목적|수집\s*목적|purposes?\s+of\s+(processing|collection)|why\s+we\s+collect)/i,
    need: [/(목적|purpose)/i],
  },
  {
    id: "items", axis: "a", weight: 7, conditional: false,
    ko: "처리하는 개인정보 항목", en: "Items of personal data", basisKo: "영 제31조①1", basisEn: "Decree 31(1)1",
    find: /(처리(하는)?\s*(개인정보의?\s*)?항목|수집\s*항목|items?\s+of\s+(personal\s+)?(data|information)|what\s+we\s+collect)/i,
    need: [/(성명|이름|이메일|전자우편|전화번호|휴대전화|주소|생년월일|IP|접속\s*기록|쿠키|사번|직위|name|email|e-mail|phone|address|IP\s+address|cookie)/i],
  },
  {
    id: "retention", axis: "a", weight: 6, conditional: false,
    ko: "처리 및 보유 기간", en: "Retention period", basisKo: "법 제30조①2", basisEn: "Art. 30(1)2",
    find: /(보유\s*(기간|및\s*이용\s*기간)|보존\s*기간|retention\s+period|how\s+long\s+we\s+keep)/i,
    need: [/(\d+\s*(년|개월|일|years?|months?|days?)|회원\s*탈퇴|목적\s*달성|즉시\s*파기|법령에\s*따라|until|no\s+longer)/i],
  },
  {
    id: "destruction", axis: "a", weight: 7, conditional: false,
    ko: "파기 절차와 방법", en: "Destruction procedure and method", basisKo: "법 제30조①3의2", basisEn: "Art. 30(1)3-2",
    find: /(파기|소멸|destruction|destroy|disposal)/i,
    need: [/(절차|procedure|process\s+(of|for|:))/i, /(방법|method|how)/i],
  },
  {
    id: "thirdparty", axis: "b", weight: 7, conditional: true,
    ko: "제3자 제공", en: "Provision to third parties", basisKo: "법 제30조①3", basisEn: "Art. 30(1)3",
    find: /(제3자.{0,8}(제공|제공받)|third\s+part(y|ies))/i,
    neg: /(제3자.{0,25}제공하지\s*않|제3자.{0,25}제공\s*없|(not|never)\s+(provide|provides|share|shares|disclose|discloses|provided|shared|disclosed)(\s+\S+){0,4}\s+(to|with)\s+(any\s+)?third\s+part)/i,
    need: [/(제공받는\s*자|제공\s*대상|제공받는\s*기관|recipient)/i, /(제공\s*목적|이용\s*목적|purpose)/i, /(제공\s*항목|제공하는\s*개인정보|items?\s+(provided|shared|disclosed))/i, /(보유\s*기간|보유·이용\s*기간|retention)/i],
  },
  {
    id: "consign", axis: "b", weight: 6, conditional: true,
    ko: "처리 위탁", en: "Outsourced processing", basisKo: "법 제30조①4", basisEn: "Art. 30(1)4",
    find: /(위탁|수탁|outsourc|process(ing)?\s+on\s+our\s+behalf)/i,
    neg: /(위탁하지\s*않|위탁\s*없|not\s+outsourc)/i,
    need: [/(수탁자|수탁\s*업체|위탁받는\s*자|processor|vendor)/i, /(위탁\s*업무|업무의\s*내용|수행\s*업무|scope|services?\s+provided)/i, /(재위탁|변경\s*시\s*공개|공개|sub-?process|notif)/i],
  },
  {
    id: "pseudonym", axis: "b", weight: 4, conditional: true,
    ko: "가명정보 처리", en: "Pseudonymised data", basisKo: "법 제30조①4의2", basisEn: "Art. 30(1)4-2",
    find: /(가명\s*정보|pseudonym)/i,
    need: [/(목적|purpose)/i, /(항목|items?)/i, /(기간|period)/i],
  },
  {
    id: "transfer", axis: "b", weight: 5, conditional: true,
    ko: "국외 이전", en: "Transfer abroad", basisKo: "영 제31조①2", basisEn: "Decree 31(1)2",
    find: /(국외|국외\s*이전|해외\s*이전|transfer\s+abroad|abroad|cross-?border|overseas)/i,
    neg: /(국외로?\s*이전하지\s*않|국외\s*이전\s*없)/i,
    need: [/(이전\s*(되는\s*)?항목|이전\s*항목|items?\s+transferred)/i, /(국가|이전되는\s*국가|country)/i, /(시기|방법|when|how)/i, /(근거|basis|legal)/i],
  },
  {
    id: "foreign", axis: "b", weight: 4, conditional: true,
    ko: "국외에서 직접 수집하는 경우의 국가명", en: "Country of direct collection from abroad", basisKo: "영 제31조①4", basisEn: "Decree 31(1)4",
    find: /(국외에서.{0,30}수집|국내\s*정보주체.{0,30}국외|collect.{0,40}outside)/i,
    need: [/(국가명|국가\s*명|country\s+name|name\s+of\s+the\s+country)/i],
  },
  {
    id: "rights", axis: "c", weight: 8, conditional: false,
    ko: "정보주체의 권리와 행사 방법", en: "Rights of data subjects and how to exercise them", basisKo: "법 제30조①5", basisEn: "Art. 30(1)5",
    find: /((정보주체|이용자).{0,40}(권리|right)|rights?\s+of\s+(the\s+)?data\s+subject|your\s+rights)/i,
    need: [/(열람|access)/i, /(정정|삭제|correction|deletion)/i, /(처리\s*정지|동의\s*철회|restriction|withdraw)/i, /((행사|요구|청구).{0,20}(방법|절차)|서면|전화|이메일|홈페이지|in\s+writing|by\s+writing|email|phone|through\s+(our|the)\s+website)/i],
  },
  {
    id: "dpo", axis: "c", weight: 7, conditional: false,
    ko: "개인정보 보호책임자 연락처", en: "Contact of the privacy officer", basisKo: "법 제30조①6", basisEn: "Art. 30(1)6",
    find: /(개인정보\s*보호책임자|보호책임자|고충처리\s*(부서|담당)|data\s+protection\s+officer|privacy\s+officer|\bDPO\b)/i,
    need: [/(성명|이름|직책|직위|name|title|position)/i, /(전화|연락처|이메일|전자우편|phone|email|contact)/i],
  },
  {
    id: "safeguard", axis: "c", weight: 5, conditional: false,
    ko: "안전성 확보 조치", en: "Security safeguards", basisKo: "영 제31조①3", basisEn: "Decree 31(1)3",
    find: /(안전성\s*확보|기술적.{0,20}관리적|security\s+measures|safeguards|암호화|encryption|접근\s*통제|access\s+control)/i,
    need: [/(암호화|접속\s*기록|백업|접근\s*(제한|통제|권한)|방화벽|보안\s*프로그램|encrypt|log|backup|access\s+(control|rights)|firewall)/i],
  },
  {
    id: "sensitive", axis: "c", weight: 4, conditional: true,
    ko: "민감정보의 공개 가능성과 비공개 선택", en: "Sensitive data: publicity and opt-out", basisKo: "법 제30조①3의3", basisEn: "Art. 30(1)3-3",
    find: /(민감\s*정보|사상|신념|건강|성생활|유전\s*정보|범죄\s*경력|sensitive\s+(data|information))/i,
    need: [/(공개|비공개|선택|public|opt)/i],
  },
  {
    id: "notice", axis: "d", weight: 9, conditional: false, whole: true,
    ko: "공개 위치·시행일·버전·변경 안내", en: "Publication, effective date, version, changes", basisKo: "법 제30조②·영 제31조②", basisEn: "Art. 30(2)·Decree 31(2)",
    find: /(시행일|시행\s*일자|공고일|버전|개정|effective\s+date|version|revis)/i,
    need: [/(시행\s*일|시행일자|공고일|effective\s+date)/i, /(버전|v\d+(\.\d+)?|version)/i, /((변경|개정).{0,30}(공지|안내|고지)|chang(e|es|ed).{0,40}(notic|announc))/i],
  },
  {
    id: "auto", axis: "d", weight: 6, conditional: true,
    ko: "자동 수집 장치(쿠키)의 설치·운영·거부", en: "Automatic collection (cookies) and refusal", basisKo: "법 제30조①7", basisEn: "Art. 30(1)7",
    find: /(쿠키|자동\s*수집|접속\s*정보\s*파일|로그\s*정보|cookie|automatically\s+collect)/i,
    need: [/(설치|운영|사용\s*목적|purpose|use[sd]?\b)/i, /(거부|차단|비활성|설정|refuse|disable|opt\s*out)/i],
  },
  {
    id: "contact", axis: "d", weight: 7, conditional: false,
    ko: "문의·고충처리 창구", en: "Enquiry and complaint channel", basisKo: "법 제30조①6", basisEn: "Art. 30(1)6",
    find: /(문의|고충|연락처|전화|이메일|contact|inquir|enquir|complaint)/i,
    need: [/(전화|연락처|phone|tel)/i, /(이메일|전자우편|팩스|우편|email|fax|mail)/i],
  },
];

const cut = (v, max) => Math.max(0, Math.min(max, Math.round(v * 10) / 10));
const d1 = (v) => Math.round(v * 10) / 10;

function lines(text) {
  return String(text || "").replace(/\r\n?/g, "\n").split("\n");
}

export function analyze(text) {
  const src = String(text || "");
  const rows = lines(src);
  if (!src.trim()) return { ok: false, error: "empty" };
  const body = rows.map((l) => l.trim()).join("\n");
  if (body.replace(/[#>*\-|`\s]/g, "").length < 30) return { ok: false, error: "short" };

  const lineOf = (re) => {
    for (let i = 0; i < rows.length; i++) if (re.test(rows[i])) return i + 1;
    return 0;
  };

  const findings = [];
  const add = (code, severity, records, data = {}) => findings.push({ code, severity, records, data });

  /* 번호가 붙은 항목(1. 2. … / # …)으로 글을 나눈다. 항목의 요건은 대개 그 항목 안에서 찾는다. */
  const headings = [];
  rows.forEach((l, i) => {
    if (/^\s*(\d{1,2}[.)]|#{1,6})\s+\S/.test(l)) headings.push(i);
  });
  const secs = [];
  if (headings.length) {
    if (headings[0] > 0) secs.push({ start: 0, end: headings[0] });
    headings.forEach((h, i) => secs.push({ start: h, end: i + 1 < headings.length ? headings[i + 1] : rows.length }));
  } else {
    secs.push({ start: 0, end: rows.length });
  }
  const sectionText = (s) => rows.slice(s.start, s.end).join("\n");

  /**
   * 이 항목을 다루는 절. 제목이 그 항목을 가리키면 그 절을 먼저 쓰고,
   * 아니면 본문에 처음 나오는 절을 쓴다. 제목 우선이 없으면 본문의 다른 절에
   * 스친 단어(예: 보유 기간 절의 "즉시 파기")가 항목을 가로챈다.
   */
  const sectionOf = (re) => {
    for (const s of secs) {
      if (s.start < rows.length && re.test(rows[s.start])) {
        return { txt: sectionText(s), line: s.start + 1 };
      }
    }
    for (const s of secs) {
      const txt = sectionText(s);
      if (re.test(txt)) {
        let line = s.start + 1;
        for (let i = s.start; i < s.end; i++) if (re.test(rows[i])) { line = i + 1; break; }
        return { txt, line };
      }
    }
    return null;
  };

  const items = [];
  for (const it of ITEMS) {
    const where = it.whole ? (it.find.test(body) ? { txt: body, line: lineOf(it.find) } : null) : sectionOf(it.find);
    const has = Boolean(where);
    const scope = where ? where.txt : "";
    const negated = it.conditional && it.neg ? it.neg.test(scope) : false;
    let status;
    let matched = 0;
    const missing = [];
    if (!has) {
      status = it.conditional ? "na" : "missing";
    } else if (negated) {
      status = "na";
    } else {
      it.need.forEach((re, i) => {
        if (re.test(scope)) matched += 1;
        else missing.push(i);
      });
      status = matched === it.need.length ? "ok" : "thin";
    }
    const line = where ? where.line : 0;
    items.push({
      id: it.id, axis: it.axis, weight: it.weight, conditional: it.conditional,
      ko: it.ko, en: it.en, basisKo: it.basisKo, basisEn: it.basisEn,
      status, matched, need: it.need.length, line,
      credit: status === "ok" ? 1 : status === "thin" ? Math.max(0.5, matched / it.need.length) : 0,
      missing: missing.length,
    });

    if (status === "missing") {
      add("item_missing", "high", [it.id], { id: it.id, line, basisKo: it.basisKo, basisEn: it.basisEn });
    } else if (status === "thin") {
      add("item_thin", it.weight >= 6 ? "med" : "low", [it.id], { id: it.id, line, matched, need: it.need.length, miss: missing.length });
    }
    if (it.conditional && has && negated) {
      add("item_not_applicable", "low", [it.id], { id: it.id, line });
    }
  }

  const axes = {};
  for (const ax of AXES) {
    const list = items.filter((x) => x.axis === ax.key && x.status !== "na");
    const w = list.reduce((a, x) => a + x.weight, 0);
    const got = list.reduce((a, x) => a + x.weight * x.credit, 0);
    axes[ax.key] = cut(w ? (ax.max * got) / w : ax.max, ax.max);
  }

  const rawScore = cut(Object.values(axes).reduce((a, b) => a + b, 0), 100);
  const highItems = new Set(findings.filter((f) => f.severity === "high").map((f) => f.data.id));
  const penalty = cut(45 * (highItems.size / ITEMS.length), 45);
  const score = cut(Math.max(0, rawScore - penalty), 100);
  const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
  const band = score >= 90 && findings.every((f) => f.severity !== "high") ? "ready" : score >= 75 ? "partial" : "poor";

  const stats = {
    items: ITEMS.length,
    ok: items.filter((x) => x.status === "ok").length,
    thin: items.filter((x) => x.status === "thin").length,
    missing: items.filter((x) => x.status === "missing").length,
    na: items.filter((x) => x.status === "na").length,
    lines: rows.filter((l) => l.trim()).length,
    chars: body.replace(/\s/g, "").length,
    highCount: findings.filter((f) => f.severity === "high").length,
    medCount: findings.filter((f) => f.severity === "med").length,
    lowCount: findings.filter((f) => f.severity === "low").length,
    highItems: highItems.size,
    rawScore,
    penalty,
    coverage: cut((100 * items.filter((x) => x.status === "ok" || x.status === "na").length) / ITEMS.length, 100),
  };

  return {
    ok: true, score, grade, band, axes, findings, items, ruleDate: RULE_DATE, version: VERSION, stats,
  };
}

export function toCsv(r, lang = "en") {
  const head = lang === "en"
    ? ["item", "basis", "status", "matched", "needed", "line"]
    : ["항목", "근거", "상태", "충족", "필요", "줄"];
  const stName = (s, l) => (l === "en"
    ? { ok: "present", thin: "incomplete", missing: "missing", na: "not applicable" }[s]
    : { ok: "갖춤", thin: "부실", missing: "누락", na: "해당 없음" }[s]);
  const rows = r.items.map((x) => [
    lang === "en" ? x.en : x.ko,
    lang === "en" ? x.basisEn : x.basisKo,
    stName(x.status, lang),
    x.matched,
    x.need,
    x.line || "",
  ]);
  const esc = (v) => {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [head, ...rows].map((r2) => r2.map(esc).join(",")).join("\n") + "\n";
}
