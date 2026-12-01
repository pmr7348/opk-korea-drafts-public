// gak 공통 CSS → 도어 전용(.gk 안에서만) CSS: node gkcss.cjs <gakRoot> <out.css>
const postcss = require("postcss");
const fs = require("fs"), path = require("path");
const [G, OUT] = process.argv.slice(2);
const SRC = ["app/globals.css", "app/(site)/c.css", "app/(site)/r-base.css", "app/(site)/sub-port-parts.css", "app/(site)/sub-port.css", "app/(site)/sub-home.css", "app/(site)/home-r.css", "app/(site)/showroom-plus.css", "app/(site)/partners-plus.css", "app/(site)/system-plus.css", "app/(site)/library-plus.css"]; // library-plus: 엔터프라이즈 자료실(11-19) · system-plus: 엔터프라이즈 시스템(11-19) · partners-plus: 엔터프라이즈 파트너(11-18) · home-r: gak sub.tsx 가 불러오던 것 · showroom-plus: 쇼룸(11-18)
const PG = ".gk:not(#g1):not(#g2):not(#g3):not(#g4):not(#g5)"; // 11-18: 다솜 공통 규칙(아이디 2~3개 수준 우선순위 포함)보다 항상 앞서게 — gak 규칙끼리의 순서는 그대로

