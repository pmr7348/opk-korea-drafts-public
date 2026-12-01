/** 11-23 기획 EntSections.tsx 에서 ComboIcon 만 떼어 옴 — 조합 표 위에서 본 평면 그림 */
export function ComboIcon({ draw }: { draw: string }) {
  const wall = (x: number, w: number) => <rect className="cbi-wall" x={x} y={12} width={w} height={6} />;
  const leaf = (key: string, x: number, y: number, w: number, cls = "", style?: React.CSSProperties) => <rect key={key} className={`cbi-leaf ${cls}`} x={x} y={y} width={w} height={4} rx={0.6} style={style} />;
  const n = /^s(\d)/.exec(draw)?.[1];
  let body: React.ReactNode = null;
  if (n) {
    const k = Number(n);
    const fixed = draw.includes("f1");
    const total = k + (fixed ? 1 : 0);
    const span = 100;
    const step = span / total;
    const w = step + 2;
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        {Array.from({ length: total }, (_, i) => {
          const isFixed = fixed && i === total - 1;
          const x = Math.min(10 + step * i, 110 - w);
          const y = 21 + (total - 1 - i) * 4.4;
          // 움직이는 짝은 맨 오른쪽(고정이 있으면 고정 앞) 짝 위치로 모임
          const target = fixed ? 10 + step * (total - 2) : 10 + step * (total - 1);
          return isFixed ? leaf(`l${i}`, x, y, w, "fx") : leaf(`l${i}`, x, y, w, "mv", { ["--x" as string]: `${Math.min(target, 110 - w) - x}px` });
        })}
      </>
    );
  } else if (draw === "bi") {
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        {leaf("a", 10, 22, 50, "mv", { ["--x" as string]: "-40px" })}
        {leaf("b", 60, 22, 50, "mv", { ["--x" as string]: "40px" })}
      </>
    );
  } else if (draw === "fold") {
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        <path className="cbi-fold" d="M10 22H35H60H85H110" />
        <path className="cbi-fold2" d="M108 22L98 30L108 38L98 46L108 54" />
      </>
    );
  } else if (draw === "pivot") {
    body = (
      <>
        {wall(0, 30)}
        {wall(90, 30)}
        <g className="cbi-rot" style={{ transformOrigin: "60px 22px" }}>{leaf("p", 30, 20, 60)}</g>
        <circle className="cbi-axis" cx={60} cy={22} r={2.2} />
      </>
    );
  } else if (draw === "swing") {
    body = (
      <>
        {wall(0, 40)}
        {wall(80, 40)}
        <path className="cbi-arc" d="M80 20A40 40 0 0 1 40 58" />
        <g className="cbi-rot" style={{ transformOrigin: "40px 20px" }}>{leaf("s", 40, 18, 40)}</g>
        <circle className="cbi-axis" cx={40} cy={20} r={2.2} />
      </>
    );
  }
  return (
    <svg className={`cbi cbi-${draw}`} viewBox="0 0 120 60" aria-hidden="true">
      {body}
    </svg>
  );
}
