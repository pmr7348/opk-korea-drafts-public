"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { consultTerms, liveMethods, resources, type Resource } from "@/content/site";
import { SubSecHead } from "@/components/site/sub";

/**
 * 11-17: 엔터프라이즈 › 자료실 — B2B 관점 개편. 기본 머리 · 버튼 · 문의 카드 = partners-plus.css (pp-), 자료실 전용 = library-plus.css (lb-)
 * LbRoles(직무별 묶음 4) · LbBrowse(검색 · 종류 · 방식 · 정렬 → 지금 받기 / 준비 중 · 담아서 한 번에 요청) · LbSpec(사양서 문구 복사)
 * · LbPartner(파트너 전용) · LbAlert(새 자료 알림) · LbContact.
 * 버전 · 날짜 · 파일 크기는 원문을 열어 확인한 값만 — 모르면 표시하지 않음. 「준비 중」 = 한국어판 · 본사 자료 수령 전 (가)
 */
const ask = (q: Record<string, string>) => `/enterprise/contact?${new URLSearchParams(q)}`;
const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="pp-arr">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
/** 11-23 v3: 구간 머리는 사이트 공통 SubSecHead(4칸 격자 제목 · 설명) — 기획의 영문 라벨(k)은 쓰지 않음 */
const Head = ({ t, d, right }: { k: string; t: React.ReactNode; d?: string; id: string; right?: React.ReactNode }) => (
  <>
    <SubSecHead title={t} note={d} />
    {right}
  </>
);
const LANG: Record<string, string> = { 한국어: "KO", 영어: "EN", 독일어: "DE", 프랑스어: "FR" };
const langs = (r: Resource) => (r.lang ?? "").split(" / ").map((l) => (l.includes("자막") ? `${LANG[l.replace(" 자막", "")] ?? l} 자막` : LANG[l] ?? l)).filter(Boolean);
// 11-19 20 #7: 칩 · 검색은 B2B 이름 (용어집 1장 순서)
const B2B_NAME: Record<string, string> = { "perfect-sliding": "엇갈림", "two-panel-sliding": "연동", "bi-parting-sliding": "양개 동기", pocket: "포켓", "hidden-hanger": "고스트", swing: "여닫이", pivot: "중심축", folding: "폴딩" };
const methodName = (slug?: string) => (slug && B2B_NAME[slug]) || liveMethods.find((m) => m.slug === slug)?.name.replace(/\s*도어$/, "");

/* ① 직무별 자료 묶음 */
type Role = "arch" | "factory" | "install" | "sales";
const ROLES: { k: Role; en: string; t: string; d: string; img: string; cats: string[]; incl: string[] }[] = [
  { k: "arch", en: "ARCHITECT", t: "설계 / 인테리어", d: "사양서와 도면에 옮길 자료. 사양서 문구는 아래 구간에서 복사합니다", img: "/media/library/lb-architect.webp", cats: ["규격", "도면", "카탈로그"], incl: ["카탈로그", "규격표", "단면 도면"] },
  { k: "factory", en: "DOOR FACTORY", t: "문 제작 공장", d: "골조 가공과 조립에 쓰는 자료", img: "/media/library/lb-factory.webp", cats: ["규격", "도면", "교육 자료"], incl: ["조합 규격", "단면 도면", "결합 영상"] },
  { k: "install", en: "INSTALLER", t: "시공 / OPK 마스터", d: "현장 설치와 조정에 쓰는 자료", img: "/media/library/lb-installer.webp", cats: ["시공 방법", "교육 자료"], incl: ["시공 가이드", "설치 영상", "교육 안내서"] },
  { k: "sales", en: "SALES", t: "영업 / 대리점", d: "고객에게 보여 줄 판매 자료", img: "/media/library/lb-sales.webp", cats: ["카탈로그"], incl: ["카탈로그", "제품 소개"] },
];
const CATS = ["전체", "카탈로그", "규격", "도면", "시공 방법", "교육 자료"];
const ICON: Record<string, string> = { PDF: "PDF", "DWG / PDF": "DWG / PDF", 영상: "영상" }; // 11-19 20 #18: 파일 형식 확인 전에는 「영상」
const roleCount = (cats: string[]) => {
  const L = resources.filter((x) => cats.includes(x.cat));
  const now = L.filter((x) => x.ready).length;
  return now ? `${L.length}종 / 바로 열람 ${now}` : `${L.length}종 모두 준비 중`;
};

