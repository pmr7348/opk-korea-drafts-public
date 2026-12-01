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

/** 11-10: 머리 뒤 배경 사진 (11-16: 화면 가득 쓰므로 미리보기(thumb, 1000px) 대신 원본 1536px) (흰 막이 아래로 갈수록 진해져 흰 바탕으로 이어짐) — 경로 앞부분으로 고름 */
const HEAD_BG: [string, string][] = [
  ["/brand/company", "/media/generated/history-craft.webp"],
  ["/brand/care", "/media/generated/care-install.webp"],
  ["/brand", "/media/generated/sliding-wide.webp"],
  ["/doors", "/media/generated/biparting-wide.webp"],
  ["/showroom", "/media/generated/showroom-try.webp"],
  ["/enterprise", "/media/generated/ent-builder.webp"],
  ["/", "/media/generated/gallery-wide.webp"],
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
  /** 11-19: 상담 버튼 옆 상태 한 줄 (예: 오픈 전 사전 예약 받는 중) — 행동과 묶어 보여 줌 */
  status?: React.ReactNode;
  img?: string;
  /** 03 #3: 상담 버튼 주소 — 방식 · 디자인 상세는 ?door= 를 넘김 */
  consult?: string;
}) {
  // 11-16: 첫 화면 — 흰 그라데이션 깐 배경 대신 또렷한 사진을 화면 가득 + 가운데 흰 글 묶음(큰 영문 · 제목 · 설명 · 숫자 · 상담), 브랜드 첫 화면과 같은 결 (PM: 사진이 흐릿 · 비어 보이고 퍼져 보임 → B안 결정)
  const bg = (HEAD_BG.find(([k]) => current === k || current.startsWith(k === "/" ? "/" : k + "/")) ?? HEAD_BG[HEAD_BG.length - 1])[1];
  const cta = current.startsWith("/enterprise")
    ? current !== "/enterprise/contact" && <SubCta href="/enterprise/contact">파트너 문의</SubCta>
    : current !== "/showroom/consult" && current !== "/privacy" && <SubCta href={consult}>상담 신청</SubCta>;
  return (
    <header className="subh subh-a">
      <div className="subh-a-text">
        {/* 11-10 홈 컨셉: 메인 「Close softly.」처럼 큰 영문 한 줄 — 글자 사이가 닫히듯 좁혀지며 등장, 마침표만 초록 */}
        <p className="subh-word" data-rv aria-hidden="true">
          <span>{en.replace(/\.$/, "") /* 끝에 마침표가 있을 때만 뺌 */}</span>
          <i>.</i>
        </p>
        <h1 className="subh-title" data-rv>{title}</h1>
        {(desc || meta || cta) && (
          <div className="subh-side" data-rv>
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
            {(cta || status) && (
              <p className="px-head-cta">
                {cta}
                {status && <span className="subh-status">{status}</span>}
              </p>
            )}
          </div>
        )}
      </div>
      <figure className="subh-a-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img ?? bg} alt="" />
      </figure>
      {/* 경로 · 같은 묶음 탭은 지금 화면에서 숨김(sub-port.css .subh-top) — 마크업만 유지 */}
      <div className="subh-top" hidden>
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
    </header>
  );
}
