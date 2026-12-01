/**
 * 11-11: 브랜드 › 회사 새 포맷 부품 (OPK 이야기 · 메인과 다른 결)
 * CoHero  — 거대한 「30」 글자 속에 공장 사진, 스크롤하면 글자 속으로 들어가 사진이 화면을 채움 (data-sp --p)
 * CoStack — 「한곳에서 만듭니다」 공정 카드가 한 장씩 위에 쌓임 (sticky)
 * CoMarquee — 숫자 띠가 옆으로 흐름 (마우스 올리면 멈춤)
 * CoPlaces — 중산 본사 · 독일 OPK Europe · 파주, 올리면 그 칸이 넓어짐
 * CoRoad — 지금 → 그다음, 스크롤하면 세로 선이 그려지며 단계가 켜짐 (data-sp)
 */
export function CoHero({ img, alt = "", big, kicker, title, desc }: { img: string; alt?: string; big: string; kicker: string; title: [string, string]; desc: string }) {
  return (
    <section className="ch2" data-sp aria-label={title.join(" ")}>
      <div className="ch2-stage">
        {/* 11-13: 사진은 화면에 가만히 깔고, 위 미색 막에 뚫린 「30」 구멍만 커지며 사진이 드러남 (예전: 글자 속 사진이 같이 확대돼 어색) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ch2-full" src={img} alt={alt} />
        <svg className="ch2-mask" width="100%" height="100%" aria-hidden="true">
          <defs>
            <mask id="ch2-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <text className="ch2-hole" x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="#000">
                {big}
              </text>
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="#f5f5f5" mask="url(#ch2-hole)" />
        </svg>
        <p className="ch2-k">{kicker}</p>
        <div className="ch2-copy">
          <h1>
            <span>{title[0]}</span>
            <b>{title[1]}</b>
          </h1>
          <p>{desc}</p>
        </div>
      </div>
    </section>
  );
}

export function CoStack({ head, items }: { head: [string, string]; items: { title: string; desc: string; photo: string; alt?: string }[] }) {
  return (
    <section className="cs2" aria-label={head.join(" ")}>
      <header className="cs2-head" data-rv>
        <p className="b-k">MADE IN ONE PLACE</p>
        <h2>
          <span>{head[0]}</span>
          <b>{head[1]}</b>
        </h2>
      </header>
      <ol className="cs2-list">
        {items.map((it, i) => (
          <li key={it.title} style={{ ["--i" as string]: i }}>
            <article>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.photo} alt={it.alt ?? it.title} loading="lazy" />
              </figure>
              <div>
                <span className="cs2-no">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CoMarquee({ items }: { items: { v: string; k: string }[] }) {
  const row = (
    <>
      {items.map((x) => (
        <span key={x.k}>
          <b>{x.v}</b>
          <small>{x.k}</small>
          <i aria-hidden="true">●</i>
        </span>
      ))}
    </>
  );
  return (
    <section className="cm2q" aria-label="숫자로 보는 OPK">
      <div className="cm2q-row">
        <div className="cm2q-in">{row}</div>
        <div className="cm2q-in" aria-hidden="true">
          {row}
        </div>
      </div>
      <div className="cm2q-row rev" aria-hidden="true">
        <div className="cm2q-in">{row}</div>
        <div className="cm2q-in">{row}</div>
      </div>
    </section>
  );
}

export function CoPlaces({ items }: { items: { k: string; en: string; t: string; d: string; img: string }[] }) {
  return (
    <section className="cp2" aria-label="OPK가 있는 곳">
      <header className="cp2-head" data-rv>
        <p className="b-k">WHERE WE ARE</p>
        <h2>
          중국에서 만들고, 독일에서 시험하고,
          <br />
          <b>한국에서 만납니다</b>
        </h2>
      </header>
      <ul className="cp2-list">
        {items.map((x, i) => (
          <li key={x.k} tabIndex={0}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.img} alt="" loading="lazy" />
            <div>
              <small>
                {String(i + 1).padStart(2, "0")} / {x.en}
              </small>
              <b>{x.k}</b>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CoRoad({ items, note }: { items: { when: string; title: string; desc: string }[]; note: string }) {
  return (
    <section className="cr2" data-sp data-steps={items.length} style={{ height: `${items.length * 45 + 100}vh` }} aria-label="한국에서 가려는 길">
      <div className="cr2-stage">
        <div className="cr2-l">
          <p className="b-k">OPK KOREA ROADMAP</p>
          <h2>
            한국에서
            <br />
            <b>가려는 길</b>
          </h2>
          <p className="cr2-note">{note}</p>
        </div>
        <ol className="cr2-list">
          <i className="cr2-line" aria-hidden="true" />
          {items.map((x, i) => (
            <li key={x.title} data-i={i}>
              <span className="cr2-dot" aria-hidden="true" />
              <small>{x.when}</small>
              <h3>{x.title}</h3>
              <p>{x.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
