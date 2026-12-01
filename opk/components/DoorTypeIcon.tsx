import type { DoorType } from "@/lib/site";

/**
 * 적용 방식 평면도(위에서 본 모습). 회색 벽 + 초록 문짝 — 대표님 3D 영상의 색 구성을 따른다.
 * 영상 원본이 오기 전 자리 표시 겸, 제품 카드 아이콘으로 쓴다.
 */
export default function DoorTypeIcon({ type, className = "" }: { type: DoorType; className?: string }) {
  const wall = "var(--wall)";
  const door = "var(--door)";
  const guide = "var(--guide)";
  const W = (x1: number, x2: number, y = 50) => <line x1={x1} y1={y} x2={x2} y2={y} stroke={wall} strokeWidth="8" strokeLinecap="square" />;
  const D = (x1: number, y1: number, x2: number, y2: number, key?: string | number) => (
    <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={door} strokeWidth="5" strokeLinecap="round" />
  );
  const arrow = (x1: number, x2: number, y: number, key?: string) => {
    const dir = x2 > x1 ? 1 : -1;
    return (
      <g key={key} stroke={guide} strokeWidth="1.6" fill="none" strokeLinecap="round">
        <line x1={x1} y1={y} x2={x2} y2={y} />
        <polyline points={`${x2 - 5 * dir},${y - 4} ${x2},${y} ${x2 - 5 * dir},${y + 4}`} />
      </g>
    );
  };

  let body: React.ReactNode = null;
  switch (type) {
    case "stacking":
      body = (
        <>
          {W(6, 24)}
          {W(136, 154)}
          {D(28, 40, 68, 40)}
          {D(42, 48, 82, 48)}
          {D(56, 56, 96, 56)}
          {arrow(110, 128, 74)}
          {arrow(128, 104, 26)}
        </>
      );
      break;
    case "overlap":
      body = (
        <>
          {W(6, 24)}
          {W(136, 154)}
          {D(26, 44, 86, 44)}
          {D(74, 56, 134, 56)}
          {arrow(70, 50, 30)}
          {arrow(90, 110, 72)}
        </>
      );
      break;
    case "synchro":
      body = (
        <>
          {W(6, 24)}
          {W(136, 154)}
          {D(30, 50, 76, 50)}
          {D(84, 50, 130, 50)}
          {arrow(66, 40, 32)}
          {arrow(94, 120, 32)}
        </>
      );
      break;
    case "pocket":
      body = (
        <>
          <line x1="6" y1="42" x2="70" y2="42" stroke={wall} strokeWidth="5" />
          <line x1="6" y1="58" x2="70" y2="58" stroke={wall} strokeWidth="5" />
          {W(140, 154)}
          {D(40, 50, 100, 50)}
          <line x1="70" y1="40" x2="70" y2="60" stroke={wall} strokeWidth="5" opacity=".5" />
          {arrow(118, 92, 32)}
        </>
      );
      break;
    case "hidden":
      body = (
        <>
          {W(6, 154)}
          <line x1="40" y1="36" x2="150" y2="36" stroke={guide} strokeWidth="1.5" strokeDasharray="3 4" />
          {D(46, 36, 104, 36)}
          {arrow(104, 130, 22)}
          <rect x="44" y="46" width="62" height="8" fill="var(--bg)" />
        </>
      );
      break;
    case "folding":
      body = (
        <>
          {W(6, 24)}
          {W(136, 154)}
          <polyline points="28,50 40,30 52,50 64,30 76,50" fill="none" stroke={door} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          <line x1="80" y1="50" x2="132" y2="50" stroke={guide} strokeWidth="1.5" strokeDasharray="3 4" />
          {arrow(112, 88, 70)}
        </>
      );
      break;
    case "pivot":
      body = (
        <>
          {W(6, 34)}
          {W(126, 154)}
          {D(56, 72, 104, 28)}
          <circle cx="80" cy="50" r="3.5" fill={guide} />
          <path d="M 108 42 A 30 30 0 0 1 102 72" fill="none" stroke={guide} strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M 52 58 A 30 30 0 0 1 58 28" fill="none" stroke={guide} strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      );
      break;
    case "swing":
      body = (
        <>
          {W(6, 40)}
          {W(120, 154)}
          {D(42, 52, 74, 16)}
          <path d="M 118 50 A 76 76 0 0 0 76 14" fill="none" stroke={guide} strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="42" cy="52" r="3.5" fill={guide} />
        </>
      );
      break;
  }

  return (
    <svg viewBox="0 0 160 90" className={`door-icon ${className}`} aria-hidden="true">
      {body}
    </svg>
  );
}
