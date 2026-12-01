import type { FeelG } from "@/content/gk/site";

/**
 * 「써 보면 이렇습니다」 체감 그림 (11/05 PM, 디테일 2차) — 문을 정면에서 본 2D 선 그림.
 * DoorPlan 결: 검은 가는 선(벽 · 천장 · 문틀) + 연한 유리 + 초록(움직임 · 손끝 · 강조). 빗금 벽 · 천장 레일과 롤러 · 손잡이 · 유리 반사선까지.
 * 움직이는 조각(.fi-m)은 c.css 에서 천천히 반복. 설명 글이 옆에 있어 읽기 도구에서는 숨긴다.
 * viewBox 120×72 — 천장 y6 · 바닥 y66 · 벽 안쪽 x14~106
 */
const CEIL = 6;
const FLOOR = 66;

/** 빗금 벽 (x 에서 너비 w) */
function Wall({ x, w = 8 }: { x: number; w?: number }) {
  const lines: string[] = [];
  for (let y = CEIL + 8; y <= FLOOR + 6; y += 7) lines.push(`M${x} ${Math.min(y, FLOOR)}L${x + w} ${Math.max(y - w, CEIL)}`);
  return (
    <g className="fi-wallg">
      <rect className="fi-wallbox" x={x} y={CEIL} width={w} height={FLOOR - CEIL} />
      <path className="fi-hatch" d={lines.join("")} />
    </g>
  );
}

/** 문짝 정면 — 틀 · 유리 · 반사선 · 손잡이 (+ 위 롤러) */
function Panel({ x, w, y = 12, h = 52, rollers = true, handle = "r", back = false }: { x: number; w: number; y?: number; h?: number; rollers?: boolean; handle?: "l" | "r" | "none"; back?: boolean }) {
  return (
    <g className={back ? "fi-back" : undefined}>
      {rollers && (
        <>
          <circle className="fi-roller" cx={x + 6} cy={y - 3} r={2.2} />
          <circle className="fi-roller" cx={x + w - 6} cy={y - 3} r={2.2} />
        </>
      )}
      <rect className="fi-frame" x={x} y={y} width={w} height={h} rx={1} />
      <rect className="fi-glass" x={x + 3} y={y + 3} width={w - 6} height={h - 6} />
      <path className="fi-glint" d={`M${x + 6} ${y + 14}l${Math.min(10, w / 3)} -8M${x + 6} ${y + 22}l${Math.min(16, w / 2)} -13`} />
      {handle !== "none" && <rect className="fi-handle" x={handle === "r" ? x + w - 7 : x + 5} y={y + h / 2 - 6} width={2} height={12} rx={1} />}
    </g>
  );
}

const shell = (
  <>
    <path className="fi-ceil" d={`M0 ${CEIL}H120`} />
    <path className="fi-floorline" d={`M0 ${FLOOR}H120`} />
  </>
);
const rail = <rect className="fi-railbar" x={14} y={CEIL + 1} width={92} height={2.6} />;
const arrowR = (x: number, y: number, l = 14) => <path className="fi-arrow" d={`M${x} ${y}H${x + l}M${x + l - 4} ${y - 4}l4 4-4 4`} />;
const arrowL = (x: number, y: number, l = 14) => <path className="fi-arrow" d={`M${x} ${y}H${x - l}M${x - l + 4} ${y - 4}l-4 4 4 4`} />;

