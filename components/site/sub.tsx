import Link from "next/link";
import CompareToggle from "@/components/c/CompareToggle";
import CardMotion from "@/components/c/CardMotion";
import { DayEveImg, DayEveToggle } from "@/components/c/DayEve";
import { eveningOf } from "@/content/evening";
import DoorSketch from "./DoorSketch";
import SubHero from "@/components/c/SubHero";
import { thumb } from "@/components/site/thumb";
import Btn from "@/components/r/Btn";
import GCount from "@/components/g/GCount";
import GTitle from "@/components/g/GTitle";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "seed-design/ui/accordion";

/**
 * 서브페이지 블록 v3 (2026-10-28, nice.co.kr 결) — 홈과 같은 4칸 격자(.g4)에 맞춘다. 모양은 app/(site)/sub-g.css
 *  SubPhoto 넓어지는 사진 · SubStats 칸마다 숫자 · SubSplit 왼쪽 1~2칸 제목 | 오른쪽 3~4칸 내용 · SubBox 열고 닫는 줄
 *  SubCards 칸마다 카드 · SubBand 끝 사진 판 · SubPager 이전 | 다음 두 칸. 머리는 SubHead. 모두 .sub 안에서 쓴다.
 * v2(Mars) 버전: _assets/legacy-pages/v3/sub-v2.tsx.txt
 */

