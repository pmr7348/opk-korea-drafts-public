import Link from "next/link";

/**
 * 세 갈래 안내 (천만문화재단 메인 「Young & Possibility …」 3칸 참고) — 화면 끝까지 세 칸, 칸 사이 세로선,
 * 위에 두 줄 영문 제목 + 한국어 한 줄, 아래쪽에 둥근 버튼들. 마우스를 올리면 칸 안쪽에 사진이 차오르고 글자 · 버튼이 흰색으로.
 */
export type PathCol = { en: [string, string]; ko: string; img?: string; links: { href: string; label: string }[] };

export default function Paths({ cols }: { cols: PathCol[] }) {
  return (
    <section className="pth" aria-label="더 둘러보기">
      {cols.map((c) => (
        <div key={c.en.join(" ")} className="pth-col">
          {c.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="pth-bg" src={c.img} alt="" loading="lazy" aria-hidden="true" />
          )}
          <h2>
            {c.en[0]}
            <br />
            {c.en[1]}
          </h2>
          <p>{c.ko}</p>
          <div className="pth-links">
            {c.links.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="pth-btn">
                {l.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
