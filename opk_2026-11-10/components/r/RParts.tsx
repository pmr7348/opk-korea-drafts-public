/**
 * 11-11: 브랜드 「문 한 짝은 네 가지로」 — 화면에 고정된 채 스크롤하면 문 한 짝이 비스듬한 입체로 눕고,
 * 유리 · 프레임 · 움직이는 장치 · 손잡이 네 겹이 위로 떠오르며 벌어진다(--p). 단계(data-k)마다 그 겹만 초록으로, 왼쪽 글이 바뀜.
 * 끝 85vh 는 다음 구간(왜 이렇게 부드럽지)이 덮으며 올라오는 시간 (data-tail).
 */
/** 부품 위치 (exploded 렌더 기준 %, 프레임 오른쪽 아래 · 유리 왼쪽 · 장치 오른쪽 · 손잡이 아래) */
const PINS = [
  { n: "frame", x: 63.4, y: 36, side: "r" },
  { n: "glass", x: 17.2, y: 52, side: "l" },
  { n: "hw", x: 65, y: 11, side: "r" },
  { n: "handle", x: 81.8, y: 73, side: "b" },
] as const;

export type PartItem = { en: string; name: string; desc: string };

export default function RParts({ title, items, lead }: { title: [string, string]; items: PartItem[]; lead?: string }) {
  return (
    <section id="system" className="rq" data-sp data-steps={items.length} data-tail={85} style={{ height: `calc(${items.length * 55 + 40}vh + 100svh + 85vh)` }} aria-label={title.join(" ")}>
      <div className="rq-stage">
        <div className="rq-text">
          <p className="rq-kicker">OPK SYSTEM</p>
          <h2>
            <span>{title[0]}</span>
            <b>{title[1]}</b>
          </h2>
          {/* 11-19: 카드마다 되풀이하던 공통 문장은 구간 머리에 한 번만 */}
          {lead && <p className="rq-lead">{lead}</p>}
          <ol className="rq-list">
            {items.map((it, i) => (
              <li key={it.en} data-i={i}>
                <span className="rq-no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <small>{it.en}</small>
                  <b>{it.name}</b>
                  <p>{it.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rq-scene" aria-hidden="true">
          {/* 11-11 (2차): Blender 실제 3D 렌더 — 같은 원근 카메라로 「조립된 문」 · 「네 겹으로 벌어진 문」 · 겹마다 따로(빛나는 강조용).
               스크롤 초반 조립 → 벌어짐으로 바뀌고, 단계(data-k)마다 그 겹만 또렷 · 초록 빛, 나머지는 흐리게. public/media/brand/v2 */}
          <div className="rq-3d">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rq-as" src="/media/brand/v3/assembled.webp" alt="" loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rq-ex" src="/media/brand/v3/exploded.webp" alt="" loading="lazy" />
            {(["frame", "glass", "hw", "handle"] as const).map((n, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} className="rq-one" data-i={i} src={`/media/brand/v3/x-${n}.webp`} alt="" loading="lazy" />
            ))}
            {/* 11-17: 번호 콜아웃 — 왼쪽 목록과 같은 번호 · 이름을 부품 옆에(지시선 + 점). 위치는 렌더 이미지의 부품 영역(%)에서 계산 */}
            {PINS.map((pn, i) => (
              <span key={pn.n} className={`rq-pin side-${pn.side}`} data-i={i} style={{ left: `${pn.x}%`, top: `${pn.y}%` }}>
                <i />
                <b>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {items[i]?.name ?? pn.n}
                </b>
              </span>
            ))}
          </div>
          <p className="rq-tag">
            <b>OPK</b> SYSTEM
          </p>
        </div>
      </div>
    </section>
  );
}