// 선택자 한 개에 .gk 붙이기 — html / body / :root 앞부분은 유지하고 그 뒤에
function scope(sel, P = PG) {
  sel = sel.trim();
  if (!sel) return sel;
  if (/^:root\b/.test(sel)) return sel.replace(/^:root/, P);
  // 맨 앞 html… / body… 묶음(하나 또는 둘)을 떼어 냄
  const m = sel.match(/^((?:html|body)(?:[.:#\[][^\s>+~]*)?)(\s*>?\s*(?:body)(?:[.:#\[][^\s>+~]*)?)?(.*)$/);
  if (m) {
    const head = (m[1] + (m[2] || "")).trim();
    const rest = (m[3] || "").trim();
    if (!rest) return `${head} ${P}`; // html, body 자체 → 틀에 적용
    // 「html body .sub X」 → 「html body .gk .sub X」
    return `${head} ${P} ${rest.replace(/^>\s*/, "")}`;
  }
  // 바깥 틀(main · .site-main · .c-main)로 시작하면 그 뒤에 .gk — 「.c-main > .sub」 → 「.c-main .gk > .sub」
  const mm = sel.match(/^((?:main|\.site-main|\.c-main)(?:[.:#\[][^\s>+~]*)?)(.*)$/);
  if (mm) { const rest = mm[2].trim(); return rest ? `${mm[1]} ${P} ${rest}` : null; } // 바깥 틀 자체 규칙은 다솜 것이 이미 함 → 뺌
  if (/^\*/.test(sel)) return `${P} ${sel}, ${P}`.split(",")[0];
  return `${P} ${sel}`;
}

const kf = new Map(); // 애니메이션 이름 바꾸기
let all = postcss.root();
for (const f of SRC) {
  const css = fs.readFileSync(path.join(G, f), "utf8");
  const root = postcss.parse(css, { from: f });
  root.walkAtRules((at) => {
    if (/keyframes$/.test(at.name)) { const nn = "gk-" + at.params.trim(); kf.set(at.params.trim(), nn); at.params = nn; }
    if (at.name === "font-face" || at.name === "import" || at.name === "charset") at.remove();
  });
  root.walkRules((r) => {
    if (r.parent && r.parent.type === "atrule" && /keyframes$/.test(r.parent.name)) return;
    const sels = r.selectors.map((x) => scope(x)).filter((x) => x !== null);
    if (!sels.length) { r.remove(); return; }
    r.selectors = sels;
  });
  all.append(postcss.comment({ text: ` ── gak ${f} ── ` }));
  all.append(root.nodes);
}
// 다솜 !important 와 맞부딪히는 (gk 규칙, 속성) — impscan.mjs 결과(imp.json)가 있으면 그 선언만 !important 로
const P = PG;
const IMP = path.join(__dirname, "imp.json");
let marked = 0, matchedSel = 0;
if (fs.existsSync(IMP)) {
  const norm = (s) => s.replace(/\s+/g, " ").replace(/\s*([>+~,])\s*/g, "$1").replace(/"/g, "'").trim();
  const want = new Map();
  for (const [sel, prop] of JSON.parse(fs.readFileSync(IMP, "utf8"))) { const k = norm(sel); if (!want.has(k)) want.set(k, new Set()); want.get(k).add(prop); }
  const covers = (p, L) => p === L || (/^border-(color|width|style)$/.test(p) && new RegExp("^border-(top|right|bottom|left)-" + p.slice(7) + "$").test(L)) || L.startsWith(p + "-") || (p === "gap" && /^(row|column)-gap$/.test(L)) || (p === "flex" && L.startsWith("flex-")) || (p === "border-radius" && /radius$/.test(L)) || (p === "inset" && /^(top|right|bottom|left)$/.test(L)) || (p === "place-items" && /^(align|justify)-items$/.test(L));
  // 상태 규칙(눌림 [aria-pressed] · 선택 .on · 올림 :hover …)도 함께 — 점검할 때는 그 상태가 화면에 없어서 목록에 안 잡힘.
  // 「기본 규칙 선택자 + 상태」 로 시작하는 gk 규칙은 기본 규칙과 같은 속성을 같이 올림 (안 그러면 올린 기본 모양이 상태 모양을 이김)
  const singles = [];
  const strip = (s) => s.replace(/^html(\S*)?\s+body(\S*)?\s+/, "").replace(/^(html|body)\S*\s+/, "");
  for (const [k, set] of want) for (const one of postcss.list.comma(k)) singles.push([strip(one), set]);
  const stateSet = (r) => {
    let out = null;
    for (const s of r.selectors.map((x) => strip(norm(x)))) for (const [w, set] of singles) {
      if (s.length > w.length && s.startsWith(w) && /^[\[:.]/.test(s.slice(w.length))) { out = out || new Set(); set.forEach((p) => out.add(p)); }
    }
    return out;
  };
  all.walkRules((r) => {
    const set = want.get(norm(r.selector)) || stateSet(r); if (!set) return;
    // 넓은 기본 규칙(*, h1, a 처럼 태그만 — 클래스 · 속성 없음)은 올리지 않음: 올리면 더 구체적인 gak 규칙을 이겨 버림
    const bare = r.selectors.every((s) => /^[a-z0-9*\s>+~]*$/i.test(s.replace(P, "").replace(/^(html|body)(\s+body)?/, "").trim()));
    if (bare) return;
    matchedSel++;
    r.walkDecls((d) => { if (d.important) return; for (const L of set) if (covers(d.prop, L)) { d.important = true; marked++; break; } });
  });
}
console.log("imp selectors matched", matchedSel, "decls marked", marked);
// gak 에는 정한 규칙이 없는데 다솜 !important 가 걸리는 곳(imp-orph.json) → .gk 안에서는 그 다솜 규칙을 무효(revert)
const ORPH = path.join(__dirname, "imp-orph.json");
if (fs.existsSync(ORPH)) {
  const byProp = new Map();
  for (const [sel, prop, imp] of JSON.parse(fs.readFileSync(ORPH, "utf8"))) {
    const key = prop + (imp ? "|!" : "");
    for (const one of postcss.list.comma(sel)) {
      const sc = scope(one, ".gk"); // 되돌리기는 다솜(+1 클래스)보다 강하고 gak(아이디 5개)보다 약하게
      if (!sc || sc.trim().endsWith(".gk")) continue; // .gk 틀 자체는 건드리지 않음(gak 글꼴 등 유지)
      if (!byProp.has(key)) byProp.set(key, new Set());
      byProp.get(key).add(sc);
    }
  }
  all.append(postcss.comment({ text: " ── 다솜 !important 무효(.gk 안, gak 에 규칙 없는 곳) — impscan.mjs ── " }));
  let n = 0;
  // 원래 다솜 규칙이 !important 면 무효도 !important, 아니면 일반(우선순위는 .gk 쪽이 높음)
  for (const [key, sels] of byProp) { const [prop, f] = key.split("|"); all.append(postcss.rule({ selector: [...sels].join(",\n"), nodes: [postcss.decl({ prop, value: "revert", important: f === "!" })] })); n += sels.size; }
  console.log("orphan reverts", n);
}
// 자동으로 못 맞춘 곳 — gak 화면 값을 그대로 (아이디 6개 + !important)
const PF = ".gk:not(#g1):not(#g2):not(#g3):not(#g4):not(#g5):not(#g6)";
all.append(postcss.parse(`/* ── 손으로 맞춘 곳 (gak 계산값 기준) ── */
html body ${PF} .dl-mtabs li button { font-weight: 600 !important; }
html body ${PF} .mfeel-list .mfeel-k em { font-size: var(--fs-36) !important; font-weight: 400 !important; letter-spacing: -0.03em !important; color: #6eb92b !important; }
html body ${PF} .ctg.on { border-color: #4a8a1a !important; background: #4a8a1a !important; color: #fff !important; }
/* 11-18: 태그 · 배지(잘 맞아요 · 미리 알아 두세요 · 공간 배지 · 걱정 없어요)는 사이트 태그 크기 13px 로 통일 — gak 14~15px 에서 한 단계 */
/* 11-18: 쇼룸 「쇼룸에서 보내는 1시간」 · 「신청부터 설치까지」 글자 한 단계 축소 — 다른 카드 제목(19~23px) · 본문(16px)과 맞춤 */
html body ${PF} :is(.srx-day-list h3, .vfv-list h3) { font-size: clamp(19px, 1.528vw, 24px) !important; }
html body ${PF} .vfv-list .vfv-d { font-size: clamp(16px, 1.111vw, 17px) !important; }
html body ${PF} .vfv-list dl :is(dt, dd) { font-size: clamp(14px, 0.972vw, 15px) !important; }
@media (max-width: 900px) { html body ${PF} :is(.srx-day-list h3, .vfv-list h3) { font-size: 20px !important; } }
/* 11-18: 두 목록 항목 위아래 여백도 한 단계 좁힘 (화면 높이와 상관없이 1시간 28px · 진행 단계 20px — gak 은 최대 64 · 40px) */
html body ${PF} .srx-day-list > li:not(.srx-calm) { padding-top: 28px !important; padding-bottom: 28px !important; }
html body ${PF} .vfv-list > li { padding-top: 20px !important; padding-bottom: 20px !important; }
html body ${PF} .vfv-list .vfv-dot { top: 30px !important; } /* 줄인 여백만큼 점도 번호 줄에 맞춤 */
@media (max-width: 900px) { html body ${PF} .srx-day-list > li:not(.srx-calm) { padding-top: 24px !important; padding-bottom: 24px !important; } }
/* 11-18: 쇼룸 도면 핀 — 다솜 모바일 12px 규칙 되돌리기가 gak 13px 까지 지움 */
@media (max-width: 900px) { html body ${PF} .srx-pin { font-size: 13px !important; } }
html body ${PF} :is(.df-tag, .mg-cons-tag, .sbx-badge, .fc-pill, .mcmp em) { font-size: 13px !important; }
/* ── 11-19 2차 타이포: gak 페이지 전체(.gk) 글자를 다솜 기준으로 — 도어 · 쇼룸 · 엔터프라이즈 하위 · 상담 첫 화면 공통.
   글꼴 = 다솜 본문 글꼴(OPK Latin + Pretendard) 하나로 | 첫 화면 · 구간 제목 40 · 400 | 카드 제목 22 · 500 (작은 카드 18 · 500) | 굵은 글 500 · 작은 표시 600 | 최소 13
   (아래 페이지별 규칙 — 쇼룸 · 파트너 · 시스템 · 자료실 — 이 이 뒤에 와서 그쪽이 우선) ── */
html body ${PF} { font-family: "OPK Latin", "Pretendard Variable", Pretendard, "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif !important; }
html body ${PF} :is(h1, h2, h3, h4, h5, h6, p, span, b, strong, em, i, small, dt, dd, li, a, button, input, select, textarea, summary, figcaption, label, th, td) { font-family: inherit !important; }
html body ${PF} .subh-a h1.subh-title { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; letter-spacing: -0.02em !important; }
html body ${PF} .subh-a :is(.subh-paren, h1.subh-title *) { font-weight: 400 !important; }
html body ${PF} .subh-a .subh-meta :is(dt, dd) { font-size: 15px !important; }
html body ${PF} .sub section :is(h2, .sbx-split-t), html body ${PF} .sub > div:not(.sub-rw) h2 { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; line-height: 1.3 !important; letter-spacing: -0.02em !important; }
html body ${PF} .sub-rw h2 { font-size: 20px !important; font-weight: 400 !important; letter-spacing: -0.03em !important; }
html body ${PF} .sub-rw h3 { font-size: 30px !important; font-weight: 400 !important; letter-spacing: 0 !important; }
html body ${PF} .sub section h3 { font-weight: 500 !important; letter-spacing: -0.03em !important; }
html body ${PF} .sub section :is(.mg-cons h3, .ccr-sec b) { font-size: clamp(19px, 1.528vw, 22px) !important; }
html body ${PF} .sub section :is(.mfeel h3, .mfeel b) { font-weight: 400 !important; }
html body ${PF} .sub :is(section, .sub-rm, .sub-rw) :is(b, strong, dt, summary, .cp-q, .dd-pair-line, .fv-price, .df-q, .mcmp span) { font-weight: 500 !important; }
html body ${PF} .sub section :is(.cp-k, .fc-pill, .mcmp em, .df-k, .hdg-k) { font-weight: 600 !important; }
html body ${PF} .sub .sub-rw h3:not(#_) { font-weight: 400 !important; }
html body ${PF} .sub :is(.dd-strip b, section figcaption, .subh-a .gv) { font-weight: 500 !important; }
html body ${PF} .sub section :is(a.dd-link, .dd-link span) { font-weight: 600 !important; }
html body ${PF} .pp-page .pp-policy i { font-size: 12px !important; } /* QA 17: 느낌표 아이콘 11 → 12px */
/* 11-19 QA 3차 여백: gak 페이지 구간 위아래 = --sec-y(1440 → 120 · 모바일 72, app/(site)/tokens.css), 제목 묶음 → 내용 = --head-gap(48 · 모바일 32)
   (예전: 화면 높이에 따라 76 ↔ 110px 이 번갈아, 제목 → 내용 34px) */
html body ${PF} .sub > section:is(.px-sec, .pp-sec, .sbx-split, .sbx-cards, .df) { padding-top: var(--sec-y) !important; padding-bottom: var(--sec-y) !important; }
html body ${PF} :is(.sbx-head, .pp-head) { margin-bottom: var(--head-gap) !important; }
html body ${PF} :is(.sbx-head, .pp-head) + * { margin-top: 0 !important; }
html body ${PF} .sub section :is(.dd-pair figure span, .dd-pair li span, .dd-3d, .dd-gal button span) { font-size: 13px !important; }
/* 11-18: 엔터프라이즈 › 파트너(.pp-page) 글자 — 다솜 기준 (엔터프라이즈 메인 ent-paths.css 와 같은 표)
   첫 화면 제목 40 · 400 | 구간 제목 40(모바일 28) · 400 | 영문 머리말 14 · 400 | 설명 18 | 카드 제목 22 · 500 | 본문 16 | 작은 글 14 | 라벨 · 태그 13 (최소 12) */
html body ${PF} .pp-page .subh-a h1.subh-title { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; letter-spacing: -0.02em !important; }
html body ${PF} .pp-page .subh-a .subh-meta :is(dt, dd) { font-size: 15px !important; }
html body ${PF} .pp-page .pp-head h2 { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; line-height: 1.3 !important; letter-spacing: -0.02em !important; }
html body ${PF} .pp-page .pp-head h2 * { font-weight: inherit !important; }
html body ${PF} .pp-page .pp-k { font-size: 14px !important; font-weight: 400 !important; }
html body ${PF} .pp-page .pp-d { font-size: clamp(18px, 1.25vw, 19px) !important; }
html body ${PF} .pp-page :is(.pp-types h3, .pp-prin h3, .pp-kit b, .pp-flow b, .pp-prin b, .pp-checks b, .pp-steps b, .pp-check figure b) { font-size: clamp(19px, 1.528vw, 22px) !important; font-weight: 500 !important; letter-spacing: -0.03em !important; }
html body ${PF} .pp-page .pp-kit li:first-child b { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; }
html body ${PF} .pp-page .pp-cmp thead b { font-size: 18px !important; font-weight: 500 !important; }
html body ${PF} .pp-page .pp-cmp tbody th { font-size: 14px !important; font-weight: 500 !important; }
html body ${PF} .pp-page :is(.pp-types li li, .pp-types .pp-blk span, .pp-cmp td span) { font-size: clamp(14px, 0.972vw, 15px) !important; }
html body ${PF} .pp-page :is(.pp-steps p, .pp-prin p, .pp-flow li span) { font-size: clamp(16px, 1.111vw, 17px) !important; }
html body ${PF} .pp-page :is(.pp-steps dt, .pp-steps dd, .pp-prin dt) { font-size: 14px !important; }
html body ${PF} .pp-page .pp-faq span { font-weight: 500 !important; }
html body ${PF} .pp-page :is(.pp-dot, .pp-faq em, .pp-prin em) { font-weight: 600 !important; }
html body ${PF} .pp-page :is(.pp-types small, .pp-prin small, .pp-faq small, .pp-lb, .pp-flow small, .pp-soon, .pp-cmp small, .pp-cmp-link, .pp-no, .pp-checks em, .pp-cmp-corner span, .pp-kit em, .pp-policy, .pp-policy a) { font-size: 13px !important; }
html body ${PF} .pp-page .pp-note { font-size: 12px !important; }
/* 11-19: 엔터프라이즈 › 시스템(.sy-page) 글자 — 다솜 기준 (위 파트너 표와 같음). 도면 SVG 안 치수 글자(.sy-elev · .sy-ins-art)는 그림이라 그대로 */
html body ${PF} .sy-page :is(.sy-parts-list b, .sy-hw b, .sy-sample article b, .sy-motion-k em, .esp h3) { font-size: clamp(19px, 1.528vw, 22px) !important; font-weight: 500 !important; letter-spacing: -0.03em !important; }
html body ${PF} .sy-page :is(.sy-opt-k, .sy-series-k, .sy-series li b, .sy-ins-tx b, .sy-care-list b, .sy-supply dd) { font-size: 18px !important; font-weight: 500 !important; }
html body ${PF} .sy-page :is(.sy-fin b, .sy-glass b, .sy-handle b, .sy-xray figcaption b, .sy-ct tbody th b, .sy-motion dd b) { font-weight: 600 !important; }
html body ${PF} .sy-page :is(.sy-parts-list em, .sy-care-list em, .sy-ins-tx em, .sy-motion dd) { font-weight: 600 !important; }
html body ${PF} .sy-page :is(.sy-nav a, .sy-hw ul li, .sy-ins-tx small, .sy-motion-plan p, .sy-motion-elev p) { font-size: 14px !important; }
html body ${PF} .sy-page :is(.sy-nav a em, .sy-xray figcaption, .sy-xray figcaption em, .sy-parts-list small, .sy-meter small, .sy-ct tbody th small, .sy-motion dt, .sy-src, .sy-assume, .sy-ins-tx p span, .sy-series li small, .sy-series li p em, .sy-pdf, .sy-sample article small, .sy-sample-how li::before, .ent-note, .sy-ob-handle .sy-handle span, .sy-motion-plan p span, .sy-legend, .sy-motion-elev p span, .sy-ins-lg li, .sy-3d-load, .sy-3d-hint, .sy-hw-tag, .sy-tba, .sy-3d-chip) { font-size: 13px !important; }
html body ${PF} .sy-page :is(.sy-hw-tag, .sy-tba, .sy-sample-how li::before) { font-weight: 600 !important; }
html body ${PF} .sy-page section button:not(.sy-pin) { font-size: 13px !important; font-weight: 600 !important; }
html body ${PF} .sy-page .sy-pin { font-size: 12px !important; font-weight: 600 !important; }
html body ${PF} .sy-page #specs :is(dt, p b) { font-weight: 600 !important; }
/* 11-19: 엔터프라이즈 › 자료실(.lb-page) 글자 — 다솜 기준 (파트너 · 시스템과 같은 표) */
html body ${PF} .lb-page .lb-roles b { font-size: clamp(19px, 1.528vw, 22px) !important; font-weight: 500 !important; letter-spacing: -0.03em !important; }
html body ${PF} .lb-page :is(.lb-gk, .lb-spec-k, .lb-alert b) { font-size: 18px !important; font-weight: 500 !important; }
html body ${PF} .lb-page :is(.lb-card b, .lb-locked b, .lb-list b, .lb-cart b) { font-weight: 500 !important; }
html body ${PF} .lb-page :is(.lb-tabs button, .lb-spec-t) { font-size: 14px !important; }
html body ${PF} .lb-page :is(.lb-chips button, .lb-spec button, .lb-cart-x, .lb-alert button, .lb-note, .lb-sort, .lb-sort option, .lb-roles small, .lb-card small, .lb-list small, .lb-role-go, .lb-open, .lb-active) { font-size: 13px !important; }
html body ${PF} .lb-page section button { font-size: max(13px, 1em); font-weight: 600 !important; }
html body ${PF} .lb-page :is(.lb-tabs button em, .lb-meta em, .lb-fmt, .lb-dur, .lb-langs i, .lb-role-n, .lb-roles em i, .lb-spec-k em, .lb-cart span) { font-size: 12px !important; }
html body ${PF} .lb-page :is(.lb-meta em, .lb-fmt, .lb-dur, .lb-langs i, .lb-role-n, .lb-role-go, .lb-open, .lb-roles small, .lb-spec button) { font-weight: 600 !important; }
html body ${PF} .sy-page .sy-res b em { font-size: max(12px, .42em) !important; }
/* 11-19: 쇼룸(.srx-page) 글자 — 다솜 기준 (엔터프라이즈 하위와 같은 표: 첫 화면 · 구간 제목 40 · 400 | 카드 제목 22 · 500 | 강조 18 · 500 | 태그 13) */
html body ${PF} .srx-page .subh-a h1.subh-title { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; letter-spacing: -0.02em !important; }
html body ${PF} .srx-page .subh-a .subh-meta :is(dt, dd) { font-size: 15px !important; }
html body ${PF} .srx-page :is(h2.sx-title, .px-sec > h2, .px-sec .sx-head h2) { font-size: clamp(28px, 2.778vw, 40px) !important; font-weight: 400 !important; line-height: 1.3 !important; letter-spacing: -0.02em !important; }
html body ${PF} .srx-page .px-sec h3 { font-size: clamp(19px, 1.528vw, 22px) !important; font-weight: 500 !important; letter-spacing: -0.03em !important; }
html body ${PF} .srx-page .px-sec :is(b, .srx-bar-total):not(.srx-day-t) { font-weight: 500 !important; }
html body ${PF} .srx-page .px-sec :is(b.srx-bar-total) { font-size: clamp(19px, 1.528vw, 22px) !important; }
html body ${PF} .srx-page .px-sec :is(.srx-dn, .srx-sum b, .srx-price b) { font-size: 18px !important; font-weight: 500 !important; }
html body ${PF} .srx-page .px-sec b { font-size: min(1em, 22px); }
html body ${PF} .srx-page .px-sec :is(.srx-day-t, .srx-mk, .sr-dr-go, p.srx-mk) { font-weight: 600 !important; }
html body ${PF} .srx-page .px-sec details summary span, html body ${PF} .srx-page .px-sec .sr-faq span { font-size: 18px !important; font-weight: 500 !important; }
html body ${PF} .srx-page :is(.srx-3d, .srx-live, .srx-flat-note, .srx-or, .srx-frame span) { font-size: 13px !important; }
/* 11-19 QA 03: 도어 · 디자인 첫 화면 아래 방식 · 느낌 카드 — 다솜 규칙이 줄어들기(flex-shrink)를 켜 모바일에서 8칸이 한 화면에 몰리던 것 → gak 처럼 카드 너비 유지 · 옆으로 밀기 */
@media (max-width: 900px) { html body ${PF} .sub-rm .rm-cards > li { flex-shrink: 0 !important; } html body ${PF} .sub-rm .rm-cards { scroll-padding-inline: 20px; } }
/* 11-19 QA 04: 자료실 담음 바 — 다솜 등장 효과(.sxr)가 붙어 빈 상태에서도 화면 아래 반쯤 보이던 것 → 담기 전엔 화면 밖, 담으면(.show) 올라옴 */
html body ${PF} .lb-cart:not(.show) { transform: translate(-50%, 140%) !important; opacity: 1 !important; filter: none !important; }
html body ${PF} .lb-cart.show { transform: translate(-50%, 0) !important; }
/* 11-19 QA 08: 자료실 분류 탭 · 방식 칩 — 모바일에서 옆으로 더 있다는 표시가 없던 것 → 오른쪽 끝 흐림 + 끝까지 밀면 마지막 칩이 흐림 밖으로 */
@media (max-width: 900px) { html body ${PF} .lb-page :is(.lb-tabs, .lb-chips) { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent); padding-right: 32px !important; } }
/* 11-19 QA 07: 디자인 상세 「맞춤 옵션」 떠 있는 버튼 — 모바일에서 화면마다 본문을 가리던 것 → 둥근 아이콘 버튼(44px)으로 작게 (이름은 화면 읽기용으로 남김) */
@media (max-width: 900px) { html body ${PF} .czp-fixed { width: 44px !important; height: 44px !important; padding: 0 !important; gap: 0 !important; justify-content: center; border-radius: 50% !important; font-size: 0 !important; } html body ${PF} .czp-fixed svg { width: 18px; height: 18px; } }
/* 11-19: 시스템 구간 탭(.sy-nav) — 다솜 엔터프라이즈 탭(.sub.ent .stx, c.css)과 같은 모양: 흰 띠 + 아래 회색 선, 글자 탭(번호 12 · 이름 14), 지금 구간은 검은 글자 + 밑줄 + 초록 번호 */
html body ${PF} .sy-page .sy-nav { top: var(--hh, 84px) !important; margin: 24px 0 0 !important; background: #fff; }
html body ${PF} .sy-page .sy-nav::before { content: ""; position: absolute; left: -100vw; right: -100vw; bottom: 100%; height: 40px; background: #fff; pointer-events: none; } /* 다솜 탭과 같이: 헤더 아래쪽 흐려지는 부분을 흰색으로 메움 */
html body ${PF} .sy-page .sy-nav::after { content: ""; position: absolute; left: -100vw; right: -100vw; top: 0; bottom: 0; z-index: -1; background: #fff; border-bottom: 1px solid #e1e1e1; pointer-events: none; }
html body ${PF} .sy-page .sy-nav ol { justify-content: flex-start; gap: 0 !important; padding: 0 !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; scrollbar-width: none; }
html body ${PF} .sy-page .sy-nav ol::-webkit-scrollbar { display: none; }
html body ${PF} .sy-page .sy-nav li { flex: none !important; }
html body ${PF} .sy-page .sy-nav a { justify-content: flex-start; gap: 0; height: auto !important; margin-right: clamp(20px, 2.4vw, 40px); padding: 14px 0 !important; border-radius: 0 !important; background: none !important; box-shadow: inset 0 -2px 0 transparent; font-size: 14px !important; font-weight: 400 !important; color: #999999 !important; transition: color .25s, box-shadow .25s; }
html body ${PF} .sy-page .sy-nav a em { margin-right: clamp(14px, 1.111vw, 16px); font-size: 12px !important; font-weight: 400 !important; color: inherit !important; opacity: .6; } /* 다솜 탭: 번호 · 이름 사이 = gap 8~10 + 6 */
html body ${PF} .sy-page .sy-nav a:hover { color: #111 !important; }
html body ${PF} .sy-page .sy-nav a.on { color: #111 !important; box-shadow: inset 0 -2px 0 #111; }
html body ${PF} .sy-page .sy-nav a.on em { color: #4a8a1a !important; opacity: 1; } /* 계산 결과 단위 — 모바일에서 10.9px 로 작아지던 것 최소 12px */`));
// 11-19 QA 3차: gak 색도 다솜 기준 색으로 모음 (scripts/tokens/colormap.cjs — 다솜 CSS 와 같은 규칙)
{ const { mapValue } = require("../tokens/colormap.cjs"); let n = 0; all.walkDecls((d) => { const v = mapValue(d.prop, d.value); if (v !== d.value) { d.value = v; n++; } }); console.log("color tokens", n); }
// animation / animation-name 안의 이름을 새 이름으로
all.walkDecls(/^animation(-name)?$/, (d) => {
  d.value = d.value.replace(/[A-Za-z_][\w-]*/g, (w) => (kf.has(w) ? kf.get(w) : w));
});
const head = `/* 11-18 dasom-v2: GNB 「도어」 페이지는 gak 이 전담 — gak 공통 CSS(globals · c · r-base · sub-port-parts · sub-port · sub-home)를
   .gk 틀 안에서만 적용되게 자동 변환(scripts/gk-doors/gkcss.cjs). 손으로 고치지 말고 다시 만들 것. 애니메이션 이름은 gk- 붙임 */\n`;
fs.writeFileSync(OUT, head + all.toString());
console.log("rules", all.nodes.length, "keyframes", kf.size, "bytes", fs.statSync(OUT).size);