const note = (src: string) => (/\/(generated|chron|editorial|start|guide|care)\//.test(src) ? "AI 연출 이미지" : undefined); // 11-23: 기획에서 가져온 연출(생성) 사진 폴더도

/** word가 있으면 격자 2~3칸 상자에서 화면 끝까지 넓어지는 사진(SubHero), 없으면 1~4칸 넓이 사진 */
export function SubPhoto({ src, alt = "", word }: { src: string; alt?: string; word?: string }) {
  if (word) return <SubHero src={src} alt={alt} word={word} note={note(src)} />;
  return (
    <figure className="sg-photo" data-rv>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {note(src) && <figcaption className="sg-note">{note(src)}</figcaption>}
    </figure>
  );
}

/** 구간 제목 줄 — 왼쪽 1~2칸 큰 제목, 3칸 작은 설명, 4칸 오른쪽 버튼 */
export function SubSecHead({ title, note, link, extra }: { title: React.ReactNode; note?: string; link?: { href: string; label: string }; extra?: React.ReactNode }) {
  return (
    <div className="g4 sg-sec-head">
      <GTitle>{title}</GTitle>
      {note && <p className="sg-sec-note">{note}</p>}
      {(link || extra) && (
        <div className="sg-sec-link">
          {extra}
          {link && <Btn href={link.href}>{link.label}</Btn>}
        </div>
      )}
    </div>
  );
}

export function SubStats({ title, note, link, items }: { title: string; note?: string; link?: { href: string; label: string }; items: { label: string; value: string; unit?: string; sub?: string }[] }) {
  return (
    <section className="sg-sec sg-stats">
      <SubSecHead title={title} note={note} link={link} />
      <ul className="g4">
        {items.map((it, i) => (
          <li key={it.label} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <p className="sg-stat-l">{it.label}</p>
            <p className={`sg-stat-v${/[가-힣]/.test(it.value) ? " t" : ""}`}>
              {/^[1-9]\d*$/.test(it.value) ? <GCount to={Number(it.value)} ms={it.value.length > 2 ? 1800 : 1200} /> : it.value}
              {it.unit && <small>{it.unit}</small>}
            </p>
            {it.sub && <p className="sg-stat-s">{it.sub}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 왼쪽 1~2칸 제목(따라 내려옴) + 1칸 세로 사진 | 오른쪽 3~4칸 글 · 열고 닫는 줄 */
export function SubSplit({ title, img, children }: { title: React.ReactNode; img?: string; children: React.ReactNode }) {
  return (
    <section className="sg-sec">
      <div className="g4 sg-split">
        <div className="sg-split-l">
          <GTitle>{title}</GTitle>
          {img && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(img)} alt="" loading="lazy" />
            </figure>
          )}
        </div>
        <div className="sg-split-r">{children}</div>
      </div>
    </section>
  );
}

/**
 * 정보 줄 — 제목 + 문단은 닫힌 채로, 열쇠말 · 설명 줄(rows)은 처음부터 열어 둔다.
 * 열면 dt(3칸) | dd(4칸)로 격자 칸에 맞춰 놓인다.
 */
export function SubBox({ title, rows, children }: { title: string; rows?: { k: string; v: React.ReactNode }[]; children?: React.ReactNode }) {
  // 11-23: SEED Accordion(버튼 · aria-expanded · 키보드) 위에 OPK 모양(+/− · 4칸 격자 dt|dd) — opk-components.css 「정보 줄」
  return (
    <Accordion className="sg-box" defaultValues={rows ? ["v"] : []}>
      <AccordionItem value="v">
        <AccordionTrigger title={title} headingLevel={3} suffixIcon={<i className="sg-box-pm" aria-hidden="true" />} />
        <AccordionContent>
          {children && <div className="sg-box-body">{children}</div>}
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
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function SubCards({ title, link, items, mobileOne }: { title: string; link?: { href: string; label: string }; /** 11-25: 폰에서 한 줄에 하나씩 크게(사진 속 내용이 작아 안 보일 때) */ mobileOne?: boolean; items: { img: string; title: string; sub?: string; href?: string; badge?: string; sketch?: string; cmp?: string; motion?: string; motionName?: string }[] }) {
  // 11-24: 문 디자인 카드(3D 영상이 있고 저녁 사진이 있는 것)면 구간 머리에 아침 / 저녁
  const dayEve = items.some((it) => it.motion && !it.sketch && eveningOf(it.img));
  return (
    <section className="sg-sec">
      <SubSecHead title={title} link={link} extra={dayEve ? <DayEveToggle /> : undefined} />
      <ul className={`g4 sg-cards${mobileOne ? " sg-cards-one" : ""}`}>
        {items.map((it, i) => {
          const body = (
            <>
              <figure className={it.sketch ? "door-sketch-card" : undefined}>
                {it.sketch ? <DoorSketch method={it.sketch} /> : dayEve ? (
                  <DayEveImg src={it.img} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                {/* 11-27: 링크 안에서는 표시를 화면 읽기에서 숨기고 이름 끝에 붙임 — 카드 이름이 「AI 연출 이미지」로 시작하던 것(a11y-issues-1126) */}
                {!it.sketch && note(it.img) && <figcaption className="sg-note" aria-hidden={it.href ? true : undefined}>{note(it.img)}</figcaption>}
                {!it.sketch && it.motion && <CardMotion method={it.motion} methodName={it.motionName} />}
              </figure>
              <p className="sg-card-k">
                <span>{it.badge ?? String(i + 1).padStart(2, "0")}</span>
                {it.href && (
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M2 8h12M9 3l5 5-5 5" />
                  </svg>
                )}
              </p>
              <h3>{it.title}</h3>
              {it.sub && <p className="sg-card-s">{it.sub}</p>}
              {it.href && !it.sketch && note(it.img) && <span className="sr-only">, 사진은 {note(it.img)}</span>}
            </>
          );
          return (
            <li key={`${it.href ?? it.title}-${i}`} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.08}s` }}>
              {it.href ? <Link href={it.href}>{body}</Link> : body}
              {it.cmp && <CompareToggle id={it.cmp} name={it.title} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** 페이지 끝 — 홈 슬라이드처럼 어두운 사진 판(왼쪽 끝 ~ 4칸 끝): 큰 제목 2~4칸, 설명 · 버튼 3~4칸 */
export function SubBand({ title, desc, img, cta }: { title: string; desc: string; img?: string; cta: { href: string; label: string }[] }) {
  return (
    <section className="sg-band">
      <div className="sg-band-pane">
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" loading="lazy" />
        )}
        <div className="g4 sg-band-txt">
          <p className="sg-band-k">VISIT OPK</p>
          <GTitle>{title}</GTitle>
          <div className="sg-band-r">
            <p>{desc}</p>
            <div className="sg-band-acts">
              {cta.map((c, i) => (
                <Btn key={c.href} href={c.href} look={i === 0 ? "fill" : "light"}>
                  {c.label}
                </Btn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 같은 묶음의 다른 페이지로 — 이전(1~2칸) | 다음(3~4칸) */
export function SubPager({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav className="g4 sg-pager" aria-label="같은 묶음 다른 페이지">
      {prev ? (
        <Link href={prev.href} className="prev">
          <span>← 이전</span>
          {prev.label}
        </Link>
      ) : (
        <i />
      )}
      {next && (
        <Link href={next.href} className="next">
          <span>다음 →</span>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
