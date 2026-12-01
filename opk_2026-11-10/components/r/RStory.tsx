import Link from "next/link";

/**
 * 11-16: 30년 세 칸을 단순하게 — 예전 RHistory 아래 세 칸(화면 꽉 찬 검은 띠 · 사진 위 글 · 올리면 사진/제목 바뀜)을
 * 흰 바탕 안 세 장의 카드로 줄임. 사진(가로형) 아래 작은 영문 표지 + 한국어 제목 + 한 줄. 화면에 들어오면 차례로 올라옴(data-rv).
 * 홈에서 「8 ways to open」 다음에 둔다.
 */
export type StoryCard = { en: string; title: string; text: string; img?: string; link?: { href: string; label: string } };

export default function RStory({ kicker, cards }: { kicker: string; cards: StoryCard[] }) {
  return (
    <section className={`rst${cards.some((c) => c.img) ? "" : " rst-text"}`} aria-label={kicker}>
      <p className="rst-kicker">{kicker}</p>
      <ul className="rst-cards" data-rv data-rv-at="0.15">
        {cards.map((c, k) => (
          <li key={c.title} style={{ "--k": k } as React.CSSProperties}>
            {/* 11-16 b: 사진 없이 글만 (img 를 주면 사진도) */}
            {c.img && (
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" loading="lazy" />
                <span className="rh-staged">AI 연출 이미지</span>
              </figure>
            )}
            <small>{c.en}</small>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {/* 11-16: 이어지는 서브페이지로 */}
            {c.link && (
              <Link href={c.link.href} className="rst-link">
                {c.link.label}
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
