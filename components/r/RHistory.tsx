import Btn from "./Btn";

/**
 * 30년 이야기 (센트레빌 아스테리움 「거제가 처음 만나는 하이엔드」 + 일광 THE S HISTORY 세 칸 참고)
 * ① 화면에 고정된 큰 사진이 천천히 작아지고, 가운데 큰 문장이 낱말마다 흐림 → 또렷하게 (스크롤 --p, 낱말 순서 --i)
 * ② 화면 끝까지 세 칸 — 칸마다 사진 · 큰 영문 대문자 · 짧은 한국어. 들어오면 칸이 차례로 올라온다.
 */
export type HistoryCol = { en: string[]; ko: string; img: string };

export default function RHistory({ img, kicker, words, cols, link }: { img: string; kicker: string; words: string[][]; cols: HistoryCol[]; link: { href: string; label: string } }) {
  const total = words.flat().length;
  let n = 0;
  return (
    <section className="rhs" aria-label="OPK 30년">
      <div className="rhs-pin" data-sp>
        <div className="rhs-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" loading="lazy" />
          <div className="rhs-copy">
            <p className="rhs-kicker">{kicker}</p>
            <h2 aria-label={words.map((l) => l.join(" ")).join(" ")}>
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
      <div className="rhs-cols" data-rv>
        {cols.map((c, k) => (
          <div key={c.ko} className="rhs-col" style={{ "--k": k } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.img} alt="" loading="lazy" />
            <div className="rhs-col-t">
              <h3>
                {c.en.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </h3>
              <p>{c.ko}</p>
            </div>
            <span className="rh-staged">연출 이미지</span>
          </div>
        ))}
      </div>
      <div className="rhs-more">
        <Btn href={link.href}>{link.label}</Btn>
      </div>
    </section>
  );
}
