/**
 * 11-26 개요 머리 띠 — /ds 첫 화면과 같은 검정 바탕 + 4칸 격자선 + 초록 점
 * 아래 줄은 묶음 링크(이름 + 개수), 4칸 격자에 맞춰 놓임. 개수가 많으면 다음 줄
 */
export function Band({ k, title, desc, items }: { k: string; title: string; desc: string; items: { href: string; label: string; en?: string; n?: number }[] }) {
  return (
    <header className="ds-band">
      <div className="ds-hero-grid" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <p className="ds-k">{k}</p>
      <h1>
        {title}
        <span className="ds-hero-dot" aria-hidden="true" />
      </h1>
      <p className="ds-band-desc">{desc}</p>
      <nav className="ds-band-nav" aria-label={`${title} 묶음`}>
        {items.map((it) => (
          <a key={it.href} href={it.href}>
            {it.en && <small>{it.en}</small>}
            <b>{it.label}</b>
            {it.n !== undefined && <em>{it.n}</em>}
          </a>
        ))}
      </nav>
    </header>
  );
}
