import Link from "next/link";
import DoorSketch from "./DoorSketch";
import { thumb } from "@/components/site/thumb";
import GCount from "@/components/g/GCount";
import { SubCta, SubLink } from "./SubBtn";
import CompareToggle from "./CompareToggle";

/**
 * 서브페이지 블록 — 10-29 v2 (홈 motoya 결). 모양은 app/(site)/sub-mo.css, 등장은 [data-rv](GReveal).
 *  버튼 규칙(10-29 PM): 서브 버튼은 밑줄 글자 링크 한 모양(./SubBtn SubCta · SubLink). 괄호 버튼은 푸터에만
 *  SubPhoto 둥근 넓은 사진(스크롤로 살짝 당겨짐) · SubSecHead 제목 + 설명 + 원 화살표 · SubStats 큰 숫자 칸(선이 그어짐)
 *  SubSplit 왼쪽 따라오는 제목 + 사진 | 오른쪽 글 · SubBox FAQ 같은 열고 닫는 줄 · SubCards 둥근 카드
 *  SubBand 흰 CTA(푸터도 흰 바탕으로 이어짐, 10-29 PM) · SubPager 좌우 반씩 이전 | 다음(흰 바탕 · 올리면 초록). 머리는 SubHead. 모두 .sub.sm 안에서.
 * 예전(편집 디자인) 블록: _assets/legacy-pages/v6/sub-1029.tsx.txt
 */

const note = (src: string) => (src.includes("/generated/") ? "AI 연출 이미지" : undefined);

/** 넓은 둥근 사진 — word 가 있으면 사진 위 왼쪽 아래에 큰 영문 */
export function SubPhoto({ src, alt = "", word }: { src: string; alt?: string; word?: string }) {
  return (
    <figure className="sm-photo" data-rv>
      <div className="sm-photo-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </div>
      {word && (
        <p className="sm-photo-w" aria-hidden="true">
          {word}
        </p>
      )}
      {note(src) && <figcaption className="sm-note">{note(src)}</figcaption>}
    </figure>
  );
}

/** 구간 제목 줄 — 왼쪽 제목, 가운데 작은 설명, 오른쪽 원 화살표 */
export function SubSecHead({ title, note, link }: { title: React.ReactNode; note?: string; link?: { href: string; label: string } }) {
  return (
    <div className="sm-sec-head" data-rv>
      <h2 className="mo-h2">{title}</h2>
      {note && <p className="sm-sec-note">{note}</p>}
      {link && (
        <SubLink href={link.href}>{link.label}</SubLink>
      )}
    </div>
  );
}

