import Link from "next/link";

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <ol className="crumbs" aria-label="현재 위치">
      <li>
        <Link href="/">홈</Link>
      </li>
      {items.map((it) => (
        <li key={it.label}>{it.href ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}</li>
      ))}
    </ol>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  en,
  title,
  lead,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  /** 큰 영문 세리프 제목 — 있으면 한글 제목은 그 아래 작게 */
  en?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="ph">
      <div className="wrap">
        <Crumbs items={crumbs} />
        {eyebrow && <p className="eyebrow" style={{ marginTop: 28 }}>{eyebrow}</p>}
        {en ? (
          <h1 className="serif-title">
            {en}
            <small>{title}</small>
          </h1>
        ) : (
          <h1>{title}</h1>
        )}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SubTabs({ items, current }: { items: { label: string; href: string }[]; current: string }) {
  return (
    <nav className="subtabs" aria-label="하위 메뉴">
      <div className="wrap">
        <ul>
          {items.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className={t.href === current ? "on" : ""} aria-current={t.href === current ? "page" : undefined}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Img({ src, pos, alt = "", staged, className = "", style }: { src: string; pos?: string; alt?: string; staged?: boolean; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`media ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={{ objectPosition: pos }} loading="lazy" />
      {staged && <span className="staged-mark">연출 이미지</span>}
    </div>
  );
}

export function SectionHead({ eyebrow, title, desc, right }: { eyebrow?: string; title: React.ReactNode; desc?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="sh2">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {right}
    </div>
  );
}

export function Closing({ title, desc, secondary }: { title: React.ReactNode; desc?: React.ReactNode; secondary?: { label: string; href: string } }) {
  return (
    <section className="closing">
      <div className="wrap in">
        <div>
          <h2>{title}</h2>
          {desc && <p>{desc}</p>}
        </div>
        <div className="acts">
          <Link href="/showroom/consult" className="btn btn-white">
            쇼룸 방문 · 상담 신청
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn btn-white-line">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export const Ga = () => <span className="tag-ga">가</span>;
