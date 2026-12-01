import { useId, type CSSProperties } from "react";

const labels: Record<string, string> = {
  "perfect-sliding": "여러 문짝이 한쪽으로 겹쳐 열리는 정면도",
  "two-panel-sliding": "두 문짝이 엇갈려 열리는 정면도",
  "bi-parting-sliding": "가운데에서 양쪽으로 열리는 정면도",
  pocket: "문짝이 벽 안으로 들어가는 정면도",
  "hidden-hanger": "상부 레일을 숨긴 행거도어 정면도",
  folding: "문짝을 접어서 여는 정면도",
  pivot: "가운데 축을 중심으로 회전하는 문 정면도",
  swing: "한쪽 경첩을 중심으로 여는 문 정면도",
};

// Deterministic pencil strokes: small irregularities and a lighter second pass.
export function pencilLine(x1: number, y1: number, x2: number, y2: number, seed = 0) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(3, Math.ceil(length / 24));
  const nx = -(y2 - y1) / length, ny = (x2 - x1) / length;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const wobble = Math.sin(i * 2.7 + seed) * .75 + Math.cos(i * 1.4 + seed) * .35;
    return `${i === 0 ? "M" : "L"}${(x1 + (x2 - x1) * t + nx * wobble).toFixed(2)} ${(y1 + (y2 - y1) * t + ny * wobble).toFixed(2)}`;
  }).join(" ");
}
function pencilFrame(x: number, y: number, w: number, h: number, seed: number) {
  return [pencilLine(x - 1, y, x + w + 2, y, seed), pencilLine(x + w, y - 2, x + w, y + h + 2, seed + 1), pencilLine(x + w + 1, y + h, x - 2, y + h, seed + 2), pencilLine(x, y + h + 2, x, y - 2, seed + 3)].join(" ");
}
/** Hand-drawn elevations with shared proportions and static opening cues. */
export default function DoorSketch({ method }: { method: string }) {
  const id = useId().replace(/:/g, "");
  const panel = (x: number, width: number, className = "", style?: CSSProperties, handle = true) => (
    <g className={`ds-leaf ${className}`} style={style}>
      <path className="ds-pencil-under" d={pencilFrame(x + 1.2, 88.8, width - .5, 219, x + 8)} />
      <path className="ds-glass" d={pencilFrame(x, 88, width, 220, x)} />
      <g className="ds-pencil-shade">
        {[0, 1, 2, 3, 4].map(n => <path key={n} d={pencilLine(x + 5 + n * 3, 116 + n * 4, x + Math.min(width - 10, 31) + n, 100 + n * 4, n + x)} />)}
      </g>
      <path className="ds-glint" d={`M${x + 12} 112l${Math.min(width - 24, 20)} -12 M${x + 12} 122l${Math.min(width - 24, 32)} -19`} />
      {handle && <path className="ds-handle" d={pencilLine(x + width - 10, 191, x + width - 10, 216, x)} />}
    </g>
  );
  const arrow = (x1: number, x2: number, y = 338) => (
    <g className="ds-arrow">
      <path d={`${pencilLine(x1, y, x2, y, x1)} M${x2 + (x2 > x1 ? -6 : 6)} ${y - 4}L${x2} ${y}L${x2 + (x2 > x1 ? -6 : 6)} ${y + 4}`} />
    </g>
  );
  return (
    <svg className={`door-sketch ds-${method}`} viewBox="20 35 360 330" role="img" aria-label={labels[method]}>
      <defs>
        <filter id={`pencil-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".055 .32" numOctaves="2" seed="9" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale=".85" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id={`pocket-${id}`}><rect x="74" y="86" width="127" height="224" /></clipPath>
        <pattern id={`hatch-${id}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V7" stroke="currentColor" strokeWidth=".45" opacity=".17" />
        </pattern>
      </defs>
      <g filter={`url(#pencil-${id})`} className="ds-drawing" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
        <path className="ds-guide" d="M45 316H355M66 65V326M334 65V326" />
        <path className="ds-wall" d={[pencilLine(42, 307, 42, 73, 4), pencilLine(42, 73, 358, 73, 7), pencilLine(358, 73, 358, 307, 2), pencilLine(71, 307, 71, 82, 8), pencilLine(71, 82, 329, 82, 3), pencilLine(329, 82, 329, 307, 9)].join(" ")} />
        <path className="ds-floor" d={pencilLine(38, 310, 361, 310, 6)} />
        {method === "perfect-sliding" && <>
          <path className="ds-track" d="M72 83H328M72 86H328" />
          {panel(75, 82, "ds-move-three-a")}
          {panel(159, 82, "ds-move-three-b")}
          {panel(243, 82)}
          {arrow(133, 191)}{arrow(217, 275)}
        </>}
        {method === "two-panel-sliding" && <>
          <path className="ds-track" d="M72 83H328M72 86H328" />
          {panel(75, 124, "ds-move-two-a")}{panel(201, 124, "ds-move-two-b")}
          {arrow(111, 162)}{arrow(289, 238)}
        </>}
        {method === "bi-parting-sliding" && <>
          <path className="ds-track" d="M72 83H328" />
          {panel(75, 124, "ds-move-left")}{panel(201, 124, "ds-move-right")}
          {arrow(173, 113)}{arrow(227, 287)}
        </>}
        {method === "pocket" && <>
          <rect x="202" y="87" width="124" height="220" fill={`url(#hatch-${id})`} className="ds-pocket-wall" />
          <path className="ds-pocket-ghost" d="M209 96h105v203H209z" />
          <g clipPath={`url(#pocket-${id})`}>{panel(75, 124, "ds-move-pocket")}</g>
          <path className="ds-pocket-edge" d="M202 86v223" />
          {arrow(126, 188)}
        </>}
        {method === "hidden-hanger" && <>
          <path className="ds-hidden-rail" d="M81 82H319" />
          <path className="ds-hanger" d="M121 83v9M277 83v9" />
          {panel(98, 204, "ds-move-hanger")}
          {arrow(152, 229)}
        </>}
        {method === "folding" && <>
          <path className="ds-track" d="M72 83H328" />
          <g className="ds-fold-left">{panel(75, 62, "", undefined, false)}{panel(138, 61, "", undefined, false)}</g>
          <g className="ds-fold-right">{panel(201, 61, "", undefined, false)}{panel(263, 62, "", undefined, false)}</g>
          <path className="ds-hinges" d="M137 137h2m-2 122h2m122 -122h2m-2 122h2" />
          {arrow(163, 112)}{arrow(237, 288)}
        </>}
        {method === "pivot" && <>
          <path className="ds-axis" d="M200 70V323" />
          {panel(101, 198, "ds-rotate-pivot")}
          <circle className="ds-pivot-point" cx="200" cy="85" r="2.5" /><circle className="ds-pivot-point" cx="200" cy="310" r="2.5" />
          <path className="ds-arrow" d="M165 338c8 -12 62 -12 70 0m-6 -2l6 2l-1 -6" />
        </>}
        {method === "swing" && <>
          {panel(101, 198, "ds-rotate-swing")}
          <path className="ds-hinges" d="M98 119h6v14h-6zM98 264h6v14h-6z" />
          <path className="ds-arrow" d="M144 337c29 13 75 13 105 -2m-7 0h7l-3 6" />
        </>}
      </g>
    </svg>
  );
}