export function SubStats({ title, note, link, items }: { title: string; note?: string; link?: { href: string; label: string }; items: { label: string; value: string; unit?: string; sub?: string }[] }) {
  return (
    <section className="sm-sec sm-stats">
      <SubSecHead title={title} note={note} link={link} />
      <ul>
        {items.map((it, i) => (
          <li key={it.label} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <p className="sm-stat-l">
              <em>{String(i + 1).padStart(2, "0")}</em>
              {it.label}
            </p>
            <p className={`sm-stat-v${/[가-힣]/.test(it.value) ? " t" : ""}`}>
              {/^[1-9]\d*$/.test(it.value) ? <GCount to={Number(it.value)} ms={it.value.length > 2 ? 1800 : 1200} /> : it.value}
              {it.unit && <small>{it.unit}</small>}
            </p>
            {it.sub && <p className="sm-stat-s">{it.sub}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 왼쪽 제목(따라 내려옴) + 사진 | 오른쪽 글 · 열고 닫는 줄 */
export function SubSplit({ title, img, children }: { title: React.ReactNode; img?: string; children: React.ReactNode }) {
  return (
    <section className="sm-sec">
      <div className="sm-split">
        <div className="sm-split-l" data-rv>
          <h2 className="mo-h2">{title}</h2>
          {img && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(img)} alt="" loading="lazy" />
            </figure>
          )}
        </div>
        <div className="sm-split-r" data-rv style={{ ["--d" as string]: ".1s" }}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** 정보 줄 — FAQ 처럼 열고 닫음. 제목 + 문단은 닫힌 채로, 열쇠말 · 설명 줄(rows)은 처음부터 열어 둔다 */
export function SubBox({ title, rows, children }: { title: string; rows?: { k: string; v: React.ReactNode }[]; children?: React.ReactNode }) {
  return (
    <details className="sm-box" open={!!rows}>
      <summary>
        <h3>{title}</h3>
        <i className="sm-plus" aria-hidden="true" />
      </summary>
      {children && <div className="sm-box-body">{children}</div>}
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
}

export function SubCards({ title, link, items }: { title: string; link?: { href: string; label: string }; items: { img: string; title: string; sub?: string; href?: string; badge?: string; sketch?: string; cmp?: string }[] }) {
  return (
    <section className="sm-sec">
      <SubSecHead title={title} link={link} />
      <ul className="sm-cards">
        {items.map((it, i) => {
          const body = (
            <>
              <figure className={it.sketch ? "sm-sketch" : undefined}>
                {it.sketch ? (
                  <DoorSketch method={it.sketch} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                {!it.sketch && note(it.img) && <figcaption className="sm-note">{note(it.img)}</figcaption>}
                {it.href && (
                  <span className="mo-arrow sm-card-go" aria-hidden="true">
                    ›
                  </span>
                )}
              </figure>
              <p className="sm-card-k">{it.badge ?? String(i + 1).padStart(2, "0")}</p>
              <h3>{it.title}</h3>
              {it.sub && <p className="sm-card-s">{it.sub}</p>}
            </>
          );
          return (
            <li key={it.href ?? it.title} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.08}s` }} className={it.cmp ? "has-ctg" : undefined}>
              {it.href ? <Link href={it.href}>{body}</Link> : body}
              {it.cmp && <CompareToggle id={it.cmp} name={it.title} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** 페이지 끝 CTA — 흰 바탕(푸터 흰 바탕으로 이어짐): 괄호 라벨 · 큰 제목 · 설명 · 원 화살표, 오른쪽 둥근 사진 */
export function SubBand({ title, desc, img, cta }: { title: string; desc: string; img?: string; cta: { href: string; label: string }[] }) {
  return (
    <section className="sm-band">
      <div className="sm-band-l" data-rv>
        <p className="sm-band-k">
          <b aria-hidden="true">(</b>
          <span>
            Visit OPK — <em>Paju</em>
          </span>
          <b aria-hidden="true">)</b>
        </p>
        {/* 첫 쉼표에서 두 줄로 (10-29 PM) — 「이야기보다, / 한 번 열어 보는 게 빠릅니다」 */}
        <h2>
          {title.includes(", ") ? (
            <>
              {title.slice(0, title.indexOf(", ") + 1)}
              <br />
              {title.slice(title.indexOf(", ") + 2)}
            </>
          ) : (
            title
          )}
        </h2>
        <p className="sm-band-d">{desc}</p>
        <div className="sm-band-acts">
          {/* 서브 버튼 한 모양 = 밑줄 글자 링크 (10-29 PM) */}
          {cta.map((c, i) =>
            i === 0 ? (
              <SubCta key={c.href} href={c.href}>
                {c.label}
              </SubCta>
            ) : (
              <SubLink key={c.href} href={c.href}>
                {c.label}
              </SubLink>
            ),
          )}
        </div>
      </div>
      {img && (
        <figure className="sm-band-ph" data-rv style={{ ["--d" as string]: ".12s" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" loading="lazy" />
        </figure>
      )}
    </section>
  );
}

/** 같은 묶음의 다른 페이지로 — 좌우 반씩, 흰 바탕 위아래 선 · 올리면 그 반이 초록 */
export function SubPager({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav className="sm-pager" aria-label="같은 묶음 다른 페이지">
      {prev ? (
        <Link href={prev.href} className="prev">
          <svg viewBox="0 0 120 40" aria-hidden="true">
            <path d="M110 20H12M30 4 12 20l18 16" />
          </svg>
          <span>
            <small>Prev</small>
            {prev.label}
          </span>
        </Link>
      ) : (
        <i />
      )}
      {next ? (
        <Link href={next.href} className="next">
          <span>
            <small>Next</small>
            {next.label}
          </span>
          <svg viewBox="0 0 120 40" aria-hidden="true">
            <path d="M10 20h98M90 4l18 16-18 16" />
          </svg>
        </Link>
      ) : (
        <i />
      )}
    </nav>
  );
}
