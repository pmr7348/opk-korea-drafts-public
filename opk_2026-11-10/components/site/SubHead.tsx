import Link from "next/link";
import { SubCta } from "./SubBtn";

/**
 * 서브페이지 머리 — 천만문화재단(chunman.or.kr)의 넓은 서브페이지 + 조금 더 단단하게:
 *  윗줄: 경로(왼쪽) · 같은 묶음 페이지 탭(오른쪽)
 *  큰 줄: 아주 큰 제목(왼쪽) · 짧은 설명과 작은 정보(오른쪽 아래 정렬)
 *  굵은 선으로 마무리, 사진(img)이 있으면 화면 끝까지 넓은 띠로 이어진다.
 * 11-06 이식: 설명 아래 CTA — /enterprise… 는 「파트너 문의」(파트너 문의 페이지 제외), 그 밖엔 「상담 신청」(상담 신청 · 개인정보처리방침 제외)
 */
export type SubTab = { label: string; href: string };

/** 11-10: 머리 뒤 배경 사진 (흰 막이 아래로 갈수록 진해져 흰 바탕으로 이어짐) — 경로 앞부분으로 고름 */
const HEAD_BG: [string, string][] = [
  ["/brand/company", "/media/thumb/generated/history-craft.webp"],
  ["/brand/care", "/media/thumb/generated/care-install.webp"],
  ["/brand", "/media/thumb/generated/sliding-wide.webp"],
  ["/doors", "/media/thumb/generated/biparting-wide.webp"],
  ["/showroom", "/media/thumb/generated/showroom-try.webp"],
  ["/enterprise", "/media/thumb/generated/ent-builder.webp"],
  ["/", "/media/thumb/generated/gallery-wide.webp"],
];

export default function SubHead({
  crumbs,
  tabs,
  current,
  en,
  title,
  desc,
  meta,
  status,
  bg,
  compact,
  hideSide,
  img,
  consult = "/showroom/consult",
}: {
  crumbs: SubTab[];
  tabs?: SubTab[];
  current: string;
  en: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  meta?: { k: string; v: React.ReactNode }[];
  /** 11-19: 설명 위 상태 한 줄(초록 점) — 예: 쇼룸 「오픈 전 사전 예약 받는 중」 */
  status?: React.ReactNode;
  /** 11-19: 머리 뒤 배경 사진을 페이지마다 따로 (없으면 경로로 고른 HEAD_BG) */
  bg?: string;
  /** 11-19: 낮은 머리 — 도어 하위 페이지처럼 첫 화면이 너무 크지 않게 */
  compact?: boolean;
  /** 11-19: 오른쪽 설명 · 정보 · 버튼 칸 숨김 — 디자인 상세는 이 칸을 사진 옆으로 옮김 */
  hideSide?: boolean;
  img?: string;
  /** 03 #3: 상담 버튼 주소 — 방식 · 디자인 상세는 ?door= 를 넘김 */
  consult?: string;
}) {
  return (
    <header className={`subh subh-bg${compact ? " subh-compact" : ""}${hideSide ? " subh-noside" : ""}`} style={{ "--subh-bg": `url(${bg ?? (HEAD_BG.find(([k]) => current === k || current.startsWith(k === "/" ? "/" : k + "/") || current === k) ?? HEAD_BG[HEAD_BG.length - 1])[1]})` } as React.CSSProperties}>
      {/* 11-10 홈 컨셉: 메인 「Close softly.」처럼 큰 영문 한 줄 — 글자 사이가 닫히듯 좁혀지며 등장, 마침표만 초록 */}
      <p className="subh-word" data-rv aria-hidden="true">
        <span>{en.replace(/\.$/, "") /* 끝에 마침표가 있을 때만 뺌 */}</span>
        <i>.</i>
      </p>
      <div className="subh-top">
        <nav className="sub-crumbs" aria-label="현재 위치">
          <Link href="/">홈</Link>
          {crumbs.map((c) => (
            <span key={c.href + c.label} className="sub-crumbs-i">
              <span aria-hidden="true">›</span>
              {c.href === current ? <span aria-current="page">{c.label}</span> : <Link href={c.href}>{c.label}</Link>}
            </span>
          ))}
        </nav>
        {tabs && (
          <ul className="subh-tabs">
            {tabs.map((t) => (
              <li key={t.href + t.label}>
                <Link href={t.href} aria-current={t.href === current ? "page" : undefined}>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="subh-main">
        <div>
          {/* 11-10 홈 컨셉: 영문 표지(초록 점) · 제목은 흐림 → 또렷하게 */}
          <h1 className="subh-title" data-rv>{title}</h1>
        </div>
        {(() => {
          const cta = current.startsWith("/enterprise")
            ? current !== "/enterprise/contact" && <SubCta href="/enterprise/contact">파트너 문의</SubCta>
            : current !== "/showroom/consult" && current !== "/privacy" && <SubCta href={consult}>상담 신청</SubCta>;
          if (hideSide || (!desc && !meta && !cta)) return null;
          return (
          <div className="subh-side" data-rv>
            {status && <p className="subh-live">{status}</p>}
            {desc && <p className="subh-desc">{desc}</p>}
            {meta && (
              <dl className="subh-meta">
                {meta.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {cta && <p className="px-head-cta">{cta}</p>}
          </div>
          );
        })()}
      </div>
      {img && (
        <figure className="subh-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" />
        </figure>
      )}
    </header>
  );
}
