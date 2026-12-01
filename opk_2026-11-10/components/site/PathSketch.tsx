import { useId } from "react";
import { pencilLine } from "./DoorSketch";

export type PathSketchKind = "doors" | "care" | "visit";
/** Three editorial scenes with clear space above for headings and below for links. */
export default function PathSketch({ kind }: { kind: PathSketchKind }) {
  const id = useId().replace(/:/g, "");
  const line = (a: number, b: number, c: number, d: number, seed = 0) => pencilLine(a, b, c, d, seed);
  const rect = (x: number, y: number, w: number, h: number) => <path d={`${line(x, y, x + w, y, 2)} ${line(x + w, y, x + w, y + h, 4)} ${line(x + w, y + h, x, y + h, 6)} ${line(x, y + h, x, y, 8)}`} />;
  const hatch = (x: number, y: number, n: number, length = 20) => <g className="ps-hatch">{Array.from({length:n},(_,i)=><path key={i} d={line(x + i*7, y + length, x + i*7 + length, y, i)} />)}</g>;
  return <svg className="pth-bg pth-sketch" viewBox="0 0 600 700" aria-hidden="true">
    <defs><filter id={`path-pencil-${id}`} x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05 .28" numOctaves="2" seed="12" result="grain" /><feDisplacementMap in="SourceGraphic" in2="grain" scale=".8" xChannelSelector="R" yChannelSelector="G" /></filter></defs>
    <g className="ps-drawing" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#path-pencil-${id})`}>
      {kind === "doors" && <>
        <g data-part="room" className="ps-light"><path d={`${line(40, 574, 560, 574)} ${line(75, 570, 75, 262)} ${line(75, 262, 526, 262)} ${line(526, 262, 526, 570)}`} /><path d="M78 565l52 -43h350l43 43M132 523V299h347v224" />
          <path d="M166 456h268l15 13H154ZM173 470l-8 51m258 -51l9 51M217 480v39m165 -39v39" />
          <path d="M190 448v-39q0 -11 13 -11h33q12 0 12 11v39m105 0v-39q0 -11 13 -11h33q12 0 12 11v39" />
          <path d="M298 299v59m-28 0h56l13 14h-82Z" />
        </g>
        <g data-part="door-frame">{rect(94,278,412,285)}<path d={line(94,285,506,285)} /></g>
        <g data-part="glass-leaves">{[0,1,2].map(i=><g key={i}>{rect(101+i*133,291,131,266)}<path d={line(221+i*133,415,221+i*133,441)} />{hatch(114+i*133,307,4,25)}</g>)}</g>
        <path className="ps-ground" d={line(55,583,547,583)} />
      </>}
      {kind === "care" && <>
        <g data-part="drawing-sheet" className="ps-light"><path d="M101 420l281 -51l135 135l-282 56Z" /><path d="M145 430l214 -36l94 94l-211 43Z" /><path d="M167 439l135 -23m-120 39l108 -19m-83 39l131 -25m-106 41l137 -23" /></g>
        <g data-part="rail"><path d={`${line(102,335,465,335)} ${line(102,335,102,415)} ${line(102,415,465,415)} ${line(465,335,465,355)}`} /><path className="ps-light" d={`${line(112,346,454,346)} ${line(112,404,454,404)}`} />{hatch(117,337,45,8)}</g>
        <g data-part="roller-carriage">{rect(223,361,180,36)}{[242,382].map(x=><g key={x}><circle cx={x} cy="379" r="27" /><circle className="ps-light" cx={x+.8} cy="378" r="23" /><circle cx={x} cy="379" r="9" /></g>)}{rect(305,383,20,54)}{rect(280,438,71,16)}</g>
        <g data-part="pencil"><path d="M145 509l117 53l-5 10l-117 -53l-13 -13Z" /><path className="ps-light" d="M145 513l111 51" /></g>
        <g data-part="sample-profiles">{rect(110,463,49,27)}{rect(426,459,48,27)}<path className="ps-light" d="M118 484v-13h31m284 9v-13h30" /></g>
        <path className="ps-ground" d={line(70,581,540,581)} />
      </>}
      {kind === "visit" && <>
        <g data-part="showroom" className="ps-light">{rect(88,268,422,281)}{rect(101,282,238,258)}<path d="M221 282v258M348 282h150v258M354 301h138m-138 20h138" />{hatch(359,331,14,32)}<path d="M314 398v24" /></g>
        <g data-part="consultation-table"><ellipse cx="300" cy="474" rx="92" ry="16" /><path d="M208 474v9q92 33 184 0v-9M251 494l-8 66m105 -66l9 66" /><path className="ps-light" d="M274 472l41 -7l22 10l-40 7Z" /></g>
        <g data-part="chairs"><path d="M121 453v-46q0 -14 14 -14h39q14 0 14 14v56M120 453l60 7l16 30l-65 -8Zm11 29l-5 69m58 -62l9 62m-72 -116l66 8M413 463v-56q0 -14 14 -14h39q14 0 14 14v46m-67 7l65 -7l-11 29l-65 8Zm-2 30l-7 61m61 -69l7 69m-60 -109l66 -8" /></g>
        <g data-part="plant"><path d="M518 494l8 62h29l8 -62Z M542 494v-100m0 48l-21 -29m21 46l22 -32m-22 -9l13 -29" /><path className="ps-light" d="M520 412q-30 -22 -22 -36q24 1 22 36Zm45 14q29 -18 24 -33q-24 -1 -24 33Zm-10 -37q20 -21 10 -32q-18 4 -10 32Z" /></g>
        <path className="ps-ground" d={line(64,579,568,579)} />
      </>}
    </g>
  </svg>;
}
