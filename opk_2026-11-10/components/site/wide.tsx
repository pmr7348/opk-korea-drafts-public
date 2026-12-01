import Link from "next/link";

/**
 * 와이드 레이아웃 (레퍼런스: lironmoran-interiors.com/about) — 화면 양 끝까지 쓰는 어두운 페이지 조각들.
 * 아주 큰 제목 → 양 끝 작은 라벨 → 꽉 찬 사진 → 번호 + 큰 문장 → 번호 목록 → 큰 CTA.
 * 감싸는 <div className="wd">가 어두운 색과 화면 끝 여백(--edge)을 정한다.
 */

/** 화면 폭에 맞춰 커지는 큰 제목 (영문 대문자) */
export function WdDisplay({ lines, sub }: { lines: string[]; sub?: React.ReactNode }) {
  return (
    <section className="wd-display">
      <h1>
        {lines.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </h1>
      {sub && <div className="wd-display-sub">{sub}</div>}
    </section>
  );
}

/**
 * 첫 화면 (레퍼런스: 일광 THE S 첫 화면) — 화면 가득한 사진, 왼쪽 아래 작은 라벨 + 얇고 큰 영문, 그 오른쪽에 짧은 한국어 두세 줄.
 * 사진은 천천히 확대되며 들어오고, 아래 끝에 양쪽 라벨.
 */
export function WdHero({ img, small, en, lines, strong, left, right }: { img: string; small: string; en: string; lines: string[]; strong?: string; left?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="wdh">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="wdh-bg" src={img} alt="" />
      <div className="wdh-in">
        <div className="wdh-mark">
          <p className="wdh-small">{small}</p>
          <h1 className="wdh-en">{en}</h1>
        </div>
        <div className="wdh-ko">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {strong && <p className="wdh-strong">{strong}</p>}
        </div>
      </div>
      {(left || right) && (
        <div className="wdh-foot">
          <span>{left}</span>
          <span>{right}</span>
        </div>
      )}
    </section>
  );
}

/** 양 끝 작은 라벨 한 줄 */
export function WdLabels({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="wd-labels">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

/** 화면 끝까지 꽉 찬 사진 · 영상 */
export function WdMedia({ src, video, poster, alt = "", note, ratio = "21 / 9" }: { src?: string; video?: string; poster?: string; alt?: string; note?: string; ratio?: string }) {
  return (
    <figure className="wd-media" style={{ aspectRatio: ratio }}>
      {video ? (
        <video src={video} poster={poster} muted loop playsInline autoPlay />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" />
      )}
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

/** 번호 + 아주 큰 문장, 오른쪽 아래에 설명 */
export function WdStatement({ n, title, children, kicker }: { n: string; title: React.ReactNode; children?: React.ReactNode; kicker?: string }) {
  return (
    <section className="wd-statement">
      <p className="wd-n">{n}</p>
      <h2>{title}</h2>
      {(kicker || children) && (
        <div className="wd-statement-body">
          {kicker && <p className="wd-kicker">{kicker}</p>}
          <div>{children}</div>
        </div>
      )}
    </section>
  );
}

/** 번호 목록 — 왼쪽 번호 · 이름, 오른쪽 값 (레퍼런스의 SELECTED CLIENTS 줄) */
export function WdRows({ title, rows }: { title: React.ReactNode; rows: { name: React.ReactNode; value?: React.ReactNode; href?: string }[] }) {
  return (
    <section className="wd-rows">
      <h3>{title}</h3>
      <ol>
        {rows.map((r, i) => {
          const inner = (
            <>
              <span className="wd-row-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="wd-row-name">{r.name}</span>
              {r.value && <span className="wd-row-v">{r.value}</span>}
            </>
          );
          return <li key={i}>{r.href ? <Link href={r.href}>{inner}</Link> : <div>{inner}</div>}</li>;
        })}
      </ol>
    </section>
  );
}

/**
 * 비대칭 한 장면 (레퍼런스: 일광 THE S · PREMIUM) — 왼쪽 세로로 긴 좁은 사진, 가운데 짧은 글, 오른쪽 아래 큰 영문.
 */
export function WdSplit({ img, en, kicker, title, children }: { img: string; en: string; kicker?: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="wds">
      <figure className="wds-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" />
      </figure>
      <div className="wds-text">
        {kicker && <p className="wd-kicker">{kicker}</p>}
        <h2>{title}</h2>
        {children && <div className="wds-body">{children}</div>}
      </div>
      <p className="wds-en" aria-hidden="true">
        {en}
      </p>
    </section>
  );
}

/**
 * 화면 가득한 사진 위 세로선 하나를 따라 계단식으로 놓인 단계 (레퍼런스: 일광 THE S · OVERVIEW)
 */
export function WdTimeline({ img, label, steps }: { img: string; label: string; steps: { title: string; en?: string; desc: string }[] }) {
  return (
    <section className="wdt" style={{ backgroundImage: `url(${img})` }}>
      <p className="wdt-label">{label}</p>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} style={{ ["--i" as string]: i }}>
            <span className="wdt-n">{String(i + 1).padStart(2, "0")}</span>
            <h4>{s.title}</h4>
            {s.en && <p className="wdt-en">{s.en}</p>}
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * 화면 가득한 사진 위 오른쪽 흰 카드 (레퍼런스: 일광 THE S · CONTACT)
 */
export function WdOverlay({ img, label, title, children }: { img: string; label: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="wdo" style={{ backgroundImage: `url(${img})` }}>
      <p className="wdo-label">{label}</p>
      <div className="wdo-card">
        <h3>{title}</h3>
        {children}
      </div>
    </section>
  );
}

/**
 * 끝 — 화면 끝까지 꽉 찬 사진 위에 흰 큰 제목 · 짧은 설명 · 버튼 두 개 (왼쪽 아래 정렬, 사진은 스크롤에 따라 천천히 흐름)
 */
export function WdCta({ eyebrow, title, desc, href, cta = "신청하기", secondary, img = "/media/doors/stage-perfect-sliding.jpg" }: { eyebrow: string; title: React.ReactNode; desc?: string; href: string; cta?: string; secondary?: { label: string; href: string }; img?: string }) {
  return (
    <section className="wd-cta">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="wd-cta-bg" src={img} alt="" loading="lazy" />
      <div className="wd-cta-in">
        <p className="wd-kicker">{eyebrow}</p>
        <h2>{title}</h2>
        {desc && <p className="wd-cta-desc">{desc}</p>}
        <div className="wd-cta-acts">
          <Link href={href} className="wd-btn wd-btn-solid">
            {cta} <span aria-hidden="true">→</span>
          </Link>
          {secondary && (
            <Link href={secondary.href} className="wd-btn wd-btn-line">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
