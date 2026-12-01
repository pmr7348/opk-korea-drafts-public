import Link from "next/link";

/**
 * 서브페이지 머리 — 천만문화재단(chunman.or.kr)의 넓은 서브페이지 + 조금 더 단단하게:
 *  윗줄: 경로(왼쪽) · 같은 묶음 페이지 탭(오른쪽)
 *  큰 줄: 아주 큰 제목(왼쪽) · 짧은 설명과 작은 정보(오른쪽 아래 정렬)
 *  굵은 선으로 마무리, 사진(img)이 있으면 화면 끝까지 넓은 띠로 이어진다.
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
  return (
    <header className="subh">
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
          <p className="subh-en">{en}</p>
          <h1>{title}</h1>
        </div>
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