const G: Record<FeelG, React.ReactNode> = {
  // 손끝으로 가볍게 — 손가락이 문을 밀고, 문은 레일 위 롤러로 미끄러짐
  push: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      {rail}
      <g className="fi-m fi-slide">
        <Panel x={22} w={40} />
        <path className="fi-finger" d="M10 40h9.5a2.5 2.5 0 0 1 0 5H10" />
        <circle className="fi-touch" cx={21} cy={42.5} r={4.5} />
      </g>
      {arrowR(78, 42, 16)}
    </>
  ),
  // 왼쪽 · 오른쪽 어디로든 — 뒤 짝은 그대로, 앞 짝이 양쪽으로
  both: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      {rail}
      <Panel x={60} w={44} back handle="l" />
      <g className="fi-m fi-sway">
        <Panel x={16} w={44} y={13} />
      </g>
      {arrowL(52, 70, 12)}
      {arrowR(68, 70, 12)}
    </>
  ),
  // 가운데에서 양쪽으로 함께
  split: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      {rail}
      <path className="fi-center" d="M60 10V64" />
      <g className="fi-m fi-left">
        <Panel x={16} w={44} handle="r" />
      </g>
      <g className="fi-m fi-right">
        <Panel x={60} w={44} handle="l" />
      </g>
      {/* 열리면 양쪽 벽 앞으로 — 벽을 위에 다시 그려 문이 벽 뒤로 겹쳐 들어가 보이게 */}
      <Wall x={6} />
      <Wall x={106} />
      {arrowL(52, 70, 12)}
      {arrowR(68, 70, 12)}
    </>
  ),
  // 끝에서 천천히 멈춤 — 레일 끝 완충 장치가 문을 받아 줌, 속도선이 짧아짐
  stop: (
    <>
      {shell}
      <Wall x={106} />
      {rail}
      <rect className="fi-damper" x={88} y={CEIL + 0.5} width={16} height={3.6} rx={1.8} />
      <g className="fi-m fi-stopx">
        <path className="fi-speed" d="M8 26H18M4 36H18M10 46H18" />
        <Panel x={22} w={40} />
      </g>
      <path className="fi-bumper" d="M104.5 30V54" />
    </>
  ),
  // 여러 짝이 한쪽으로 겹쳐 모임
  gather: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      {rail}
      <Panel x={76} w={28} rollers={false} back handle="none" />
      <g className="fi-m fi-g1">
        <Panel x={48} w={28} rollers={false} back handle="none" />
      </g>
      <g className="fi-m fi-g2">
        <Panel x={18} w={30} rollers={false} />
      </g>
      {arrowR(26, 70, 40)}
    </>
  ),
  // 벽 속으로 사라짐 — 벽 안 빈 칸(점선)으로 들어감
  hide: (
    <>
      {shell}
      <Wall x={6} />
      {rail}
      <g className="fi-m fi-hide">
        <Panel x={16} w={46} />
      </g>
      <rect className="fi-wallcover" x={64} y={CEIL} width={50} height={FLOOR - CEIL} />
      <rect className="fi-cavity" x={66} y={CEIL + 3} width={46} height={FLOOR - CEIL - 5} />
      <path className="fi-hatch" d="M64 20L70 14M64 34L72 26M64 48L72 40M64 62L72 54" />
    </>
  ),
  // 좁은 입구에도 딱 — 가까운 두 벽 사이에 꼭 맞는 문 + 폭 치수
  slim: (
    <>
      {shell}
      <Wall x={22} w={10} />
      <Wall x={88} w={10} />
      <g className="fi-m fi-breathe">
        <Panel x={34} w={52} rollers={false} />
      </g>
      <path className="fi-arrow" d="M36 70H84M40 66l-4 4 4 4M80 66l4 4-4 4" />
    </>
  ),
  // 흔들림 없이 — 위 롤러 · 바닥 가이드가 문을 잡고 반듯하게
  steady: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      {rail}
      <rect className="fi-guide" x={56} y={FLOOR - 4} width={8} height={4} />
      <g className="fi-m fi-slide">
        <Panel x={20} w={40} />
        <path className="fi-level" d="M26 70H54" />
      </g>
      <path className="fi-check" d="M88 22l5 5 10-11" />
    </>
  ),
  // 문턱 없이 — 바닥이 끊김 없이 이어지고 로봇청소기가 그대로 지나감
  flat: (
    <>
      {shell}
      <Wall x={6} />
      <Wall x={106} />
      <rect className="fi-railbar" x={14} y={CEIL + 1} width={92} height={2.6} />
      <Panel x={72} w={32} back handle="l" />
      <g className="fi-m fi-roll">
        <rect className="fi-robot" x={6} y={FLOOR - 7} width={18} height={7} rx={3.5} />
        <circle className="fi-robotdot" cx={15} cy={FLOOR - 3.5} r={1.4} />
      </g>
      <path className="fi-floorok" d={`M14 ${FLOOR}H106`} />
    </>
  ),
  // 천장에 매달려 — 천장 안 숨은 레일 · 걸이, 바닥은 비어 있음
  hang: (
    <>
      <rect className="fi-slab" x={0} y={0} width={120} height={CEIL + 3} />
      <rect className="fi-recess" x={14} y={CEIL - 1} width={92} height={4} />
      <path className="fi-floorline" d={`M0 ${FLOOR}H120`} />
      <Wall x={6} />
      <Wall x={106} />
      <g className="fi-m fi-slide">
        <path className="fi-hook" d="M30 9V14M54 9V14" />
        <Panel x={22} w={40} y={14} h={48} rollers={false} />
      </g>
      <path className="fi-gap" d={`M14 ${FLOOR - 1.5}H106`} />
    </>
  ),
  // 가운데 축으로 돎 — 정면에서 보면 문이 축을 따라 좁아졌다 넓어짐, 위아래 축 핀
  turn: (
    <>
      {shell}
      <Wall x={6} w={14} />
      <Wall x={100} w={14} />
      <path className="fi-axisline" d="M60 4V68" />
      <g className="fi-m fi-pivot">
        <Panel x={30} w={60} rollers={false} handle="r" />
      </g>
      <circle className="fi-axis" cx={60} cy={CEIL + 1} r={2.4} />
      <circle className="fi-axis" cx={60} cy={FLOOR - 1} r={2.4} />
      <path className="fi-arrow" d="M76 70A16 6 0 0 1 44 70" />
    </>
  ),
  // 같은 프레임 — 슬라이딩 두 짝과 여닫이 한 짝이 같은 틀, 돋보기로 틀 단면
  frame: (
    <>
      {shell}
      <Panel x={8} w={24} rollers={false} handle="r" />
      <Panel x={30} w={24} rollers={false} handle="none" back />
      <Panel x={64} w={30} rollers={false} handle="l" />
      <circle className="fi-hinge" cx={93} cy={20} r={1.4} />
      <circle className="fi-hinge" cx={93} cy={56} r={1.4} />
      <path className="fi-callout" d="M92 14L100 10" />
      <g className="fi-m fi-breathe2">
        <circle className="fi-lens" cx={108} cy={10} r={9} />
        <path className="fi-profile" d="M103 6h7v3h-4v7h-3z" />
      </g>
    </>
  ),
};

export default function FeelIcon({ g }: { g: FeelG }) {
  return (
    <svg className={`fi fi-${g}`} viewBox="0 0 120 74" aria-hidden="true">
      {G[g]}
    </svg>
  );
}
