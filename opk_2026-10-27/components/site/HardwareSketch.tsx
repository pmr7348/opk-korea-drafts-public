import { useId } from "react";
import { pencilLine } from "./DoorSketch";

export type HardwareSketchKind = "damper" | "synchro" | "concealed-rail" | "roller" | "settle";
const titles: Record<HardwareSketchKind, string> = {
  damper: "문이 닫히는 속도를 줄이는 댐퍼와 피스톤",
  synchro: "벨트로 연결되어 함께 움직이는 세 문짝",
  "concealed-rail": "천장 안에 숨긴 레일과 문턱 없는 바닥",
  roller: "레일 위에서 문의 무게를 받는 두 개의 롤러",
  settle: "닫히는 끝에서 완충 장치가 받아 흔들림 없이 서는 문",
};

/** Explanatory sketches, not product fabrication drawings.
 * data-part groups keep rails, rods, pulleys and leaves individually addressable.
 */
export default function HardwareSketch({ kind }: { kind: HardwareSketchKind }) {
  const id = useId().replace(/:/g, "");
  const line = (x1: number, y1: number, x2: number, y2: number, seed = 0) => pencilLine(x1, y1, x2, y2, seed);
  const box = (x: number, y: number, w: number, h: number) => [line(x, y, x + w, y, 2), line(x + w, y, x + w, y + h, 5), line(x + w, y + h, x, y + h, 7), line(x, y + h, x, y, 4)].join(" ");
  const hatch = (x: number, y: number, count: number, size = 16) => <g className="hs-hatch">{Array.from({ length: count }, (_, n) => <path key={n} d={line(x + n * 9, y + size, x + n * 9 + size, y, n)} />)}</g>;
  const arrow = (x1: number, x2: number, y: number) => <path className="hs-direction" d={`${line(x1, y, x2, y, 9)} M${x2 + (x2 > x1 ? -8 : 8)} ${y - 5}L${x2} ${y}L${x2 + (x2 > x1 ? -8 : 8)} ${y + 5}`} />;
  const wheel = (cx: number, cy: number, r: number) => <g data-part="wheel" className="hs-wheel">
    <circle cx={cx} cy={cy} r={r} /><circle className="hs-wheel-trace" cx={cx + 1} cy={cy - .8} r={r - 3} />
    <circle cx={cx} cy={cy} r={r * .38} /><circle cx={cx} cy={cy} r="4" />
    <g data-part="spokes" className="hs-light">{[0, 60, 120].map(a => <path key={a} d={`M${cx - r * .68} ${cy}H${cx + r * .68}`} transform={`rotate(${a} ${cx} ${cy})`} />)}</g>
  </g>;
  return <svg className={`hardware-sketch hs-${kind}`} viewBox="0 0 600 420" role="img" aria-label={titles[kind]}>
    <defs><filter id={`hardware-pencil-${id}`} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".045 .28" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale=".8" xChannelSelector="R" yChannelSelector="G" />
    </filter></defs>
    <g className="hs-drawing" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter={`url(#hardware-pencil-${id})`}>
      {kind === "damper" && <>
        <g data-part="rail" className="hs-rail"><path d={`${line(65, 117, 535, 117)} ${line(65, 117, 65, 260)} ${line(65, 260, 535, 260)} ${line(535, 117, 535, 145)}`} /><path className="hs-light" d={`${line(78, 132, 523, 132)} ${line(78, 246, 523, 246)}`} />{hatch(80, 118, 47, 10)}</g>
        <g data-part="damper-body"><path d={box(145, 163, 206, 61)} /><path className="hs-light" d={box(151, 169, 194, 49)} /><path d={line(171, 175, 171, 213)} /><path className="hs-spring" d="M178 194h12l8 -12l12 24l12 -24l12 24l12 -24l12 24l12 -24l12 24l8 -12h10" />{hatch(156, 165, 19, 9)}</g>
        <g data-part="piston"><path d={box(307, 177, 12, 34)} /><path d={`${line(319, 188, 452, 188)} ${line(319, 200, 452, 200)}`} /><path d={box(452, 169, 15, 51)} /></g>
        <g data-part="door-catch"><path d={`${line(476, 155, 500, 155)} ${line(500, 155, 500, 281)} ${line(476, 155, 476, 169)}`} /><path d={box(472, 281, 57, 33)} /></g>
        {arrow(448, 390, 290)}<path className="hs-light" d="M378 284v12m-13 -9v6m-12 -4v2" />
        <path className="hs-ground" d={line(83, 335, 531, 335)} />
      </>}
      {kind === "synchro" && <>
        <g data-part="rail" className="hs-rail"><path d={box(61, 65, 478, 69)} /><path className="hs-light" d={line(73, 74, 526, 74)} /></g>
        <g data-part="belt"><path d="M99 85H501a14 14 0 0 1 0 28H99a14 14 0 0 1 0 -28Z" /><circle cx="99" cy="99" r="10" /><circle cx="501" cy="99" r="10" /><path className="hs-belt-teeth" d="M116 109H485" /></g>
        {[0, 1, 2].map(n => <g key={n} data-part={`door-${n + 1}`} className="hs-door">
          <path d={`${line(110 + n * 139, 115, 110 + n * 139, 145)} ${line(207 + n * 139, 115, 207 + n * 139, 145)}`} />
          <path d={box(91 + n * 139, 145, 136, 195)} /><path className="hs-light" d={box(97 + n * 139, 151, 124, 183)} />
          <path d={line(212 + n * 139, 232, 212 + n * 139, 255)} />{hatch(105 + n * 139, 160, 4, 21)}
          {arrow(124 + n * 139, 181 + n * 139, 370)}
        </g>)}
        <path className="hs-ground" d={line(63, 344, 541, 344)} />
      </>}
      {kind === "concealed-rail" && <>
        <g data-part="ceiling"><path d={`${line(63, 89, 537, 89)} ${line(63, 130, 235, 130)} ${line(365, 130, 537, 130)}`} />{hatch(73, 94, 17, 27)}{hatch(373, 94, 15, 27)}</g>
        <g data-part="recessed-rail" className="hs-rail"><path d="M236 129V101h128v28h-15v38h-28v-14h-42v14h-28v-38Z" /><path className="hs-light" d="M244 125v-16h112v16m-97 5v29h12v-14h58v14h12v-29" /></g>
        <g data-part="carriage">{wheel(285, 132, 10)}{wheel(316, 132, 10)}<path d={line(300, 143, 300, 185)} /></g>
        <g data-part="glass-door"><path d={box(289, 184, 24, 164)} /><path className="hs-light" d={line(301, 192, 301, 340)} /></g>
        <g data-part="flush-floor"><path d={line(63, 365, 537, 365)} /><path className="hs-light" d={line(63, 377, 537, 377)} />{hatch(73, 367, 49, 10)}</g>
        <path className="hs-direction" d="M210 350v-35m-5 8l5 -8l5 8M389 350v-35m-5 8l5 -8l5 8" />
      </>}
      {/* 닫힐 때 튀지 않아요 (11/06) — 천장 레일에 매달린 문이 문틀에 닿기 직전 완충 장치가 받아 줌. 왼쪽 움직임 선이 점점 짧아지며 멈춤 */}
      {kind === "settle" && <>
        <g data-part="ceiling" className="hs-rail"><path d={`${line(60, 82, 540, 82)} ${line(60, 122, 540, 122)}`} />{hatch(70, 86, 51, 30)}</g>
        <g data-part="damper"><path d={box(392, 100, 92, 16)} /><path className="hs-spring" d="M400 108h10l6 -6l10 12l10 -12l10 12l10 -12l10 12l6 -6h6" /></g>
        <g data-part="jamb"><path d={`${line(486, 122, 486, 360)} ${line(508, 122, 508, 360)}`} /><g className="hs-hatch">{Array.from({ length: 12 }, (_, n) => <path key={n} d={line(489, 146 + n * 18, 505, 132 + n * 18, n)} />)}</g></g>
        <g data-part="hangers" className="hs-light"><path d={`${line(282, 122, 282, 138)} ${line(442, 122, 442, 138)}`} /></g>
        <g data-part="door"><path d={box(250, 138, 234, 212)} /><path className="hs-light" d={box(258, 146, 218, 196)} /><path d={line(270, 226, 270, 262)} /></g>
        <g data-part="motion-trail" className="hs-light"><path d={`${line(118, 196, 232, 196, 3)} ${line(156, 244, 232, 244, 5)} ${line(196, 292, 232, 292, 8)}`} /></g>
        <path className="hs-direction" d="M484 168h-10m10 22h-6m6 22h-3" />
        <path className="hs-ground" d={line(83, 365, 531, 365)} />
      </>}
      {kind === "roller" && <>
        <g data-part="rail" className="hs-rail"><path d={`${line(58, 116, 542, 116)} ${line(58, 116, 58, 255)} ${line(58, 255, 542, 255)} ${line(542, 116, 542, 140)}`} /><path className="hs-light" d={`${line(72, 131, 528, 131)} ${line(72, 241, 528, 241)}`} />{hatch(72, 118, 49, 11)}</g>
        <g data-part="carriage"><path d={box(178, 165, 244, 61)} /><path className="hs-light" d={box(184, 172, 232, 47)} /><path d={box(281, 198, 38, 77)} /><path d={box(251, 275, 98, 25)} /><circle cx="300" cy="286" r="4" /></g>
        <g data-part="roller-left">{wheel(208, 194, 43)}</g><g data-part="roller-right">{wheel(392, 194, 43)}</g>
        <g data-part="door-weight"><path className="hs-light" d="M273 305v50m54 -50v50" /><path className="hs-direction" d="M300 319v34m-6 -8l6 8l6 -8" /></g>
        {arrow(253, 347, 82)}<path className="hs-ground" d={line(133, 365, 466, 365)} />
      </>}
    </g>
  </svg>;
}
