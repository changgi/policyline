import test from "node:test";
import assert from "node:assert/strict";
import { analyze, toCsv, AXES, ITEMS } from "../assets/policyline.js";
import { sample } from "../data/samples.js";

const run = (text) => analyze(text);

test("the policy with gaps fails and names what is missing", () => {
  const r = run(sample("bad", "ko"));
  assert.equal(r.ok, true);
  assert.equal(r.score, 61.2);
  assert.equal(r.grade, "D");
  assert.equal(r.band, "poor");
  const codes = new Set(r.findings.map((f) => f.code));
  for (const c of ["item_missing", "item_thin", "item_not_applicable"]) assert.ok(codes.has(c), c);
  assert.equal(r.stats.items, 16);
  assert.equal(r.stats.ok, 5);
  assert.equal(r.stats.thin, 5);
  assert.equal(r.stats.missing, 1);
  assert.equal(r.stats.na, 5);
  assert.equal(r.findings.length, 7);
});

test("a complete policy scores 100 with every item present", () => {
  const r = run(sample("clean", "ko"));
  assert.equal(r.score, 100);
  assert.equal(r.grade, "A");
  assert.equal(r.band, "ready");
  assert.equal(r.findings.length, 0);
  assert.equal(r.stats.ok, 16);
  assert.equal(r.stats.na, 0);
});

test("Korean and English editions of each sample agree", () => {
  for (const kind of ["bad", "clean"]) {
    const ko = run(sample(kind, "ko"));
    const en = run(sample(kind, "en"));
    assert.equal(ko.score, en.score, kind);
    assert.deepEqual(ko.axes, en.axes, kind);
    assert.equal(ko.findings.length, en.findings.length, kind);
    assert.deepEqual(ko.items.map((x) => x.status), en.items.map((x) => x.status), kind);
  }
});

test("all sixteen statutory items are covered", () => {
  const r = run(sample("clean", "en"));
  assert.equal(r.items.length, 16);
  for (const it of r.items) assert.equal(it.status, "ok", it.id);
  assert.equal(AXES.reduce((a, s) => a + s.max, 0), 100);
});

test("a policy that never mentions the purpose is missing a required item", () => {
  const r = run(`개인정보 처리방침
1. 처리하는 개인정보 항목
성명, 이메일
2. 보유 기간
회원 탈퇴 시까지 보유합니다.`);
  const f = r.findings.find((x) => x.code === "item_missing");
  assert.ok(f);
  assert.equal(f.data.id, "purpose");
  assert.equal(f.severity, "high");
});

test("stating that no data is provided to third parties makes it not applicable", () => {
  const r = run(`개인정보 처리방침
1. 처리 목적
민원 응대
2. 제3자 제공
기관은 개인정보를 제3자에게 제공하지 않습니다.`);
  const item = r.items.find((x) => x.id === "thirdparty");
  assert.equal(item.status, "na");
});

test("an item with the heading but no detail is incomplete, not present", () => {
  const r = run(`개인정보 처리방침
1. 처리 목적
민원 응대
2. 개인정보의 파기
보유 기간이 끝나면 파기합니다.`);
  const item = r.items.find((x) => x.id === "destruction");
  assert.equal(item.status, "thin");
  assert.equal(item.matched, 0);
});

test("details are looked for around the item, not counted from other sections", () => {
  const r = run(`개인정보 처리방침
1. 처리 목적
민원 응대
2. 보유 기간
탈퇴 후 즉시 파기하며 방법은 다음과 같습니다.
3. 정보주체의 권리
열람과 정정을 요구할 수 있고 서면으로 신청합니다.`);
  const destruction = r.items.find((x) => x.id === "destruction");
  assert.equal(destruction.status, "thin");
  assert.equal(destruction.matched, 1);
  const rights = r.items.find((x) => x.id === "rights");
  assert.equal(rights.status, "thin");
  assert.equal(rights.matched, 3);
});

test("the item's own heading wins over a word that drifted into another section", () => {
  const r = run(`개인정보 처리방침
1. 처리 목적
민원 응대
2. 보유 기간
탈퇴 후 즉시 파기
3. 개인정보의 파기 절차 및 방법
파기 절차: 보호책임자의 승인을 받아 파기합니다.
파기 방법: 복구할 수 없도록 삭제합니다.`);
  const item = r.items.find((x) => x.id === "destruction");
  assert.equal(item.status, "ok");
  assert.equal(item.line, 6);
});

test("too short a text is refused", () => {
  const r = run("안녕하세요");
  assert.equal(r.ok, false);
  assert.equal(r.error, "short");
  assert.equal(run("").error, "empty");
});

test("the CSV export follows the language", () => {
  const r = run(sample("bad", "ko"));
  const ko = toCsv(r, "ko");
  const en = toCsv(r, "en");
  assert.ok(ko.startsWith("항목,근거,상태"));
  assert.ok(en.startsWith("item,basis,status"));
  assert.equal(ko.trim().split("\n").length, ITEMS.length + 1);
});
