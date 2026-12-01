import type { CSSProperties, ReactNode } from "react";
import Sketchy from "@/components/site/Sketchy";

/**
 * (이 사이트: 연필 필터, 11/06 — 원본 10-29 v2)
 * 문 방식 평면도 — 위에서 내려다본 벽(검은 막대) · 문짝(흰 칸) · 여는 방향(초록 점선).
 * 카드에 마우스를 올리면 문짝이 실제 방식대로 움직인다(c.css .dpl — 맞춤 옵션 미리보기의 .dp 와 이름이 겹쳐 바꿈). 설명 글이 옆에 있으니 그림은 읽기 도구에서 숨긴다.
 */
const W = 26; // 벽 위쪽 y
const T = 8; // 벽 두께

// 움직이는 조각: --o 는 열렸을 때의 transform, origin 은 회전 중심(viewBox 좌표)
function move(o: string, origin?: [number, number]): CSSProperties {
  return { ["--o" as string]: o, transformOrigin: origin ? `${origin[0]}px ${origin[1]}px` : undefined };
}
const wall = (x: number, w: number) => <rect className="dp-wall" x={x} y={W} width={w} height={T} />;
const leaf = (x: number, w: number, y = W + 2.5) => <rect className="dp-leaf" x={x} y={y} width={w} height={3.5} />;
function arrow(x1: number, x2: number, y: number) {
  const d = x2 > x1 ? -4 : 4;
  return <path className="dp-arrow" d={`M${x1} ${y}H${x2}M${x2 + d} ${y - 3}L${x2} ${y}L${x2 + d} ${y + 3}`} />;
}

const plans: Record<string, ReactNode> = {
  // 세 문짝이 오른쪽 한 칸 위로 겹쳐 모인다
  "perfect-sliding": <>
    {wall(0, 40)}{wall(160, 40)}
    {leaf(118, 42, 44)}
    <g className="dp-m" style={move("translateX(39px)")}>{leaf(79, 42, 39)}</g>
    <g className="dp-m" style={move("translateX(78px)")}>{leaf(40, 42, 34)}</g>
    {arrow(70, 128, 60)}
  </>,
  // 앞뒤 두 레일, 한 짝이 다른 짝 뒤로
  "two-panel-sliding": <>
    {wall(0, 40)}{wall(160, 40)}
    {leaf(98, 62, 39)}
    <g className="dp-m" style={move("translateX(58px)")}>{leaf(40, 62, 34)}</g>
    {arrow(62, 116, 56)}
  </>,
  // 가운데에서 양쪽 벽 앞으로
  "bi-parting-sliding": <>
    {wall(0, 50)}{wall(150, 50)}
    <g className="dp-m" style={move("translateX(-50px)")}>{leaf(50, 50, 35)}</g>
    <g className="dp-m" style={move("translateX(50px)")}>{leaf(100, 50, 35)}</g>
    {arrow(90, 50, 54)}{arrow(110, 150, 54)}
  </>,
  // 오른쪽 벽 속 빈 칸으로 들어가 숨는다
  pocket: <>
    {wall(0, 30)}
    <g className="dp-m dp-hide" style={move("translateX(80px)")}>{leaf(30, 82)}</g>
    <rect className="dp-pocket" x={110} y={W} width={88} height={T} />
    {arrow(48, 102, 50)}
  </>,
  // 천장에 매달려 벽 앞으로 — 바닥 레일 없음
  "hidden-hanger": <>
    {wall(0, 30)}{wall(110, 90)}
    <path className="dp-rail" d="M28 36.5H196" />
    <g className="dp-m" style={move("translateX(82px)")}>{leaf(28, 84, 35)}</g>
    {arrow(48, 102, 52)}
  </>,
  // 네 짝이 아코디언처럼 접혀 오른쪽 벽에 모인다 — 입구 전체가 열림
  folding: <>
    {wall(0, 40)}{wall(160, 40)}
    <g className="dp-m" style={move("rotate(-80deg)", [160, 30])}>
      {leaf(130, 30)}
      <g className="dp-m" style={move("rotate(160deg)", [130, 30])}>
        {leaf(100, 30)}
        <g className="dp-m" style={move("rotate(-160deg)", [100, 30])}>
          {leaf(70, 30)}
          <g className="dp-m" style={move("rotate(160deg)", [70, 30])}>{leaf(40, 30)}</g>
        </g>
      </g>
    </g>
    {arrow(62, 132, 66)}
  </>,
  // 가운데 축을 중심으로 돈다
  pivot: <>
    {wall(0, 72)}{wall(128, 72)}
    <g className="dp-m" style={move("rotate(78deg)", [100, 30])}>{leaf(72, 56)}</g>
    <circle className="dp-axis" cx={100} cy={30} r={2.2} />
    <path className="dp-arrow" d="M124 36A24 24 0 0 1 108 52.6M108 46.5L108 52.6L114 53.5" />
  </>,
  // 한쪽 경첩으로 앞으로 열린다
  swing: <>
    {wall(0, 79)}{wall(121, 79)}
    <path className="dp-arrow" d="M121 36A42 42 0 0 1 87 70" />
    <g className="dp-m" style={move("rotate(80deg)", [79, 30])}>{leaf(79, 42)}</g>
    <circle className="dp-axis" cx={79} cy={30} r={2.2} />
  </>,
};

// 열리는 시간(초) — 가장 많이 움직이는 끝점 거리(viewBox 단위)를 같은 빠르기(약 45/초)로 나눈 값, 1.4~2.0초로 묶음.
// 방식마다 움직이는 거리가 달라도 체감 속도가 같게 (행거 82 · 포켓 80 · 퍼펙트 78 · 폴딩 끝 ~100 · 피벗 끝 ~38 · 여닫이 끝 ~58 · 2연동 58 · 양개 50)
const DUR: Record<string, number> = {
  "perfect-sliding": 1.75, "two-panel-sliding": 1.4, "bi-parting-sliding": 1.4, pocket: 1.8,
  "hidden-hanger": 1.8, folding: 2, pivot: 1.4, swing: 1.4,
};

/** extra: 같은 viewBox(200×72) 위에 덧그릴 표시 — FitCheck 의 01 · 02 · 03 위치 표시 등 */
export default function DoorPlan({ method, extra }: { method: string; extra?: ReactNode }) {
  const plan = plans[method];
  if (!plan) return null;
  return (
    <div className="dpl" aria-hidden="true" style={{ ["--dur" as string]: `${DUR[method] ?? 1.8}s` }}>
      <svg viewBox="0 0 200 72">
        <Sketchy id="dp" wobble={1.1}>{plan}</Sketchy>
        {extra}
      </svg>
    </div>
  );
}
