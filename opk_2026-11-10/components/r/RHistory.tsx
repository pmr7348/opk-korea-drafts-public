import Link from "next/link";
import Btn from "./Btn";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 30년 이야기 (센트레빌 아스테리움 「거제가 처음 만나는 하이엔드」 + 일광 THE S HISTORY 세 칸 참고)
 * ① 화면에 고정된 큰 사진이 천천히 작아지고, 가운데 큰 문장이 낱말마다 흐림 → 또렷하게 (스크롤 --p, 낱말 순서 --i)
 * ② 화면 끝까지 세 칸 — 칸마다 사진 · 큰 영문 대문자 · 짧은 한국어. 들어오면 칸이 차례로 올라온다.
 */
export type HistoryCol = { en: string[]; ko: string; img: string; hover?: string; koTitle?: string[] };

/** 11-16 video: USM 「Authentic Swiss design」 처럼 — 흰 바탕 위 제목 · 설명 · 글 링크, 그 아래 화면 폭 영상 (고정 · 낱말 흐림 연출 대신) */
export default function RHistory({ img, kicker, words, cols, link, video, desc, more, part = "all" }: { img: string; kicker: string; words: string[][]; cols: HistoryCol[]; link?: { href: string; label: string }; video?: string; desc?: string; more?: { href: string; label: string }; part?: "all" | "intro" | "cols" }) {
  // 11-16 part: intro = 위(영상 · 문장)만, cols = 세 칸만 (엔터프라이즈에서 세 칸을 「걸어온 길」 위로 옮김)
  const showIntro = part !== "cols";
  const showCols = part !== "intro";
  const total = words.flat().length;
  let n = 0;
  return (
    <section className={`rhs${video ? " rhs-video" : ""}${part === "cols" ? " rhs-colsonly" : ""}`} aria-label="OPK 30년">
      {!showIntro ? null : video ? (
        <div className="rhs-v">
          <div className="rhs-v-txt" data-rv>
            <p className="rhs-kicker">{kicker}</p>
            <h2>{words.map((l) => l.join(" ")).join(" ")}</h2>
            {desc && <p className="rhs-v-desc">{desc}</p>}
            {more && (
              <Link href={more.href} className="rst-link">
                {more.label}
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </Link>
            )}
          </div>
          <video className="rhs-v-media" src={video} poster={img} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        </div>
      ) : (
      <div className="rhs-pin" data-sp>
        <div className="rhs-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" loading="lazy" />
          <div className="rhs-copy">
            <p className="rhs-kicker">{kicker}</p>
            <h2 className="rhs-h" data-rv aria-label={words.map((l) => l.join(" ")).join(" ")}>
              {words.map((line, li) => (
                <span key={li} className="rhs-line" aria-hidden="true">
                  {line.map((w) => (
                    <span key={w + n} className="rhs-w" style={{ "--i": (n++ / total).toFixed(3) } as React.CSSProperties}>
                      {w}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
      )}
      {showCols && (
      <div className="rhs-cols" data-rv data-rv-at="0.04">
        {cols.map((c, k) => (
          <div key={c.ko} className="rhs-col" style={{ "--k": k } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.img} alt="" loading="lazy" />
            {/* 11-10: 올리면 다른 사진으로 */}
            {c.hover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.hover} alt="" loading="lazy" className="rhs-col-hover" />
            )}
            <div className="rhs-col-t">
              {/* 11-10: 평소 영문 제목 → 올리면 한국어 제목 */}
              <h3 className={c.koTitle ? "rhs-swap" : undefined}>
                <span className="rhs-en">
                  {c.en.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </span>
                {c.koTitle && (
                  <span className="rhs-ko" aria-hidden="true">
                    {c.koTitle.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </span>
                )}
              </h3>
              <p>{c.ko}</p>
            </div>
            <AiBadge className="rh-staged" />
          </div>
        ))}
      </div>
      )}
      {link && (
        <div className="rhs-more">
          <Btn href={link.href}>{link.label}</Btn>
        </div>
      )}
    </section>
  );
}
