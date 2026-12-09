#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Policyline 영문 사전을 만든다(키 = 화면에 보이는 한국어 그대로).

  python3 scripts/build_dict.py     → data/i18n-ko-en.json
"""
from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]

DICT = {
    "__title_en": "Policyline — does this policy say what the law requires",
    "__meta": {
        "og:locale": "en_US",
        "og:title": "Does this policy say what the law requires",
        "og:description": "Paste a privacy policy and Policyline checks the 16 statutory items under Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree, judges them on four axes, and points out what is missing, by line. The policy is never sent.",
        "twitter:title": "Policyline — does this policy say what the law requires",
        "twitter:description": "No destruction method, no processor, no officer contact — by line. In the browser only.",
        "description": "Judge a privacy policy against the 16 statutory items of the Personal Information Protection Act and its Enforcement Decree on four axes, and see what is missing or thin, by line. The policy never leaves the browser.",
    },
    "__css": "",
    # ── 머리말 · 내비 ─────────────────────────────────────────────
    "Policyline 홈": "Policyline home",
    "개인정보 처리방침 판정": "Privacy policy check",
    "주요 섹션": "Main sections",
    "방침": "Policy",
    "판정": "Verdict",
    "항목": "Items",
    "할 일": "To do",
    "보고서": "Report",
    "기준": "Rules",
    "처리방침 넣기로 바로 가기": "Skip to the policy",
    # ── 히어로 ───────────────────────────────────────────────────
    "이 방침은": "Does this policy",
    "법이 정한 것을 말하는가": "say what the law requires",
    "개인정보 처리방침을 그대로 붙여넣으면 「개인정보 보호법」 제30조와 같은 법 시행령 제31조가 요구하는 법정 기재 항목 16개를 찾아 — 처리 목적, 항목, 보유 기간, 파기 방법, 제3자 제공, 위탁, 국외 이전, 권리와 행사 방법, 보호책임자 연락처, 안전성 확보 조치, 쿠키, 시행일과 변경 안내 — 네 축으로 판정하고, 빠진 항목을 줄 번호로 짚습니다. 파기 방법이 없고, 수탁자가 없고, 보호책임자 연락처가 없는 방침은 그 조항이 있는 것처럼 보이지만 감독 점검에서는 없는 것과 같습니다. 처리방침은 저장되지도 전송되지도 않습니다.": "Paste a privacy policy as it is: the 16 statutory items required by Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree — purposes, items, retention, destruction method, provision to third parties, outsourcing, transfer abroad, rights and how to exercise them, the officer's contact, security safeguards, cookies, effective date and change notice — are judged on four axes, and what is missing is pointed out by line. A policy with no destruction method, no processor and no officer contact looks as if the clause is there, but in an inspection it is the same as absent. The policy is neither stored nor sent.",
    "바로 판정하기": "Judge the sample",
    "내 방침 넣기": "Try my own policy",
    "판정 기준": "Verdict rules",
    "법정 기재 항목": "statutory items",
    "판정 축": "judging axes",
    "표본 지적": "sample findings",
    "전송": "sent",
    "표본 · 한빛기록원 개인정보 처리방침": "Sample · Hanbit Records Centre privacy policy",
    "25줄 · 항목 16 · 지적 7건": "25 lines · 16 items · 7 findings",
    "지적 7건": "7 findings",
    "목적·항목·보유": "Purpose, items, retention",
    "제공·위탁·국외": "Provision, outsourcing, abroad",
    "권리·책임·안전": "Rights, officer, security",
    "공개·운영": "Publication and operation",
    "파기 절차·방법": "Destruction procedure and method",
    "처리 위탁": "Outsourced processing",
    "부실": "Incomplete",
    "안전성 확보 조치": "Security safeguards",
    "누락": "Missing",
    "보호책임자 연락처": "Privacy officer contact",
    "높은 지적": "high findings",
    "높음": "High",
    # ── 01 방침 ──────────────────────────────────────────────────
    "01 — 방침": "01 — Policy",
    "처리방침을 그대로 붙여넣으세요": "Paste the policy as it is",
    "홈페이지에 게시한 처리방침 전문을 그대로 넣으면 됩니다. 번호가 붙은 항목(1. 2. …)이나 마크다운 제목(#)으로 나뉘어 있으면 항목마다 그 절 안에서 요건을 찾고, 나뉘어 있지 않으면 글 전체에서 찾습니다. 표로 붙인 제공·위탁 내역도 그대로 읽습니다. 붙여넣은 글은 브라우저 안에서만 읽습니다.": "Paste the full policy as published on the website. Where it is divided by numbered items (1. 2. …) or markdown headings (#), each item's details are looked for inside that section; where it is not divided, the whole text is used. Tables of provision and outsourcing paste as they are. The pasted text is read in the browser only.",
    "개인정보 처리방침": "Privacy policy",
    "방침 파일 고르기": "Choose a policy file",
    "표본 — 빠진 곳이 많은 방침": "Sample — a policy with gaps",
    "표본 — 갖춘 방침": "Sample — a complete policy",
    "판정하기": "Judge",
    "비우기": "Clear",
    "게시된 처리방침을 그대로 넣으세요. 항목 이름이 조금 달라도 알아보고, 표의 칸 이름(제공받는 자·목적·항목·보유 기간, 수탁자·위탁 업무)도 함께 읽습니다. 판정은 글에 적힌 것만 봅니다.": "Paste the published policy as it is. Slightly different item names are recognised, and the columns of provision and outsourcing tables (recipient, purpose, items, retention; processor, scope) are read too. The verdict sees only what the text says.",
    # ── 02 판정 ──────────────────────────────────────────────────
    "02 — 판정": "02 — Verdict",
    "이 방침으로 설명이 되는가": "Can this policy explain the processing",
    "축 점수는 항목마다 갖춘 정도(갖춤 1 · 부실 절반 · 누락 0)를 가중해 합한 값입니다. 해당되지 않는 항목(제3자 제공을 하지 않는다고 밝힌 경우 등)은 분모에서 뺍니다. 여기에 누락된 필수 항목의 비율만큼 감점을 적용합니다 — 필수 항목 하나가 없으면 나머지가 좋아도 그 방침은 법이 정한 것을 다 말하지 못한 것입니다.": "An axis score weights how complete each item is (present 1, incomplete half, missing 0) and sums it. Items that do not apply (where the text states that no data is provided to third parties, for example) are left out of the denominator. A deduction is then applied for the share of required items missing — with one required item absent, a policy cannot say everything the law requires, however good the rest is.",
    "처리방침 기재 점수": "Policy completeness score",
    "보통": "Medium",
    "낮음": "Low",
    "네 축": "Four axes",
    "발견한 것": "What was found",
    "전체": "All",
    # ── 03 항목 ──────────────────────────────────────────────────
    "03 — 항목": "03 — Items",
    "열여섯 항목 가운데 무엇이 있고 무엇이 없나": "Of sixteen items, which are there and which are not",
    "칸 하나가 법정 기재 항목 하나입니다. 초록은 갖춤, 노랑은 부실(항목은 있으나 세부 요건이 모자람), 붉음은 누락, 회색은 해당 없음입니다. 아래 표는 항목마다 근거 조문과 충족한 요건 수, 글이 처음 나온 줄을 보여 줍니다 — 그 줄로 가서 무엇이 비었는지 바로 고칠 수 있습니다.": "Each cell is one statutory item. Green is present, yellow incomplete (the item exists but details are short), red missing, grey not applicable. The table below shows, for every item, the legal basis, how many details were met, and the line where the text first appears — go to that line and fix what is blank.",
    "법정 항목": "statutory items",
    "갖춤": "Present",
    "항목 충족 지도": "Item coverage map",
    "해당 없음": "Not applicable",
    "항목별 근거와 줄": "Items, basis and line",
    "근거": "Basis",
    "상태": "Status",
    "충족": "Met",
    "줄": "Line",
    # ── 04 할 일 ─────────────────────────────────────────────────
    "04 — 할 일": "04 — To do",
    "이번에 바꿀 세 가지": "Three things to change now",
    "점수를 가장 많이 잃은 축부터 정합니다. 새 문장을 쓰는 것보다 이미 있는 조항에 빠진 칸을 채우는 일이 먼저입니다 — 파기 방법 한 줄, 수탁자 이름 한 칸, 보호책임자 이메일 한 칸이 대개 가장 큰 구멍을 메웁니다. 고친 뒤 같은 글을 다시 넣어 점수와 항목 상태가 어떻게 움직이는지 남기세요.": "Start with the axis that lost the most. Filling the blank in an existing clause comes before writing anything new — one line of destruction method, one processor name, one officer email usually fills the largest holes. After fixing, put the same text back in and record how the score and item states moved.",
    "확인 목록": "Checklist",
    # ── 05 보고서 ────────────────────────────────────────────────
    "05 — 보고서": "05 — Report",
    "숫자에 조건을 붙여": "Numbers with their conditions",
    "문장마다 그 숫자가 나온 조건(줄 수, 항목 수, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 방침을 대신 고치지 않고, 개인정보 영향 점검과 다음 개정에 올릴 근거만 남깁니다.": "Every sentence carries the conditions behind its number — how many lines, how many items, which rules and on what basis. This report does not fix the policy; it leaves only the grounds for a privacy impact check and the next revision.",
    "문장 복사": "Copy sentences",
    "Markdown 저장": "Save Markdown",
    "CSV 저장": "Save CSV",
    "인쇄 · PDF": "Print · PDF",
    # ── 06 기준 ──────────────────────────────────────────────────
    "06 — 기준": "06 — Rules",
    "무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
    "법이 열거한 항목이 기준이다": "The items the law lists are the standard",
    "「개인정보 보호법」 제30조 제1항은 처리 목적, 처리 및 보유 기간, 제3자 제공, 파기 절차·방법, 민감정보의 공개 가능성, 위탁, 가명정보, 정보주체의 권리와 행사 방법, 보호책임자 연락처, 자동 수집 장치, 그 밖에 대통령령으로 정한 사항을 처리방침에 담도록 정합니다. 시행령 제31조 제1항은 그 대통령령 사항으로 처리하는 개인정보의 항목, 국외 이전, 안전성 확보 조치, 국외 직접 수집 시 국가명을 듭니다. 이 도구의 16개 항목이 그 열거를 그대로 옮긴 것입니다.": "Article 30(1) of the Personal Information Protection Act requires a privacy policy to cover the purposes of processing, the retention period, provision to third parties, the destruction procedure and method, the publicity of sensitive data, outsourcing, pseudonymised data, the data subject's rights and how to exercise them, the privacy officer's contact, automatic collection devices, and what the Enforcement Decree adds. Article 31(1) of the Decree adds the items of personal data processed, transfer abroad, security safeguards, and the country name where data is collected directly from abroad. The 16 items in this tool are that list.",
    "항목이 있는 것과 갖춘 것은 다르다": "Having the item is not the same as meeting it",
    "“개인정보를 파기합니다”라는 한 줄은 파기 항목이 있는 것이지만, 절차와 방법을 말하지 않으면 부실입니다. 이 도구는 항목마다 요건을 나누어(예: 파기 = 절차 + 방법, 제3자 제공 = 받는 자 + 목적 + 항목 + 보유 기간) 몇 개를 채웠는지 셉니다. 요건의 절반만 있으면 절반으로 봅니다.": "The single line “personal data is destroyed” means the item exists, but without a procedure and a method it is incomplete. The tool splits each item into details (destruction = procedure + method; provision to third parties = recipient + purpose + items + retention) and counts how many are met. Half the details counts as half.",
    "해당 없음은 밝혀야 해당 없음이다": "Not applicable must be said to be not applicable",
    "제3자 제공·위탁·국외 이전·가명정보·민감정보·쿠키는 처리하는 경우에만 적는 항목입니다. 글이 그 처리를 다루지 않으면 분모에서 빼고, “제3자에게 제공하지 않습니다”처럼 밝히면 해당 없음으로 적습니다. 다만 그 밝힘이 실제 처리와 맞는지는 이 도구가 확인할 수 없습니다.": "Provision to third parties, outsourcing, transfer abroad, pseudonymised data, sensitive data and cookies are recorded only where the processing happens. Where the text does not deal with that processing it is left out of the denominator, and where it states “we do not provide data to third parties” it is marked not applicable. Whether that statement matches the actual processing, the tool cannot check.",
    "이 도구는 붙여넣은 글만 읽습니다. 실제 게시 화면과 링크, 내부 처리 절차, 위탁 계약의 내용, 정보주체의 동의를 받은 기록, 개인정보 영향평가의 결과는 확인하지 못합니다. 기관의 방침 작성지침이 이 기준과 다르면 그 지침을 먼저 따르세요.": "This tool reads the pasted text only. It cannot verify the published page and its links, internal procedures, the content of outsourcing contracts, records of consent, or the result of a privacy impact assessment. If your institution's policy guidance differs from these standards, follow the guidance first.",
    # ── 바닥글 ───────────────────────────────────────────────────
    "개인정보 처리방침을 「개인정보 보호법」 제30조와 같은 법 시행령 제31조의 법정 기재 항목 16개로 판정하고, 누락·부실 항목을 줄 번호로 짚는 정적 페이지입니다. 방침을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a privacy policy against the 16 statutory items of Article 30 of the Personal Information Protection Act and Article 31 of its Enforcement Decree, and points out missing or thin items by line. It neither stores the policy nor sends it anywhere.",
    "바닥글 링크": "Footer links",
    "GitHub 저장소": "GitHub repository",
    "사용 안내": "Guide",
    "MIT 라이선스": "MIT licence",
    "만든 사람": "Made by",
    "© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data processed (no server)",
    "버전": "version",
    "· 외부 CDN 0 · 정적 페이지": "· 0 external CDNs · static page",
    # ── 속성 ─────────────────────────────────────────────────────
    "표본 개인정보 처리방침의 판정 요약": "Verdict summary of the sample policy",
    "네 축 가운데 넷": "All four axes",
    "심각도 필터": "Severity filter",
    # ── 본문 밖 ───────────────────────────────────────────────────
    "이 도구는 브라우저에서 방침을 읽습니다. JavaScript를 켜 주세요.": "This tool reads the policy in your browser. Please turn on JavaScript.",
}


def main() -> int:
    out = ROOT / "data" / "i18n-ko-en.json"
    out.write_text(json.dumps(DICT, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{out.relative_to(ROOT)} — {len(DICT)} keys")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