/** 11-19: 정렬 — 브라우저 기본 선택 상자(파란 강조) 대신 사이트 결 드롭다운: 글자 + 꺾쇠, 아래로 펼쳐지는 흰 목록(고른 것 초록 체크) · 바깥 누르면 · Esc 닫힘 */
const SORTS = [
  { v: "ready", t: "분류순" },
  { v: "name", t: "이름순" },
] as const;
function SortMenu({ value, onChange }: { value: "ready" | "name"; onChange: (v: "ready" | "name") => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [open]);
  const cur = SORTS.find((x) => x.v === value) ?? SORTS[0];
  return (
    <div ref={box} className={`lb-sortmenu${open ? " open" : ""}`}>
      <button type="button" className="lb-sort-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={`정렬: ${cur.t}`} onClick={() => setOpen((o) => !o)}>
        {cur.t}
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="lb-sort-list" role="listbox" aria-label="정렬">
          {SORTS.map((x) => (
            <li key={x.v} role="option" aria-selected={x.v === value}>
              <button type="button" className={x.v === value ? "on" : undefined} onClick={() => { onChange(x.v); setOpen(false); }}>
                {x.t}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LibraryPlus() {
  const [role, setRole] = useState<Role | null>(null);
  const [cat, setCat] = useState("전체");
  const [method, setMethod] = useState("");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"ready" | "name">("ready");
  const [cart, setCart] = useState<string[]>([]);
  // 11-19: 보기 바꾸기 — 표지 격자 / 목록 (11-16 다솜 자료실)
  const [view, setView] = useState<"grid" | "list">("list") /* 11-19: 목록(2단)이 기본 */;
  // 11-19 20 #10: 「포켓도어」처럼 붙여 써도 「포켓 도어」 자료가 찾아지게 — 빈칸을 지우고 비교
  const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  const list = useMemo(() => {
    const r = role ? ROLES.find((x) => x.k === role) : null;
    let L = resources.filter((x) => (cat === "전체" || x.cat === cat) && (!method || x.method === method) && (!r || r.cats.includes(x.cat)) && (!q || norm(`${x.title} ${x.cat} ${methodName(x.method) ?? ""}`).includes(norm(q))));
    L = [...L].sort((a, b) => (sort === "name" ? a.title.localeCompare(b.title, "ko") : Number(b.ready) - Number(a.ready)));
    return L;
  }, [role, cat, method, q, sort]);
  const ready = list.filter((x) => x.ready);
  const soon = list.filter((x) => !x.ready);
  const reset = () => {
    setQ("");
    setCat("전체");
    setMethod("");
    setRole(null);
  };
  const toggle = (t: string) => setCart((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]));
  const ORDER = Object.keys(B2B_NAME);
  const methods = (Array.from(new Set(resources.map((r) => r.method).filter(Boolean))) as string[]).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  const count = (c: string) => resources.filter((r) => c === "전체" || r.cat === c).length;
  return (
    <>
      {/* 직무별 묶음 */}
      <section className="pp-sec lb-roles-sec" aria-labelledby="lb-roles-h">
        <Head id="lb-roles-h" k="BY ROLE" t="하시는 일로 자료 고르기" d="하시는 일을 고르면 아래 목록에 그 일에 쓰는 자료만 남습니다. 한 번 더 누르면 전체 목록으로 돌아갑니다." />
        <ul className="lb-roles">
          {ROLES.map((r, i) => (
            <li key={r.k} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <button type="button" className={role === r.k ? "on" : undefined} onClick={() => setRole((v) => (v === r.k ? null : r.k))} aria-pressed={role === r.k}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" loading="lazy" />
                  <span className="lb-role-n">{roleCount(r.cats)}</span>
                  <span className="sg-note lb-ai">AI 연출 이미지</span>
                </figure>
                <small>{r.en}</small>
                <b>{r.t}</b>
                <span>{r.d}</span>
                <em>
                  {r.incl.map((x) => (
                    <i key={x}>{x}</i>
                  ))}
                </em>
                <span className="lb-role-go">{role === r.k ? "이 자료만 보는 중 ✓" : "이 자료만 보기 ↓"}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* 찾기 · 목록 */}
      <section className="pp-sec lb-browse" id="list" aria-labelledby="lb-list-h">
        <Head id="lb-list-h" k="LIBRARY" t="자료 찾기" d="바로 열 수 있는 자료는 누르면 새 창에서 열립니다. 준비 중 자료는 담아 두었다가 한 번에 요청하십시오." />
        <div className="lb-bar" data-rv>
          <label className="lb-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="9" cy="9" r="6" />
              <path d="m13.5 13.5 4 4" />
            </svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="예) 규격표, 엇갈림, E-Space" aria-label="자료 검색" />
          </label>
          {/* 11-19: 하시는 일 — 위 카드와 같은 상태(어느 쪽에서 골라도 같이 바뀜) */}
          <div className="lb-rolechips" role="group" aria-label="하시는 일">
            <span className="lb-rc-k">하시는 일</span>
            <button type="button" className={!role ? "on" : undefined} aria-pressed={!role} onClick={() => setRole(null)}>
              전체
            </button>
            {ROLES.map((r) => (
              <button key={r.k} type="button" className={role === r.k ? "on" : undefined} aria-pressed={role === r.k} onClick={() => setRole((v) => (v === r.k ? null : r.k))}>
                {r.t}
              </button>
            ))}
          </div>
          <div className="lb-tabs" role="tablist">
            {CATS.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : undefined} onClick={() => setCat(c)}>
                {c}
                <em>{count(c)}</em>
              </button>
            ))}
          </div>
          <div className="lb-row2">
            <div className="lb-chips">
              <button type="button" className={!method ? "on" : undefined} onClick={() => setMethod("")}>
                모든 방식
              </button>
              {methods.map((m) => (
                <button key={m} type="button" className={method === m ? "on" : undefined} onClick={() => setMethod((v) => (v === m ? "" : m))}>
                  {methodName(m)}
                </button>
              ))}
            </div>
            <SortMenu value={sort} onChange={setSort} />
            <div className="lb-view" role="group" aria-label="보기">
              <button type="button" className={view === "grid" ? "on" : undefined} aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="표지로 보기">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="2" y="2" width="5" height="5" /><rect x="9" y="2" width="5" height="5" /><rect x="2" y="9" width="5" height="5" /><rect x="9" y="9" width="5" height="5" /></svg>
              </button>
              <button type="button" className={view === "list" ? "on" : undefined} aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="목록으로 보기">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* 바로 열 수 있는 자료 */}
        <div className="lb-group" data-rv>
          <p className="lb-gk">
            바로 열 수 있는 자료 <em>{ready.length}</em>
          </p>
          {ready.length ? (
            <ul className={view === "grid" ? "lb-grid" : "lb-grid lb-rows"}>
              {ready.map((r) => (
                <li key={r.title} className="lb-card">
                  <a href={r.url} target="_blank" rel="noreferrer" download={r.url?.startsWith("/") ? true : undefined}>
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.thumb} alt="" loading="lazy" />
                      <span className="lb-fmt">{ICON[r.format] ?? r.format}</span>
                      <span className="lb-langs">
                        {langs(r).map((l) => (
                          <i key={l}>{l}</i>
                        ))}
                      </span>
                    </figure>
                    <small>{r.cat} / {r.url?.startsWith("http") ? "OPK Europe 원문" : "견본 PDF"}</small>
                    <b>{r.title}</b>
                    <span className="lb-open">
                      PDF 열기 <i aria-hidden="true">↗</i>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            !soon.length ? (
              <p className="lb-empty">
                고른 조건에 맞는 자료가 없습니다.{" "}
                <button type="button" onClick={reset} style={{ padding: 0, border: 0, background: "none", font: "inherit", color: "inherit", textDecoration: "underline", cursor: "pointer" }}>
                  조건 모두 지우기
                </button>
                를 누르거나, 목록에 없는 자료는{" "}
                <Link href={ask({ memo: `필요한 자료: ${q}` })} className="lb-link">자료 요청 →</Link>으로 남겨 주십시오.
              </p>
            ) : (
              <p className="lb-empty">바로 열 수 있는 자료가 없습니다. 아래 준비 중 자료를 담아 요청하십시오.</p>
            )
          )}
          {ready.length > 0 && <p className="lb-note">OPK Europe 원문은 새 창에서 열리고, 견본 PDF는 내려받습니다. 한국어 정식본은 아래에서 준비 중입니다.</p>}
        </div>

        {/* 준비 중 · 공개 예정 */}
        <div className="lb-group" data-rv>
          <p className="lb-gk">
            준비 중 / 담아서 요청 <em>{soon.length}</em>
          </p>
          <ul className={view === "grid" ? "lb-list lb-list-grid" : "lb-list"}>
            {soon.map((r) => {
              const on = cart.includes(r.title);
              return (
                <li key={r.title} className={on ? "on" : undefined}>
                  <button type="button" onClick={() => toggle(r.title)} aria-pressed={on} aria-label={`${r.title} 요청 목록에 담기`}>
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.thumb} alt="" loading="lazy" />
                      {r.dur && <span className="lb-dur">▶ {r.dur}</span>}
                    </figure>
                    <div>
                      <small>{r.cat}</small>
                      <b>{r.title}</b>
                      <span className="lb-meta">
                        <em>{ICON[r.format] ?? r.format}</em>
                        {langs(r).map((l) => (
                          <em key={l} className="l">
                            {l.endsWith("자막") ? `${l} 준비 중` : l /* 11-20 최종 검수: 준비 중 영상이 이미 있는 영상처럼 보임 */}
                          </em>
                        ))}
                      </span>
                    </div>
                    <span className="lb-check" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 담은 자료 바 */}
      <div className={`lb-cart${cart.length ? " show" : ""}`} aria-live="polite">
        <div>
          <b>{cart.length}개 담음</b>
          <span>{cart.slice(0, 2).join(", ")}{cart.length > 2 ? ` 외 ${cart.length - 2}개` : ""}</span>
          <span>{consultTerms.reply} 회신하고, 자료는 준비되는 대로 메일로 보내 드립니다. 다음 화면에서 문의서를 보내면 요청이 끝납니다.</span>{/* (가) PH-012 · PH-038 */}
        </div>
        <button type="button" className="lb-cart-x" onClick={() => setCart([])}>
          비우기
        </button>
        <Link href={ask({ memo: `요청할 자료: ${cart.join(", ")}` })} className="pp-btn light">
          요청서 쓰기 <Arrow />
        </Link>
      </div>
    </>
  );
}

/* ② 사양서 문구 복사 — 같은 페이지 하드웨어 규격(content/site methods.specs) 기준 */
const SPEC = [
  { k: "엇갈림 도어(퍼펙트 슬라이딩) 3연동", t: "상부 매달림식 3연동 엇갈림 도어 시스템(OPK Perfect System). 문짝 하중 80kg 이하, 문짝 폭 600mm 이상, 3연 상부 레일 폭 150mm, 유리 8~11mm, 양방향 댐핑. 바닥 레일 없음(하부 가이드 별도)." }, // (가) PH-030 · PH-074 — 11-19 20 #22
  { k: "연동 도어(2연동 슬라이딩)", t: "상부 매달림식 2짝 연동 도어 시스템(OPK). 문짝 하중 80kg 이하, 문짝 폭 600mm 이상, 유리 8~11mm, 양방향 댐핑." },
  { k: "고스트 도어(행거도어), 천장 매립", t: "천장 매립형 고스트 도어(OPK). 문짝 하중 60kg 이하, 문짝 폭 600mm 이상, 천장 홈 폭 18mm, 유리 8~11mm, 바닥 레일 없음." },
  { k: "E-Space 전동", t: "자석 구동 전동 슬라이딩 시스템(OPK E-Space). 문짝 하중 100kg 이하, 문짝 폭 730~1,700mm, 문짝 높이 3,000mm 이하, SGS EN 1527:2013 40만 회 시험, CE 인증(TÜV Rheinland)." },
];
export function LbSpec() {
  const [done, setDone] = useState<number | null>(null);
  const copy = async (i: number) => {
    try {
      await navigator.clipboard.writeText(SPEC[i].t);
      setDone(i);
      window.setTimeout(() => setDone(null), 1800);
    } catch {}
  };
  return (
    <section className="pp-sec lb-spec-sec" aria-labelledby="lb-spec-h">
      <Head id="lb-spec-h" k="SPECIFICATION TEXT" t="사양서에 붙여 넣는 표준 문구" d="설계 도서와 견적서에 붙여 넣을 수 있는 문구입니다. 값은 OPK 2025 카탈로그와 OPK Europe 제품 페이지 기준입니다. 현장 조건에 맞게 확인하십시오." />
      <ul className="lb-spec">
        {SPEC.map((s, i) => (
          <li key={s.k} data-rv style={{ ["--d" as string]: `${i * 0.05}s` }}>
            <p className="lb-spec-k">
              <em>{String(i + 1).padStart(2, "0")}</em>
              {s.k}
            </p>
            <p className="lb-spec-t">{s.t}</p>
            <button type="button" onClick={() => copy(i)} className={done === i ? "done" : undefined} aria-label={`${String(i + 1).padStart(2, "0")} ${s.k} 사양서 문구 복사`}>
              {done === i ? "복사 완료 ✓" : "문구 복사"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ③ 파트너 전용 · 새 자료 알림 */
const LOCKED = [
  { t: "공간 / 디테일 이미지 원본", d: "고해상도 연출 이미지와 사용 원칙" },
  { t: "공급가표", d: "유형과 물량별 단가 (계약 협의 때 제공)" },
  { t: "OPK 마스터 교육 자료", d: "실측, 설치, 조정 교육과 평가 자료 (교육을 신청한 기사)" },
  { t: "제안서 템플릿", d: "현장 제안용 장표와 도면 양식" },
];
export function LbPartner() {
  const [mail, setMail] = useState("");
  const ok = /.+@.+\..+/.test(mail);
  return (
    <section className="pp-sec lb-partner" aria-labelledby="lb-partner-h">
      <div className="lb-partner-grid">
        <div>
          <Head id="lb-partner-h" k="PARTNERS ONLY" t="계약한 파트너에게만 드리는 자료" d="계약한 파트너가 신청하면 담당자가 계약을 확인한 뒤 메일로 보내 드립니다. 계약 전이라면 파트너 문의부터 남겨 주십시오. 이미지가 필요하면 화면 캡처 대신 원본을 신청하십시오." />
          <ul className="lb-locked" data-rv>
            {LOCKED.map((x) => (
              <li key={x.t}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <rect x="4" y="9" width="12" height="9" rx="2" />
                  <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
                </svg>
                <div>
                  <b>{x.t}</b>
                  <span>{x.d}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="lb-acts">
            {/* 11-19 20 #28 · 22 #37: 유형은 문의서에서 고르게(문 브랜드 고정 뺌), 계약 업체 이름을 받음 */}
            <Link href={ask({ memo: "파트너 전용 자료(이미지 원본 등)를 신청합니다. 계약 업체 이름: " })} className="pp-btn light">
              파트너 자료 신청 <Arrow />
            </Link>
            <Link href="/enterprise/master" className="pp-btn ghost">
              기사 교육 안내 <Arrow />
            </Link>
          </div>
        </div>
        <figure className="lb-docs" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/library/lb-docs.webp" alt="규격표와 설치 설명서, 카탈로그가 놓인 테이블" loading="lazy" />
          <form
            className="lb-alert"
            onSubmit={(e) => {
              e.preventDefault();
              if (ok) window.location.href = ask({ memo: `새 자료 알림 신청 — ${mail}` });
            }}
          >
            <b>새 자료 공개 알림</b>
            <span>규격표, 단면 도면, 한국어 카탈로그가 공개되면 메일로 알려 드립니다. 다음 화면에서 문의서를 보내면 신청이 끝납니다.</span>
            <div>
              <input type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="예) name@company.co.kr" aria-label="메일 주소" />
              <button type="submit" disabled={!ok}>
                알림 신청서 쓰기
              </button>
            </div>
          </form>
          <span className="pp-note">AI 연출 이미지</span>
        </figure>
      </div>
    </section>
  );
}

/* ④ 자료 요청 카드 */
export function LbContact() {
  return (
    <section className="pp-sec pp-contact" aria-labelledby="lb-contact-h">
      <div className="pp-contact-card" data-rv>
        <div>
          <p className="pp-k">REQUEST</p>
          <h2 id="lb-contact-h">
            찾는 자료가,
            <br />
            없나요?
          </h2>
          <p className="pp-d">필요한 자료와 현장을 남겨 주시면 준비되는 대로 메일로 보내 드립니다.</p>
          <div className="pp-contact-acts">
            <Link href={ask({ memo: "필요한 자료를 요청합니다." })} className="pp-btn light">
              자료 요청 <Arrow />
            </Link>
            <Link href="/enterprise/system" className="pp-btn ghost">
              시스템 & 하드웨어
            </Link>
          </div>
        </div>
        <dl className="pp-contact-info">
          <div>
            <dt>회신</dt>
            <dd>{consultTerms.reply}</dd>
          </div>
          <div>
            <dt>원문 카탈로그</dt>
            <dd>{resources.filter((r) => r.ready).length}종 바로 열람</dd>
          </div>
          <div>
            <dt>준비 중</dt>
            <dd>{resources.filter((r) => !r.ready).length}종 / 자료 요청</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
