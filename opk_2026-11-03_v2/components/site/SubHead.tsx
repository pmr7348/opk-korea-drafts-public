import Link from "next/link";

/**
 * 서브페이지 머리 — 메인 컨셉(2026-11-03 v2): 미색 바탕 · 먹색 큰 한국어 · 로고 「o」 · 로고 초록 포인트
 *  윗줄: 경로 OPK / 쇼룸 / 파주 쇼룸 (왼쪽) · 같은 묶음 탭 알약 (오른쪽)
 *  라벨: 「o」 + 영문 장 이름(Doors · Showroom …) — 홈 Chapter 라벨과 같은 모양
 *  큰 한국어 제목(h1) · 오른쪽 설명 + 정보 줄 · (있으면) 둥근 넓은 사진
 * 예전(추적 카메라 [REC] · 큰 영문 추적 상자)은 git 기록에.
 */
export type SubTab = { label: string; href: string };

export default function SubHead({
  crumbs,
  tabs,
  current,
  en,
  title,
  desc,
  meta,
  img,
}: {
  crumbs: SubTab[];
  tabs?: SubTab[];
  current: string;
  en: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  meta?: { k: string; v: React.ReactNode }[];
  img?: string;
}) {
  const group = crumbs[0]?.label ?? "";
  return (
    <header className="subh">
      <div className="subh-top">
        <nav className="sub-crumbs" aria-label="현재 위치">
          <Link href="/">OPK</Link>
          {crumbs
            .filter((c, i) => !(i > 0 && c.href === crumbs[i - 1].href && c.label === crumbs[i - 1].label))
            .map((c) => (
              <span key={c.href + c.label} className="sub-crumbs-i">
                <span aria-hidden="true">/</span>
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
      <p className="subh-k st-chap-k">
        {en} <span>— {group}</span>
      </p>
      <div className="subh-main">
        <h1>{title}</h1>
        {(desc || meta) && (
          <div className="subh-side">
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
          </div>
        )}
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
