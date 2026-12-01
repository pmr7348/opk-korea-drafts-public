import { options } from "@/content/gk/site";

/** 맞춤 옵션 미리보기 — 고른 프레임 색 · 유리 · 손잡이 · 간살 · 스마트 기능을 문 그림에 바로 입힌다 (도식) */

const swatch = (name: string) => options[0].items.find((i) => i.name === name)?.swatch ?? "#1b1c1e";

const GLASS: Record<string, { fill: string; opacity: number }> = {
  "투명 유리": { fill: "url(#g-clear)", opacity: 1 },
  "샤틴(불투명) 유리": { fill: "#f4f4f1", opacity: 0.86 },
  "브론즈 유리": { fill: "url(#g-bronze)", opacity: 1 },
  "플루트(물결) 유리": { fill: "url(#g-flute)", opacity: 1 },
  "8mm 아트글라스": { fill: "url(#g-art)", opacity: 1 },
};

export default function DoorPreview({
  frame,
  glass,
  handle,
  pattern,
  smart,
}: {
  frame: string;
  glass: string;
  handle: string;
  pattern: string;
  smart: string[];
}) {
  const fc = swatch(frame);
  const g = GLASS[glass] ?? GLASS["투명 유리"];
  // 두 짝 문. 각 짝 x, 폭
  const leaves = [
    { x: 64, w: 136 },
    { x: 196, w: 136 },
  ];
  const T = 52; // 위
  const B = 368; // 아래
  const fw = 7; // 프레임 두께

  const muntins = (x: number, w: number) => {
    const ix = x + fw;
    const iw = w - fw * 2;
    const iy = T + fw;
    const ih = B - T - fw * 2;
    const lines: React.ReactNode[] = [];
    if (pattern === "가로 간살 2개" || pattern === "격자 간살")
      [1, 2].forEach((k) => lines.push(<rect key={`h${k}`} x={ix} y={iy + (ih * k) / 3 - 1.5} width={iw} height={3} fill={fc} />));
    if (pattern === "가로 간살 1개") lines.push(<rect key="h1" x={ix} y={iy + ih * 0.62 - 1.5} width={iw} height={3} fill={fc} />);
    if (pattern === "세로 간살 3개")
      [1, 2, 3].forEach((k) => lines.push(<rect key={`v${k}`} x={ix + (iw * k) / 4 - 1.5} y={iy} width={3} height={ih} fill={fc} />));
    if (pattern === "격자 간살") lines.push(<rect key="vc" x={ix + iw / 2 - 1.5} y={iy} width={3} height={ih} fill={fc} />);
    return lines;
  };

  return (
    <figure className="dp">
      <svg viewBox="0 0 396 420" role="img" aria-label={`${frame} 프레임, ${glass}, ${handle}, ${pattern} 문 미리보기`}>
        <defs>
          <linearGradient id="g-clear" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dfe8ea" stopOpacity=".55" />
            <stop offset=".45" stopColor="#f6f9f9" stopOpacity=".25" />
            <stop offset="1" stopColor="#cfdbde" stopOpacity=".5" />
          </linearGradient>
          <linearGradient id="g-bronze" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c6249" stopOpacity=".75" />
            <stop offset="1" stopColor="#4d3a2a" stopOpacity=".8" />
          </linearGradient>
          <pattern id="g-flute" width="7" height="10" patternUnits="userSpaceOnUse">
            <rect width="7" height="10" fill="#e9eeee" />
            <rect width="3.5" height="10" fill="#d3dcdd" />
          </pattern>
          <linearGradient id="g-art" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e7dccb" />
            <stop offset=".35" stopColor="#c9b79c" />
            <stop offset=".62" stopColor="#efe7da" />
            <stop offset="1" stopColor="#b9a68a" />
          </linearGradient>
        </defs>

        {/* 벽 · 바닥 */}
        <rect x="0" y="0" width="396" height="380" fill="#ecebe7" />
        <rect x="0" y="368" width="396" height="52" fill="#d9d3c8" />
        <rect x="56" y="44" width="284" height="324" fill="#f6f5f2" />
        {/* 천장 레일 */}
        <rect x="56" y="44" width="284" height="8" fill="#cfccc5" />

        {leaves.map((l, i) => (
          <g key={i}>
            <rect x={l.x} y={T} width={l.w} height={B - T} fill={fc} />
            <rect x={l.x + fw} y={T + fw} width={l.w - fw * 2} height={B - T - fw * 2} fill="#f6f5f2" />
            <rect x={l.x + fw} y={T + fw} width={l.w - fw * 2} height={B - T - fw * 2} fill={g.fill} opacity={g.opacity} />
            {glass === "8mm 아트글라스" && (
              <path
                d={`M${l.x + fw} ${T + 140 + i * 30} C ${l.x + 50} ${T + 90}, ${l.x + 90} ${T + 220}, ${l.x + l.w - fw} ${T + 170 - i * 20}`}
                stroke="#a28d70"
                strokeWidth="1.4"
                fill="none"
                opacity=".7"
              />
            )}
            {muntins(l.x, l.w)}
            {/* 반사 */}
            <path d={`M${l.x + fw + 8} ${T + fw} L${l.x + fw + 44} ${T + fw} L${l.x + fw + 8} ${T + 120} Z`} fill="#fff" opacity=".18" />
          </g>
        ))}

        {/* 손잡이 */}
        {handle === "일자 손잡이" && <rect x={196 + 13} y={160} width={4} height={110} rx={2} fill={fc === "#1b1c1e" ? "#4a4c4f" : "#1b1c1e"} />}
        {handle === "매립 손잡이" && <rect x={196 + 12} y={200} width={6} height={36} rx={3} fill="#00000033" />}

        {/* 스마트 표시 */}
        {smart.includes("모션 센서") && <circle cx={198} cy={30} r={4} fill="#6cbd45" />}
        {smart.length > 0 && (
          <text x={340} y={34} textAnchor="end" fontSize="11" fill="#6c716d" fontFamily="inherit">
            {smart.join(" / ")}
          </text>
        )}
      </svg>
      <figcaption>
        {frame} / {glass} / {handle} / {pattern}
      </figcaption>
    </figure>
  );
}
