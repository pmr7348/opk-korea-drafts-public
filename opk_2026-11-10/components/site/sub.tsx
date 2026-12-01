import Link from "next/link";
import DoorSketch from "./DoorSketch";
import SubHero from "@/components/c/SubHero";
import { thumb } from "@/components/site/thumb";
import Btn from "@/components/r/Btn";
import GCount from "@/components/g/GCount";
import CompareToggle from "./CompareToggle";
import RShowroom from "@/components/r/RShowroom";
import { showroom } from "@/content/site";
import "@/app/(site)/home-r.css";

/**
 * 서브페이지 블록 — 천만문화재단 「천만장학금」(chunman.or.kr/scholarship) 구성 참고:
 *  SubPhoto 화면 끝까지 넓은 사진 · SubStats 큰 숫자 줄 · SubSplit 왼쪽 고정 제목 + 오른쪽 정보 줄
 *  SubCards 사진 카드 줄 · SubBand 마지막 띠
 * 머리는 SubHead. 모두 .sub 안에서 쓴다.
 * 10-28: 홈 디자인 언어로 다시 — 버튼은 Btn, 마지막 띠는 홈 「오시는 길」처럼 어두운 사진 위 넓은 흰 상자, 모양은 r-base.css
 * 11-06: 시안 13 서브 개편 이식 — SubSecHead(구간 제목 줄) · SubCards cmp(「+ 비교」) · SubStats 숫자 카운트업 · SubBox 열고 닫기 ·
 *        SubBand 제목 첫 「, 」 줄바꿈. 모양은 이 시안 그대로(sbx-* · sbr-* · .btn2), 새 규칙은 sub-port.css
 */

const note = (src: string) => (src.includes("/generated/") ? "AI 연출 이미지" : undefined);

/** word가 있으면 홈 첫 화면처럼 액자 사진이 스크롤로 화면 끝까지 넓어진다 (SubHero) */
export function SubPhoto({ src, alt = "", word }: { src: string; alt?: string; word?: string }) {
  if (word) return <SubHero src={src} alt={alt} word={word} note={note(src)} />;
  const portrait = /\/doors\/(pivot|swing)-\d\.jpg$/.test(src);
  return (
    <figure className={`sbx-photo${portrait ? " sbx-photo-portrait" : ""}`} data-rv>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {note(src) && <figcaption className="sbx-image-note">{note(src)}</figcaption>}
    </figure>
  );
}

/** 구간 제목 줄 — 왼쪽 제목 + 작은 설명, 오른쪽 선 알약 버튼 (예전 .sbx-head 와 같은 결) */
export function SubSecHead({ title, note, link }: { title: React.ReactNode; note?: string; link?: { href: string; label: string } }) {
  return (
    <div className="sbx-head px-head" data-rv>
      <div>
        <h2 className="sx-title">{title}</h2>
        {note && <p className="sbx-note">{note}</p>}
      </div>
      {link && <Btn href={link.href}>{link.label}</Btn>}
    </div>
  );
}

export function SubStats({ title, note, link, items }: { title: string; note?: string; link?: { href: string; label: string }; items: { label: string; value: string; unit?: string; sub?: string }[] }) {
  return (
    <section className="sbx-stats sx-band">
      <SubSecHead title={title} note={note} link={link} />
      <ul style={{ ["--n" as string]: Math.min(items.length, 4) }} data-rv className="sx-stagger">
        {items.map((it) => (
          <li key={it.label}>
            <p className="l">{it.label}</p>
            <p className={`v${/[가-힣]/.test(it.value) ? " v-text" : ""}`}>
              {/^[1-9]\d*$/.test(it.value) ? <GCount to={Number(it.value)} ms={it.value.length > 2 ? 1800 : 1200} /> : it.value}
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
    <section className="sbx-split" data-rv>
      <div className="sbx-split-l">
        <h2>{title}</h2>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" loading="lazy" />
        )}
      </div>
      <div className="sbx-split-r">{children}</div>
    </section>
  );
}

/** 정보 줄 — 제목 + 문단은 닫힌 채로(눌러서 열기), 열쇠말 · 설명 줄(rows)은 처음부터 열어 둔다 (11-06 이식) */
export function SubBox({ title, rows, children }: { title: string; rows?: { k: string; v: React.ReactNode }[]; children?: React.ReactNode }) {
  return (
    <details className="sbx-box px-box" open={!!rows}>
      <summary>
        <h3>{title}</h3>
        <i className="px-plus" aria-hidden="true" />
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
}

export function SubCards({ title, note: secNote, link, items }: { title: string; note?: string; link?: { href: string; label: string }; items: { img: string; title: string; sub?: string; href?: string; badge?: string; sketch?: string; cmp?: string }[] }) {
  return (
    <section className="sbx-cards">
      <SubSecHead title={title} note={secNote} link={link} />
      <ul data-rv className="sx-stagger">
        {items.map((it, n) => {
          const body = (
            <>
              <figure className={it.sketch ? "door-sketch-card" : undefined}>
                {it.sketch ? <DoorSketch method={it.sketch} /> : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb(it.img)} alt="" loading="lazy" decoding="async" />
                )}
                {it.badge && <span className="sbx-badge">{it.badge}</span>}
                {!it.sketch && note(it.img) && <figcaption className="sbx-image-note">{note(it.img)}</figcaption>}
              </figure>
              <span className="sx-no">{String(n + 1).padStart(2, "0")}</span>
              <h3>{it.title}</h3>
              {it.sub && <p>{it.sub}</p>}
            </>
          );
          return (
            <li key={it.href ?? it.title} className={it.cmp ? "has-ctg" : undefined}>
              {it.href ? <Link href={it.href}>{body}</Link> : body}
              {it.cmp && <CompareToggle id={it.cmp} name={it.sub ? `${it.title} ${it.sub}` : it.title} />}{/* 13 #11: 같은 이름 카드가 여러 장이라 방식까지 읽히게 */}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** 페이지 끝 — 11-10: 모든 서브페이지에서 메인과 똑같은 쇼룸 구간(큰 로고 · SHOWROOM · 두 칸 · 오시는 길). 예전 props 는 받기만 하고 쓰지 않음 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function SubBand(_props: { title: string; desc: string; img?: string; cta: { href: string; label: string }[] }) {
  return (
    <div className="sub-rw">
      <RShowroom
        left={["오픈하면 직접 밀어 보세요", "상담을 신청하면 오픈 일정을 먼저 알려 드려요."]} /* 11-19 A: 아직 열지 않은 쇼룸 — 명령형 대신 「오픈하면」 */
        big={["OPK", "SHOWROOM"]}
        right={["8가지 문을 실제 크기로", "오픈하면 방식과 유리, 손잡이 샘플을 한곳에서 볼 수 있어요."]}
        img="/media/generated/gallery-wide.webp"
        info={showroom}
      />
    </div>
  );
}

/** 같은 묶음의 다른 페이지로 — 페이지 끝 이전 · 다음 */
export function SubPager({ prev, next }: { prev?: { href: string; label: string }; next?: { href: string; label: string } }) {
  return (
    <nav className="sbx-pager" aria-label="같은 묶음 다른 페이지">
      {prev ? (
        <Link href={prev.href}>
          <svg className="sx-arrow" viewBox="0 0 64 16" aria-hidden="true"><path d="M63 8H1M9 1L1 8l8 7" /></svg>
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
          <svg className="sx-arrow" viewBox="0 0 64 16" aria-hidden="true"><path d="M1 8h62M55 1l8 7-8 7" /></svg>
        </Link>
      )}
    </nav>
  );
}
