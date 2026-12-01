import { mix } from "@/components/e/Mix";

/**
 * 서브페이지 첫 사진 — v4 (홈 「Quiet *by* design」 영상 판과 같은 문법): 화면 가득 사진이 가운데서 열리며 나타나고,
 * 아래에 아주 큰 영문 이름(반전 글자, 마지막 단어 세리프 이탤릭). 사진은 스크롤보다 조금 늦게(GParallax).
 * v3(2~3칸 상자 → 화면 가득) 버전: _assets/legacy-pages/v4/SubHero-v3.tsx.txt
 */
export default function SubHero({ src, alt, word, note }: { src: string; alt: string; word: string; note?: string }) {
  const w = word.split(" ");
  const line = w.length > 1 ? `${w.slice(0, -1).join(" ")} *${w[w.length - 1]}*` : `*${word}*`;
  return (
    <figure className="se-film" data-rv>
      <div className="se-film-in" data-speed="0.08">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </div>
      <p className="se-film-t" aria-hidden="true">
        {mix(line)}
      </p>
      <figcaption className="e-cap se-film-c">
        Fig. 00 — {word}
        {note && ` · ${note}`}
      </figcaption>
    </figure>
  );
}
