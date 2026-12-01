import Link from "next/link";
import DoorPlan from "@/components/gk/site/DoorPlan";
import DoorMotion from "@/components/gk/site/DoorMotion";
import { MOTION } from "@/content/gk/motion";
import Btn from "./Btn";
import DragX from "@/components/gk/g/DragX";

/**
 * 여는 방식 8가지 (센트레빌 아스테리움 「PREMIUM LIFE 8」 참고)
 * 처음엔 흐린 흑백 세로 카드들이 앞뒤 · 위아래로 흩어져 있고, 가운데 큰 글자도 낱자로 흩어져 있다.
 * 스크롤(--p)하면 카드가 한 줄로 모이며 또렷해지고 색이 돌아오고, 글자는 「8 WAYS TO OPEN」으로 맞춰진다.
 * 스크롤 연출은 글자 + 카드 묶음까지(화면 세로 가운데), 아래 설명 · 버튼은 그냥 이어진다. 카드를 눌러 방식 페이지로. 좁은 화면에서는 흩어짐 없이 옆으로 넘기는 줄.
 */
/** kw: 있으면 이름 아래에 영문(en) 대신 한국어 키워드 한 줄 (11-16, 방식 카드) */
export type MethodCard = { slug: string; name: string; en: string; kw?: string; how: string; img: string; hover?: string; href: string; plan?: string };

/** 카드마다 흩어진 자리 (화면 비율 · 깊이) — 매번 같은 모양이 되도록 고정값 */
const SCATTER = [
  [-6, -24, 0.7], [-2, 18, 1.15], [4, -30, 0.85], [-3, 26, 1.25], [3, -16, 0.75], [6, 30, 1.1], [-4, -26, 0.9], [2, 20, 1.2],
] as const;

export default function RMethods({ cards, word, title, desc, more, swipe = false }: { cards: MethodCard[]; word: string; title: string; desc: string; more: { href: string; label: string }; swipe?: boolean }) {
  const letters = Array.from(word);
  // 11-17: swipe — 카드를 콘텐츠 폭 안에서 좌/우로 끌어 넘김 (엔터프라이즈). 홈은 그대로 한 줄 8칸
  const Wrap = ({ children }: { children: React.ReactNode }) => (swipe ? <DragX className="rm-cards-x" hint="옆으로 끌어서 넘겨 보세요">{children}</DragX> : <>{children}</>);
  return (
    <>
    <section className="rm" data-sp data-tail={85} aria-label={title}>
      <div className="rm-stage" data-rv>
        {/* 스크롤로 움직이는 묶음 — 큰 글자 + 카드 줄, 화면 세로 가운데 */}
        <div className="rm-group">
        <p className="rm-word" aria-hidden="true">
          {letters.map((ch, k) => (
            <span key={k} style={{ "--dx": `${((k * 37) % 11) - 5}`, "--dy": `${((k * 53) % 9) - 4}`, "--r": `${((k * 29) % 13) - 6}` } as React.CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <Wrap>
        <ol className="rm-cards">
          {cards.map((c, k) => {
            const [ox, oy, oz] = SCATTER[k % SCATTER.length];
            // --ob: 흩어졌을 때 흐림 정도 — 깊이(크기)가 1에서 멀수록 더 흐리게
            return (
              <li key={c.slug} style={{ "--ox": ox, "--oy": oy, "--oz": oz, "--ob": Math.abs(oz - 1).toFixed(2), "--k": k } as React.CSSProperties}>
                <Link href={c.href}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.img} alt="" loading="lazy" />
                    {/* 11-10: 올리면 같은 방식의 다른 컷 */}
                    {/* 11-10: 올리면 흰 막 + 가운데 평면 움직임 그림 (도어 목록과 같은 방식) */}
                    {/* 11-16: 3D 동작 영상이 있는 방식은 평면 그림 대신 영상 (시범: 퍼펙트 슬라이딩) */}
                    {MOTION[c.plan ?? c.slug] ? <DoorMotion method={c.plan ?? c.slug} /> : <DoorPlan method={c.plan ?? c.slug} />}
                  </figure>
                  <span className="rm-no">{String(k + 1).padStart(2, "0")}</span>
                  <b>{c.name}</b>
                  <small className={c.kw ? "rm-kw" : undefined}>{c.kw ?? c.en}</small>
                </Link>
              </li>
            );
          })}
        </ol>
        </Wrap>
        </div>
        {/* 11-10: 설명 · 버튼도 고정 무대 안 아래쪽에 — 다음 구간이 덮는 동안 A 전체가 가만히 있게 */}
        <div className="rm-cap">
          <h2>{title}</h2>
          <p>{desc}</p>
          <Btn href={more.href}>{more.label}</Btn>
        </div>
      </div>
    </section>
    </>
  );
}
