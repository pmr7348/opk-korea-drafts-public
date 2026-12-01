/** Top-down plan of stacked sliding panels on parallel tracks. */
export default function PlanDiagram({ panels = 3, label = "평면도" }: { panels?: number; label?: string }) {
  const W = 560, x0 = 60, w = (W - 120) / panels;
  return (
    <svg viewBox={`0 0 ${W} 260`} className="w-full" role="img" aria-label={label}>
      <rect x={20} y={60} width={40} height={150} fill="#ebedef" />
      <rect x={W - 60} y={60} width={40} height={150} fill="#ebedef" />
      {Array.from({ length: panels }).map((_, i) => (
        <g key={i}>
          <line x1={x0} x2={W - 60} y1={100 + i * 22} y2={100 + i * 22} stroke="#e3e5e8" strokeDasharray="3 4" />
          <rect x={x0 + i * w - (i ? 6 : 0)} y={95 + i * 22} width={w + (i ? 6 : 0)} height={10} fill="#0e0f10" />
        </g>
      ))}
      <line x1={x0} x2={W - 60} y1={40} y2={40} stroke="#006646" />
      <line x1={x0} x2={x0} y1={34} y2={46} stroke="#006646" />
      <line x1={W - 60} x2={W - 60} y1={34} y2={46} stroke="#006646" />
      <text x={W / 2} y={30} textAnchor="middle" fontSize="12" fill="#006646" fontFamily="var(--font-display)">개구부 폭</text>
    </svg>
  );
}

export function SectionDiagram() {
  return (
    <svg viewBox="0 0 560 260" className="w-full" role="img" aria-label="단면도">
      <rect x={40} y={20} width={480} height={22} fill="#ebedef" />
      <rect x={180} y={42} width={200} height={14} fill="none" stroke="#0e0f10" strokeWidth={1.5} />
      <line x1={180} x2={380} y1={49} y2={49} stroke="#006646" strokeWidth={1.5} />
      <circle cx={240} cy={60} r={6} fill="none" stroke="#0e0f10" />
      <circle cx={320} cy={60} r={6} fill="none" stroke="#0e0f10" />
      <rect x={200} y={66} width={160} height={150} fill="rgba(0,102,70,.05)" stroke="#0e0f10" strokeWidth={2} />
      <line x1={40} x2={520} y1={226} y2={226} stroke="#0e0f10" />
      <circle cx={210} cy={226} r={3.5} fill="#006646" />
      <line x1={400} x2={400} y1={216} y2={226} stroke="#006646" />
      <text x={410} y={225} fontSize="11" fill="#006646" fontFamily="var(--font-display)">바닥 틈 4~10mm</text>
      <text x={390} y={36} fontSize="11" fill="#7a7b7e">상부 레일 · 롤러</text>
      <text x={220} y={246} fontSize="11" fill="#7a7b7e">핀 가이드</text>
    </svg>
  );
}
