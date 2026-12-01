/**
 * OPK UX 라이팅 검사 규칙 — docs/ux-writing/guide.md · terms.md 와 번호를 맞춤.
 * level: error(꼭 고침) · warn(고치는 게 좋음) · info(살펴볼 것)
 * area: "all" | "b2c" | "b2b" — 그 영역 문구에만 적용
 * test(text) → 걸린 부분 문자열(또는 true) / null
 */
const find = (re) => (t) => { const m = t.match(re); return m ? m[0] : null; };

export const RULES = [
  // ── AI스러움 (5장) ──
  // 11-19: 가운뎃점(·)은 AI 티가 나서 사이트 전체에서 쓰지 않음 → 구분은 빗금 「 / 」 (단위 kg/㎡·mm 처럼 붙여 쓴 점은 제외)
  { id: "AI-01", level: "error", area: "all", name: "가운뎃점 사용", hint: "구분은 「 / 」로. 문장 안에서는 「와, 과, 이나」와 쉼표로 잇기",
    test: (t) => (/ · /.test(t) ? `가운뎃점 ${(t.match(/ · /g) || []).length}개` : null) },
  { id: "AI-01S", level: "warn", area: "all", name: "빗금 나열", hint: "문장 안에서는 「와, 과, 이나」와 쉼표로 잇고, 빗금은 명사 2~3개 묶음 · 메타 줄에만",
    test: (t) => { const n = (t.match(/ \/ /g) || []).length; const sentence = /(요|다|니다|세요)\.?$/.test(t.trim()); if (n >= 3) return `빗금 ${n}개`; if (n >= 1 && sentence && t.length > 25) return "문장 안 빗금"; return null; } },
  { id: "AI-02", level: "warn", area: "all", name: "낫표 강조", hint: "버튼 · 메뉴는 [ ], 강조는 굵게(한 곳), 인용은 “ ”",
    test: find(/「[^」]*」/) },
  { id: "AI-04", level: "warn", area: "all", name: "정보 없는 꾸밈말", hint: "고객이 확인할 수 있는 사실 · 수치로 (용어집 4장)",
    test: find(/특별(한|하게|함)|하이엔드|프리미엄|럭셔리|품격|고급스러운|완벽(한|하게)|최고의|최상의|독보적|혁신적|새로운 기준|차원이 다른|감성|감각적|무드|시원하게|탁 트인|첫인상|스마트한|절대(로)? |전혀 없|영원히|평생|꿀팁|강추|짜잔|대박/) },
  { id: "AI-05", level: "info", area: "all", name: "끝맺지 않은 본문", hint: "본문 · 카드 설명은 완결된 문장으로. 명사형은 제목 · 버튼 · 표 칸에만",
    test: (t) => { const s = t.trim(); if (s.length < 22 || /[.?!)」”]$/.test(s)) return null; if (/(는|은|던|한|운|인|게|히|로|며|고)$/.test(s) && /\s/.test(s)) return "…" + s.slice(-6); if (/(나눔|막음|가림|보냄|드림|담음|이음|줄임)$/.test(s)) return "…" + s.slice(-6); return null; } },
  { id: "AI-06", level: "error", area: "all", name: "내부 메모 노출", hint: "가 데이터를 넣고 docs/placeholder-data/registry.md 에 기록 (가이드 AI-06)",
    test: find(/확인 중|\(가\)|예시 수치|확정 전|TBD|(?<!날짜 )미정|추후 공개|본사 확인/) },
  { id: "AI-07", level: "info", area: "all", name: "번역투 · 행정투", hint: "「~에서」, 「~때」, 「~려면」처럼 짧게 (가이드 P5)",
    test: find(/에 대해|에 대한|을 통해|를 통해|을 통하여|를 통하여|함에 있어|에 있어서|로 인해|으로 인해|에 한해|에 한하여|하기 위해|을 진행|를 진행|진행해 주|이 가능합니다|가 가능합니다/) },
  { id: "AI-10", level: "warn", area: "all", name: "과한 친근함", hint: "문장 끝 물결표 · 이모지 · 느낌표 연속은 쓰지 않음",
    test: find(/~\s*$|!!|[\u{1F300}-\u{1FAFF}]|ㅎㅎ|ㅋㅋ/u) },
  // ── 말투 (2장 · 3장) ──
  { id: "P2-01", level: "warn", area: "all", name: "과한 높임", hint: "「-시-」는 마지막 서술어에 한 번만 (하셔서 → 해서)",
    test: find(/하셔서|하오니|하오나|되신 |있으신|계신 경우|하신 경우/) },
  { id: "P2-02", level: "info", area: "b2b", name: "B2B 해요체", hint: "엔터프라이즈는 하십시오체 기본 (행동 유도 버튼 · 질문은 예외)",
    test: (t) => (/[가-힣](요|세요)\.?$/.test(t.trim()) && !/\?$/.test(t.trim()) && t.length > 12 ? "해요체 끝맺음" : null) },
  { id: "P2-03", level: "info", area: "b2c", name: "B2C 반말", hint: "반말은 큰 제목의 고객 혼잣말에만, 한 페이지 1번",
    test: find(/(하자|할까|볼까|있을까|맞을까|될까)[!?]?$/) },
  // ── 쉬운 말 (P3 · 용어집 3장) ──
  { id: "P3-01", level: "warn", area: "b2c", name: "B2C 업계 용어", hint: "용어집 3-1 오른쪽 말로 (개구부 → 문이 들어갈 자리)",
    test: (t) => (/시스템 & 하드웨어/.test(t) ? null : find(/개구부|골조|프로파일|하드웨어|공급가|납기|MOQ|캐리지|상부 레일|하부 가이드|\b[123]S1?F?\b/)(t)) },
  { id: "P3-02", level: "warn", area: "all", name: "어려운 한자어 · 행정어", hint: "용어집 3-2",
    test: find(/익일|익영업일|금일|금번|(?<![가-힣])상기 |(?<![가-힣])하기 |기재|기입|내방|내점|상이하|용이하|구비 서류|송부|수령|문의처|솔루션|유저|앱 푸시|푸시 알림/) },
  // ── 표기 (7장) ──
  { id: "T-02", level: "error", area: "all", name: "맞춤법", hint: "가이드 T-02 표",
    test: (t) => {
      const m = t.match(/아니오|할께요|드릴께요|몇일|(^|[^가-힣])되요|안되요|되서|메세지|컨텐츠|어플|악세사리|스케쥴/);
      if (m) return m[0].trim();
      // 받침 있는 말 + 「이예요」 → 「이에요」 (책이예요 ✗ 책이에요 ○). 「사이예요」처럼 받침 없는 말 뒤는 맞음
      for (const x of t.matchAll(/([가-힣])이예요/g)) { const jong = (x[1].charCodeAt(0) - 0xac00) % 28; if (jong !== 0) return x[1] + "이예요"; }
      // 받침 없는 말 + 「에요」 → 「예요」 (도어에요 ✗ 도어예요 ○). 「이에요 · 아니에요」는 맞음
      for (const x of t.matchAll(/([가-힣])에요/g)) { const c = x[1]; const jong = (c.charCodeAt(0) - 0xac00) % 28; if (jong === 0 && !"이니".includes(c)) return c + "에요"; }
      return null;
    } },
  { id: "T-01", level: "warn", area: "all", name: "띄어쓰기 예외", hint: "금액 「원」 · 이름 「님」은 붙여서 (30,000원, 김오피님)",
    test: find(/\d+(,\d{3})*\s원|\d만 원|\d억 원|[가-힣]{2,} 님(?=[\s,.]|$)/) },
  { id: "T-04", level: "warn", area: "all", name: "숫자 표기", hint: "천 단위 쉼표 (30000 → 30,000), 곱하기는 ×",
    test: find(/(?<![\d.,:\-/A-Za-z])(?<![A-Za-z] )\d{5,}(?![\d.,:\-/])|\d\s*[xX]\s*\d/) }, // 「DIN 16005」 같은 규격 번호는 제외
  { id: "T-05", level: "warn", area: "all", name: "날짜 · 시간 표기", hint: "2026.11.19. / 2026년 11월 19일 / 09:00~18:00",
    test: find(/\b20\d\d[/-]\d{1,2}[/-]\d{1,2}|\b0\d월|월 0\d일|\d+\s?~\s?\d+\s?까지/) },
  { id: "T-06", level: "warn", area: "all", name: "전화 표기", hint: "☎ · TEL 없이 1588-0000",
    test: find(/☎|☏|TEL[.:]?\s?\d|tel[.:]\s?\d/) },
  // ── 같은 이름 (P6 · 용어집 2장) ──
  { id: "P6-01", level: "warn", area: "all", name: "이름 표기", hint: "용어집 2장 (AS → A/S, 오피케이 → OPK …)",
    test: find(/\bAS\b(?! ?\/)|에이에스|애프터서비스|오피케이(?!코리아)|OPK Korea|OPK 유럽|OPK-DE|마스터앱|OPK 마스터 앱|파주 전시장|체험관|제휴 문의|비즈니스 문의|B2B 문의/) },
];

/** 경로 → 영역. 엔터프라이즈 경로 · 컴포넌트는 b2b, 그 밖 페이지 · 컴포넌트는 b2c, 둘 다 쓰는 데이터 파일은 shared */
export function areaOf(file) {
  const f = file.replace(/\\/g, "/");
  if (/app\/\(site\)\/enterprise\//.test(f)) return "b2b";
  if (/components\/.*\/(Ent[A-Z]\w*|EntPaths|EntGroup|PartnerPlus|PartnerForm|SystemPlus|SystemCalc|EntSpecs|EntSections|LibraryPlus|Calc3D|ResourceList|Master\w*)\.tsx$/.test(f)) return "b2b";
  if (/content\//.test(f)) return "shared";
  return "b2c";
}
