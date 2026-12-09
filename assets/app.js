/*!
 * app.js — Policyline 화면. 셈은 policyline.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, AXES, ITEMS, VERSION, RULE_DATE } from "./policyline.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");

let state = null;
let filter = "all";

const d1 = (v) => Number(v).toFixed(1);

const T = {
  ko: {
    ready: (s) => `줄 ${NF.format(s.stats.lines)} · 글자 ${NF.format(s.stats.chars)} · 항목 ${NF.format(s.stats.items)} · 규칙 ${s.ruleDate}`,
    empty: "처리방침을 기다리는 중입니다.",
    noDoc: "판정할 처리방침이 없습니다.",
    emptyTable: "붙여넣은 글이 너무 짧습니다. 처리방침 전문을 넣어 주세요.",
    scoreNote: (v) => `규칙 ${v}`,
    axesNote: (p) => `축 점수 합 ${d1(p)}`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 실제 게시 화면과 내부 절차를 확인하는 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    status: { ok: "갖춤", thin: "부실", missing: "누락", na: "해당 없음" },
    code: {
      item_missing: { title: (d) => `${name(d.id)} 항목이 없습니다`, text: (d) => `${d.basisKo}이 요구하는 기재사항인데, 글에서 찾지 못했습니다(앵커 ${d.line ? `줄 ${d.line}` : "없음"}).` },
      item_thin: { title: (d) => `${name(d.id)} 항목이 부실합니다`, text: (d) => `세부 요건 ${NF.format(d.need)}개 가운데 ${NF.format(d.matched)}개만 확인됩니다(줄 ${d.line || "—"}). 빠진 요건을 채워야 감독 점검에서 설명됩니다.` },
      item_not_applicable: { title: (d) => `${name(d.id)}은 해당 없음으로 적혀 있습니다`, text: (d) => `“하지 않습니다”로 밝힌 항목입니다(줄 ${d.line || "—"}). 실제로 그런 처리 경로가 없는지 한 번 확인하세요.` },
    },
    penaltyNote: (d) => `감점 −${d1(d.penalty)}점 · 누락된 필수 항목 ${NF.format(d.highItems)}개`,
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 실제 게시 화면과 내부 절차를 확인하는 몫입니다.",
    fixNote: (n) => `${NF.format(n)}건 확인`,
    next: {
      a: "처리 목적·항목·보유 기간·파기 방법을 표로 한 번에 적으세요. 항목은 실제로 수집하는 값(성명·이메일·휴대전화번호 등)을 예시로 들면 충분합니다.",
      b: "제3자 제공과 위탁은 받는 자·목적·항목·보유 기간 네 칸을 표로 채우세요. 국외 이전이 있으면 국가·시기·방법·근거를 함께 적습니다.",
      c: "정보주체의 열람·정정·삭제·처리정지 요구 방법(서면·전화·이메일)과 보호책임자의 성명·직책·연락처, 안전성 확보 조치(암호화·접근 통제·접속 기록)를 적으세요.",
      d: "시행일·버전·변경 공지를 머리에 두고, 쿠키의 사용 목적과 거부 방법, 문의 전화와 이메일을 마지막에 함께 적으세요.",
    },
    mapNote: (n) => `${NF.format(n)}개 항목`,
    chainNote: (n) => `${NF.format(n)}개`,
    chainHint: (n) => (n ? `${NF.format(n)}개 항목을 근거 조문과 함께 보여 줍니다. ‘해당 없음’은 글이 그 처리 자체를 하지 않는다고 밝힌 경우입니다.` : "—"),
    band: {
      ready: "그대로 공개할 수 있는 방침 — 남은 것은 게시 화면 확인",
      partial: "손볼 자리가 있는 방침 — 누락 항목부터",
      poor: "필수 기재가 빠진 방침 — 누락 항목부터 채우세요",
    },
    headers: { item: "항목", basis: "근거", status: "상태", met: "충족", line: "줄" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      const miss = r.items.filter((x) => x.status === "missing");
      return [
        `붙여넣은 처리방침 ${NF.format(r.stats.lines)}줄(공백 제외 ${NF.format(r.stats.chars)}자)을 법정 기재 항목 ${NF.format(r.stats.items)}개, 규칙 ${r.ruleDate}에 견주었습니다.`,
        `갖춤 ${NF.format(r.stats.ok)} · 부실 ${NF.format(r.stats.thin)} · 누락 ${NF.format(r.stats.missing)} · 해당 없음 ${NF.format(r.stats.na)}이고, 누락된 필수 항목은 ${miss.length ? miss.map((x) => (EN ? x.en : x.ko)).join(", ") : "없습니다"}.`,
        `지적은 모두 ${NF.format(r.findings.length)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})입니다. 축 점수 합 ${d1(r.stats.rawScore)}점에서 누락된 필수 항목 ${NF.format(r.stats.highItems)}개의 비율만큼 ${d1(r.stats.penalty)}점을 빼 최종 ${r.score.toFixed(1)} ${r.grade}입니다.`,
        lost.length ? `가장 많이 잃은 축은 ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).ko} ${d1(x.lost)}점`).join(" · ")}입니다.` : "잃은 축이 없습니다.",
        `이 도구는 붙여넣은 글만 읽습니다. 실제 게시 화면, 내부 처리 절차, 위탁 계약의 내용, 정보주체의 동의를 받은 기록은 확인하지 못합니다. 기준은 「개인정보 보호법」 제30조 제1항 각 호와 같은 법 시행령 제31조 제1항 각 호·제2항·제3항입니다.`,
      ].filter(Boolean);
    },
    savedMd: "Markdown을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    fileBig: "파일이 2MB를 넘습니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}줄을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
  },
  en: {
    ready: (s) => `${NF.format(s.stats.lines)} lines · ${NF.format(s.stats.chars)} characters · ${NF.format(s.stats.items)} items · rules ${s.ruleDate}`,
    empty: "Waiting for a privacy policy.",
    noDoc: "No policy to judge.",
    badHeader: "",
    emptyTable: "The pasted text is too short. Paste the whole privacy policy.",
    scoreNote: (v) => `rules ${v}`,
    axesNote: (p) => `axis total ${d1(p)}`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "Nothing was flagged. What remains is checking the published page and internal procedure.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    status: { ok: "Present", thin: "Incomplete", missing: "Missing", na: "Not applicable" },
    code: {
      item_missing: { title: (d) => `${name(d.id)} is missing`, text: (d) => `${d.basisEn} requires this item, and it was not found (anchor ${d.line ? `line ${d.line}` : "none"}).` },
      item_thin: { title: (d) => `${name(d.id)} is incomplete`, text: (d) => `Of ${NF.format(d.need)} details required, ${NF.format(d.matched)} were found (line ${d.line || "—"}). Fill the rest so an inspection can be answered.` },
      item_not_applicable: { title: (d) => `${name(d.id)} is stated as not applicable`, text: (d) => `The text says this processing is not done (line ${d.line || "—"}). Check once that no such path really exists.` },
    },
    penaltyNote: (d) => `−${d1(d.penalty)} pts · ${NF.format(d.highItems)} required items missing`,
    fixLost: (v) => `−${d1(v)} pts`,
    fixEmpty: "No points lost. What remains is checking the published page and internal procedure.",
    fixNote: (n) => `${NF.format(n)} to check`,
    next: {
      a: "Put purpose, items, retention and destruction in one table. Naming the values you actually collect (name, email, phone) is enough.",
      b: "For third parties and outsourcing, fill the four columns: recipient, purpose, items, retention. For any transfer abroad add country, timing, method and basis.",
      c: "Write how access, correction, deletion and restriction are requested (in writing, phone, email), the officer's name, position and contact, and the safeguards (encryption, access control, logs).",
      d: "Put the effective date, version and change notice at the head, and the cookie purpose and refusal plus the enquiry phone and email at the end.",
    },
    mapNote: (n) => `${NF.format(n)} items`,
    chainNote: (n) => `${NF.format(n)}`,
    chainHint: (n) => (n ? `${NF.format(n)} items shown with their legal basis. “Not applicable” means the text states that processing is not done.` : "—"),
    band: {
      ready: "A policy fit to publish — what remains is checking the published page",
      partial: "A policy with places to fix — start with the missing items",
      poor: "A policy missing required items — fill the missing items first",
    },
    headers: { item: "Item", basis: "Basis", status: "Status", met: "Met", line: "Line" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      const miss = r.items.filter((x) => x.status === "missing");
      return [
        `${NF.format(r.stats.lines)} lines (${NF.format(r.stats.chars)} characters without spaces) were judged against ${NF.format(r.stats.items)} statutory items, rules ${r.ruleDate}.`,
        `${NF.format(r.stats.ok)} present, ${NF.format(r.stats.thin)} incomplete, ${NF.format(r.stats.missing)} missing, ${NF.format(r.stats.na)} not applicable; the missing required items are ${miss.length ? miss.map((x) => x.en).join(", ") : "none"}.`,
        `${NF.format(r.findings.length)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low). From an axis total of ${d1(r.stats.rawScore)}, ${d1(r.stats.penalty)} points were deducted for the share of missing required items, leaving ${r.score.toFixed(1)} ${r.grade}.`,
        lost.length ? `The axes that lost the most are ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).en} ${d1(x.lost)} pts`).join(" · ")}.` : "No axis lost points.",
        "This tool reads the pasted text only. It cannot verify the published page, internal procedures, outsourcing contracts, or records of consent. The rules follow Article 30(1) of the Personal Information Protection Act and Article 31(1), (2) and (3) of its Enforcement Decree.",
      ].filter(Boolean);
    },
    savedMd: "Markdown saved.",
    savedCsv: "CSV saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} lines.`,
    fileError: "Could not read the file.",
  },
};

const t = T[EN ? "en" : "ko"];
const name = (id) => {
  const it = ITEMS.find((x) => x.id === id);
  return it ? (EN ? it.en : it.ko) : id;
};
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-items", "#k-ok", "#k-thin", "#k-missing"]) $(id).textContent = "0";
  for (const id of ["#axis-bars", "#findings", "#fix-cards", "#fix-list", "#report-body", "#cov"]) $(id).innerHTML = "";
  $("#chain-table tbody").innerHTML = "";
  $("#map-note").textContent = "—";
  $("#chain-note").textContent = "—";
  $("#chain-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value);
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  $("#axes-note").textContent = t.axesNote(r.stats.rawScore);
  $("#penalty-note").textContent = t.penaltyNote(r.stats);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderItems(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const nameEl = document.createElement("span");
    nameEl.className = "axis__name";
    nameEl.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(nameEl, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  return { title: c.title(f.data || {}), text: c.text(f.data || {}) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "findings__empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderItems(r) {
  const box = $("#cov");
  box.innerHTML = "";
  $("#map-note").textContent = t.mapNote(r.items.length);
  for (const it of r.items) {
    const cell = document.createElement("div");
    cell.className = "cov__cell";
    cell.dataset.st = it.status;
    const dot = document.createElement("i");
    dot.className = "cov__dot";
    const label = document.createElement("span");
    label.className = "cov__name";
    label.textContent = EN ? it.en : it.ko;
    const state2 = document.createElement("b");
    state2.className = "cov__st";
    state2.textContent = t.status[it.status];
    cell.title = `${it.ko} · ${it.basisKo}`;
    cell.append(dot, label, state2);
    box.appendChild(cell);
  }

  $("#k-items").textContent = NF.format(r.stats.items);
  $("#k-ok").textContent = NF.format(r.stats.ok);
  $("#k-thin").textContent = NF.format(r.stats.thin);
  $("#k-missing").textContent = NF.format(r.stats.missing);

  const tb = $("#chain-table tbody");
  tb.innerHTML = "";
  $("#chain-note").textContent = t.chainNote(r.items.length);
  $("#chain-hint").textContent = t.chainHint(r.items.length);
  for (const it of r.items) {
    const cells = [
      [EN ? it.en : it.ko, "name"],
      [EN ? it.basisEn : it.basisKo, "num"],
      [t.status[it.status], it.status === "missing" ? "bad" : it.status === "thin" ? "warn" : it.status === "ok" ? "ok" : ""],
      [`${NF.format(it.matched)} / ${NF.format(it.need)}`, "num"],
      [it.line ? String(it.line) : "—", "num"],
    ];
    const tr = document.createElement("tr");
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      td.textContent = text;
      if (cls === "num") td.className = "num";
      else if (cls === "name") td.className = "name";
      else if (cls === "bad") td.dataset.k = "bad";
      else if (cls === "warn") td.dataset.k = "warn";
      else if (cls === "ok") td.dataset.k = "ok";
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    next.textContent = t.next[s.key];
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function download(name2, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name2;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = EN ? "Copied." : "복사했습니다.";
  } catch (e) {
    statusEl.textContent = EN ? "Could not copy. Select the text and copy it yourself." : "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.";
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-md").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const md = `# ${EN ? "Privacy policy verdict — Policyline" : "개인정보 처리방침 판정 — Policyline"}\n\n` + t.report(state).map((l) => `- ${l}`).join("\n") + "\n";
    download("policyline-report.md", md, "text/markdown;charset=utf-8");
    $("#report-status").textContent = t.savedMd;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("policyline-items.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
