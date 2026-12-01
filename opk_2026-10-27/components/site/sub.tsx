import Link from "next/link";
import DoorThumb from "@/components/c/DoorThumb";
import CompareToggle from "./CompareToggle";
import { SubLink } from "./SubBtn";
import SubHero from "@/components/c/SubHero";
import { thumb } from "@/components/site/thumb";

/**
 * 서브페이지 블록 — 천만문화재단 「천만장학금」(chunman.or.kr/scholarship) 구성 참고:
 *  SubPhoto 화면 끝까지 넓은 사진 · SubStats 큰 숫자 줄 · SubSplit 왼쪽 고정 제목 + 오른쪽 회색 정보 상자
 *  SubCards 사진 카드 줄 · SubBand 마지막 색 띠
 * 머리는 SubHead. 모두 .sub 안에서 쓴다.
 */

/** word가 있으면 홈 첫 화면처럼 사진 위 흰 띠에 큰 영문이 뚫려 있고 스크롤하면 띠가 빠진다 (SubHero) */
export function SubPhoto({ src, alt = "", word }: { src: string; alt?: string; word?: string }) {
  if (word) return <SubHero src={src} alt={alt} word={word} note={src.includes("/generated/") ? "AI 연출 이미지" : undefined} />;
  const portrait = /\/doors\/(pivot|swing)-\d\.jpg$/.test(src);
  return (
    <figure className={`sbx-photo${portrait ? " sbx-photo-portrait" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {src.includes("/generated/") && <figcaption className="sbx-image-note">AI 연출 이미지</figcaption>}
    </figure>
  );
}

/** 구간 머리 — 왼쪽 제목 + 아래 한 줄 설명, 오른쪽 이동 링크(연필 알약). 브랜드 · 쇼룸 · 문 상세 구간이 같이 쓴다 (c.css .sm-sec-head) */
export function SubSecHead({ title, note, link }: { title: React.ReactNode; note?: string; link?: { href: string; label: string } }) {
  return (
    <div className="sm-sec-head">
      <h2 className="mo-h2">{title}</h2>
      {note && <p className="sm-sec-note">{note}</p>}
      {link && <SubLink href={link.href}>{link.label}</SubLink>}
    </div>
  );
}

export function SubStats({ id, title, note, link, items }: { id?: string; title: string; note?: string; link?: { href: string; label: string }; items: { label: string; value: string; unit?: string; sub?: string }[] }) {
  return (
    <section id={id} className="sbx-stats">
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

export function SubSplit({ id, title, img, children }: { id?: string; title: React.ReactNode; img?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="sbx-split">
      <div className="sbx-split-l">
        <h2>{title}</h2>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" />
        )}
      </div>
      <div className="sbx-split-r">{children}</div>
    </section>
  );
}

/** 회색 정보 상자 — 제목 + 문단, 또는 제목 + 왼쪽 굵은 열쇠말 · 오른쪽 설명 줄 */
export function SubBox({ title, rows, children, fold }: { title: string; rows?: { k: string; v: React.ReactNode }[]; children?: React.ReactNode; fold?: "open" | "closed" }) {
  // fold: 제목을 누르면 열고 닫는 상자(+ / −) — 문 방식 상세의 「이런 문입니다(접힘) · 맞춤 옵션(펼침)」 (11/06, 10-29 v2 배포본과 같게)
  if (fold)
    return (
      <details className="sbx-box sbx-fold" open={fold === "open"}>
        <summary>
          <h3>{title}</h3>
          <i aria-hidden="true" />
        </summary>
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
      </details>
    );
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

export function SubCards({ id, title, link, items }: { id?: string; title: string; link?: { href: string; label: string }; items: { img: string; title: string; sub?: string; href?: string; badge?: string; sketch?: string; cmp?: string }[] }) {
  return (
    <section id={id} className="sbx-cards">
      <div className="sbx-head">
        <h2>{title}</h2>
        {link && (
          <Link href={link.href} className="sbx-more">
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <ul>
        {items.map((it) => {
          const body = (
            <>
              {it.sketch ? (
                <DoorThumb slug={it.sketch} img={it.img}>
                  {it.badge && <span className="sbx-badge">{it.badge}</span>}
                </DoorThumb>
              ) : (
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                  {it.badge && <span className="sbx-badge">{it.badge}</span>}
                  {it.img.includes("/generated/") && <figcaption className="sbx-image-note">AI 연출 이미지</figcaption>}
                </figure>
              )}
              <h3>{it.title}</h3>
              {it.sub && <p>{it.sub}</p>}
            </>
          );
          // cmp: 「+ 비교」(디자인 비교함) — 카드 링크와 겹치지 않게 링크 밖 형제로
          return (
            <li key={it.title} className={it.cmp ? "has-ctg" : undefined}>
              {it.cmp && <CompareToggle id={it.cmp} name={it.title} />}
              {it.href ? <Link href={it.href}>{body}</Link> : body}
            </li>
          );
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
              {c.label}
            </Link>
          ))}
        </div>
      </div>
      {img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="" />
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
