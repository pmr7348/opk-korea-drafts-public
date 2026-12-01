import Link from "next/link";
import DoorSketch from "./DoorSketch";
import { thumb } from "@/components/site/thumb";

/**
 * 서브페이지 블록 — 메인 컨셉(2026-11-03 v2, 홈과 같은 말투). 구성은 그대로:
 *  SubPhoto 넓은 둥근 사진 · SubStats 큰 숫자 줄 · SubSplit 왼쪽 고정 제목 + 오른쪽 정보 줄
 *  SubCards 사진 카드 줄 · SubBand 마지막 먹색 띠. 섹션 번호 「o」 01 · 02 … 는 CSS counter (sub-st.css)
 * 머리는 SubHead. 모두 .sub 안에서 쓴다. 사진은 제 색 그대로(예전 추적 카메라 TrackTile 은 쓰지 않음).
 */
const n2 = (v: number) => String(v).padStart(2, "0");

/** 넓은 둥근 사진 한 장 (word 는 예전 카메라 이름표 — 지금은 쓰지 않음) */
export function SubPhoto({ src, alt = "" }: { src: string; alt?: string; word?: string }) {
  return (
    <figure className="sbx-photo sbx-cam">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {src.includes("/generated/") && <span className="sbx-image-note">AI 연출 이미지</span>}
    </figure>
  );
}

export function SubStats({ title, note, link, items }: { title: string; note?: string; link?: { href: string; label: string }; items: { label: string; value: string; unit?: string; sub?: string }[] }) {
  return (
    <section className="sbx-stats">
      <div className="sbx-head">
        <div>
          <h2>{title}</h2>
          {note && <p className="sbx-note">{note}</p>}
        </div>
        {link && (
          <Link href={link.href} className="sbx-more">
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <ul>
        {items.map((it) => (
          <li key={it.label}>
            <p className="l">{it.label}</p>
            <p className={`v${/[가-힣]/.test(it.value) ? " v-text" : ""}`}>
              {it.value}
              {it.unit && <small>{it.unit}</small>}
            </p>
            {it.sub && <p className="s">{it.sub}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SubSplit({ title, img, children }: { title: React.ReactNode; img?: string; children: React.ReactNode }) {
  return (
    <section className="sbx-split">
      <div className="sbx-split-l">
        <h2>{title}</h2>
        {img && (
          <figure className="sbx-split-cam">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(img)} alt="" loading="lazy" decoding="async" />
          </figure>
        )}
      </div>
      <div className="sbx-split-r">{children}</div>
    </section>
  );
}

/** 회색 정보 상자 — 제목 + 문단, 또는 제목 + 왼쪽 굵은 열쇠말 · 오른쪽 설명 줄 */
export function SubBox({ title, rows, children }: { title: string; rows?: { k: string; v: React.ReactNode }[]; children?: React.ReactNode }) {
  return (
    <div className="sbx-box">
      <h3>{title}</h3>
      {children && <div className="sbx-box-body">{children}</div>}
      {rows && (
        <dl>
          {rows.map((r) => (
            <div key={r.k}>
              <dt>{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function SubCards({ title, link, items }: { title: string; link?: { href: string; label: string }; items: { img: string; title: string; sub?: string; href?: string; badge?: string; sketch?: string }[] }) {
  return (
    <section className="sbx-cards">
      <div className="sbx-head">
        <h2>{title}</h2>
        {link && (
          <Link href={link.href} className="sbx-more">
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <ul>
        {items.map((it, i) => {
          const body = (
            <>
              <figure className={it.sketch ? "door-sketch-card" : "sbx-card-cam"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {it.sketch ? <DoorSketch method={it.sketch} /> : <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />}
                {!it.sketch && <span className="sbx-card-n">{n2(i + 1)}</span>}
                {it.badge && <span className="sbx-badge">{it.badge}</span>}
                {!it.sketch && it.img.includes("/generated/") && <figcaption className="sbx-image-note">AI 연출 이미지</figcaption>}
              </figure>
              <h3>{it.title}</h3>
              {it.sub && <p>{it.sub}</p>}
            </>
          );
          return <li key={it.title}>{it.href ? <Link href={it.href}>{body}</Link> : body}</li>;
        })}
      </ul>
    </section>
  );
}

export function SubBand({ title, desc, img, cta }: { title: string; desc: string; img?: string; cta: { href: string; label: string }[] }) {
  return (
    <section className="sbx-band">
      <div>
        <h2>{title}</h2>
        <p>{desc}</p>
        <div className="sbx-band-acts">
          {cta.map((c, i) => (
            <Link key={c.href} href={c.href} className={i === 0 ? "sbx-btn" : "sbx-btn line"}>
              {c.label} <span aria-hidden="true">{i === 0 ? "↗" : "→"}</span>
            </Link>
          ))}
        </div>
      </div>
      {img && (
        <figure className="sbx-band-cam">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" loading="lazy" decoding="async" />
        </figure>
      )}
    </section>
  );
}

/** 같은 묶음의 다른 페이지로 — 페이지 끝 이전 · 다음 */
export function SubPager({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav className="sbx-pager" aria-label="브랜드 다른 페이지">
      {prev ? (
        <Link href={prev.href}>
          <span>이전</span>
          {prev.label}
        </Link>
      ) : (
        <i />
      )}
      {next && (
        <Link href={next.href} className="next">
          <span>다음</span>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
