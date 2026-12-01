import { careFlow, history, smoothStory, type WhyG } from "@/content/site";
import { thumb } from "@/components/site/thumb";

/**
 * 브랜드 3쪽 재구성 (11/05 PM, 소비자 관점) — 사이트 결: 굵은 위 선 · 얇은 줄 · 초록 강조 · 2D 선 그림.
 * SmoothList(왜 부드럽지 · 펼친 카드 + 체감 그림) · SystemDiagram(문 한 짝 분해 그림) · CaptionGrid(설명 달린 사진)
 * · Timeline(걸어온 길) · CareFlow(문제가 생기면 3단계)
 */

/**
 * 왜 부드럽지 원리 그림 (11/05 PM 2차) — 문 정면을 반복하지 않고, 그림마다 「이유」가 주인공:
 * speed 속도 그래프(일반 문은 벽에 쾅 · OPK 는 끝에서 0으로) · link 위에서 본 연동(한 장을 밀면 차례로 따라옴)
 * · section 옆 단면(천장 속 레일 · 평평한 바닥) · force 힘 화살표(무게는 바퀴로, 손끝은 가볍게) · settle 흔들림 그래프(튀지 않고 한 번에)
 * 선 그림 결 · 초록 = OPK · 회색 점선 = 일반 문(비교). viewBox 120×74 — .fi 칸 크기 그대로
 */
const SPEED_PATH = "M10 24H58C78 24 88 56 102 61";
const WHY: Record<WhyG, React.ReactNode> = {
  speed: (
    <>
      <path className="wi-axis" d="M10 10V62H104" />
      <rect className="fi-wallbox" x={104} y={10} width={8} height={52} />
      <path className="wi-base" d="M10 24H100V62" />
      <path className="wi-burst" d="M100 16l-5-6M101 24H93M100 32l-5 6" />
      <path className="wi-line" d={SPEED_PATH} pathLength={1} />
      <circle className="wi-dot" r={3} style={{ offsetPath: `path("${SPEED_PATH}")` }} />
    </>
  ),
  link: (
    <>
      <rect className="fi-wallbox" x={4} y={12} width={112} height={6} />
      <path className="wi-track" d="M10 28H110M10 38H110M10 48H110" />
      <rect className="wi-pane" x={78} y={25} width={30} height={6} rx={1} />
      <g className="wi-m wi-l2">
        <rect className="wi-pane" x={46} y={35} width={30} height={6} rx={1} />
        <path className="wi-tie" d="M76 38h4" />
      </g>
      <g className="wi-m wi-l1">
        <rect className="wi-pane on" x={14} y={45} width={30} height={6} rx={1} />
        <path className="wi-tie" d="M44 48h4" />
        <circle className="wi-finger" cx={10} cy={48} r={3.4} />
      </g>
      <path className="fi-arrow" d="M30 62H58M54 58l4 4-4 4" />
    </>
  ),
  section: (
    <>
      <rect className="fi-slab" x={0} y={0} width={120} height={14} />
      <rect className="wi-recess" x={36} y={6} width={48} height={10} />
      <g className="wi-m wi-roll">
        <circle className="wi-roller" cx={54} cy={11} r={3} />
        <circle className="wi-roller" cx={66} cy={11} r={3} />
        <path className="fi-hook" d="M60 14V20" />
        <rect className="wi-door" x={56} y={20} width={8} height={40} rx={1} />
      </g>
      <path className="wi-floor" d="M6 64H114" />
      <g className="wi-no">
        <path className="wi-groove" d="M86 72h6v-4h4v4h6" />
        <path className="wi-x" d="M88 58l12 8M100 58l-12 8" />
      </g>
    </>
  ),
  force: (
    <>
      <rect className="fi-railbar" x={14} y={56} width={92} height={3} />
      <rect className="fi-frame" x={40} y={8} width={40} height={44} rx={1} />
      <rect className="fi-glass" x={43} y={11} width={34} height={38} />
      <circle className="wi-roller" cx={50} cy={54} r={3.2} />
      <circle className="wi-roller" cx={70} cy={54} r={3.2} />
      <path className="wi-weight" d="M60 18V42M53 35l7 8 7-8" />
      <g className="wi-m wi-touch">
        <path className="fi-finger" d="M18 30h12.5a2.5 2.5 0 0 1 0 5H18" />
        <path className="wi-light" d="M33 26h6M37 24l2 2-2 2" />
      </g>
      <path className="fi-floorline" d="M0 66H120" />
    </>
  ),
  settle: (
    <>
      <path className="wi-axis" d="M10 10V62" />
      <path className="wi-zero" d="M10 36H112" />
      <rect className="fi-wallbox" x={4} y={30} width={6} height={12} />
      <path className="wi-base" d="M112 12C80 12 64 36 52 36S40 22 34 30 26 44 22 36 16 30 10 36" />
      <path className="wi-line" d="M112 60C84 60 60 40 40 37S20 36 10 36" pathLength={1} />
    </>
  ),
};

export function WhyIcon({ w }: { w: WhyG }) {
  return (
    <svg className={`fi wi wi-${w}`} viewBox="0 0 120 74" aria-hidden="true">
      {WHY[w]}
    </svg>
  );
}

/** 왜 이렇게 부드럽지 — 접지 않고 펼친 카드. 고객이 느끼는 말(q)이 제목, 이유(a)가 설명, 원리 그림(w) */
export function SmoothList() {
  return (
    <ul className="bsm-list">
      {smoothStory.map((x, i) => (
        <li key={x.q} data-rv style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}>
          {/* 한 묶음 = 그림(위) → 번호 · 제목 → 설명 */}
          <figure className="bsm-fig">
            <WhyIcon w={x.w} />
          </figure>
          <p className="bsm-k">{String(i + 1).padStart(2, "0")}</p>
          <h3>{x.q}</h3>
          <p className="bsm-s">{x.a}</p>
        </li>
      ))}
    </ul>
  );
}

/** 문 한 짝 분해 그림 — 01 프레임 · 02 유리 · 03 움직이는 장치 · 04 손잡이 (정면, 조금씩 떨어뜨려 그림) */
export function SystemDiagram({ parts }: { parts: { name: string; desc: string }[] }) {
  const mark = (n: string, x: number, y: number) => (
    <g className={`sd-mark sd-m${n}`}>
      <circle cx={x} cy={y} r={9} />
      <text x={x} y={y + 3.5} textAnchor="middle">
        {n}
      </text>
    </g>
  );
  return (
    <div className="sd">
      <figure className="sd-fig" data-rv>
        <svg viewBox="0 0 360 250" aria-hidden="true">
          {/* 11-10 디테일 추가: 레일 단면 · 끝마개 · 고정 나사 · 롤러 축 · 완충 피스톤 · 프레임 모서리 이음 · 유리 두께 · 손잡이 고정부 · 이름표 · 치수선 */}
          {/* 03 움직이는 장치 — 레일 · 롤러 두 개 · 끝 완충 장치 */}
          <g className="sd-part sd-hw">
            <rect className="sd-rail" x={30} y={18} width={300} height={10} rx={2} />
            <path className="sd-fine" d="M30 22.5H330" />
            <rect className="sd-cap" x={27} y={17} width={4} height={12} rx={1} />
            <rect className="sd-cap" x={329} y={17} width={4} height={12} rx={1} />
            {[60, 140, 240, 310].map((x) => (
              <g key={x} className="sd-screw"><circle cx={x} cy={14} r={2.2} /><path d={`M${x - 1.4} 14h2.8`} /></g>
            ))}
            <rect className="sd-damper" x={262} y={20.5} width={50} height={5} rx={2.5} />
            <path className="sd-piston" d="M268 23H300M300 21.2v3.6" />
            {[78, 186].map((x) => (
              <g key={x} className="sd-roller">
                <rect x={x} y={30} width={26} height={12} rx={2} />
                <circle cx={x + 6} cy={29} r={5} />
                <circle cx={x + 20} cy={29} r={5} />
                <circle className="sd-axle" cx={x + 6} cy={29} r={1.3} />
                <circle className="sd-axle" cx={x + 20} cy={29} r={1.3} />
                <path className="sd-fine" d={`M${x + 4} 37h18`} />
              </g>
            ))}
            <path className="sd-guide" d="M91 42V64M199 42V64" />
            <text className="sd-lab" x={262} y={11}>완충 장치</text>
            <text className="sd-lab" x={110} y={50}>롤러</text>
          </g>
          {/* 01 프레임 */}
          <g className="sd-part sd-frame">
            <rect x={56} y={66} width={170} height={168} rx={2} />
            <rect className="sd-inner" x={66} y={76} width={150} height={148} />
            <path className="sd-fine" d="M56 66l10 10M226 66l-10 10M56 234l10-10M226 234l-10-10" />
            <circle className="sd-axle" cx={91} cy={70} r={1.6} />
            <circle className="sd-axle" cx={199} cy={70} r={1.6} />
            <text className="sd-lab" x={74} y={92}>알루미늄 프레임</text>
          </g>
          {/* 02 유리 — 프레임에서 오른쪽으로 빼낸 판 (두께 보이게 옆면) */}
          <g className="sd-part sd-glass">
            <path className="sd-edge" d="M326 86l4 3v128l-4-3z" />
            <rect x={250} y={86} width={76} height={128} rx={1} />
            <path className="sd-guide" d="M226 150H250" />
            <path className="sd-dim" d="M250 222H330M250 219v6M330 219v6" />
            <text className="sd-lab" x={272} y={232}>8mm 유리</text>
          </g>
          {/* 04 손잡이 */}
          <g className="sd-part sd-handle">
            <rect x={196} y={128} width={6} height={44} rx={3} />
            <rect className="sd-mount" x={194.5} y={133} width={9} height={3} rx={1} />
            <rect className="sd-mount" x={194.5} y={164} width={9} height={3} rx={1} />
            <path className="sd-guide" d="M202 150H214" />
          </g>
          {mark("01", 48, 236)}
          {mark("02", 288, 244)}
          {mark("03", 22, 23)}
          {mark("04", 199, 186)}
        </svg>
      </figure>
      <ol className="sd-list">
        {parts.map((p, i) => (
          <li key={p.name} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <b>{p.name}</b>
            <span>{p.desc}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 설명 달린 사진 줄 — 사진만 늘어놓지 않고 무엇을 보여 주는지 한 줄씩 */
export function CaptionGrid({ items }: { items: { src: string; title: string; desc: string; real?: boolean }[] }) {
  return (
    <ul className="cg" data-rv>
      {items.map((it) => (
        <li key={it.src}>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(it.src)} alt="" loading="lazy" decoding="async" />
            {!it.real && <span className="sbx-image-note">AI 연출 이미지</span>}
          </figure>
          <b>{it.title}</b>
          <span>{it.desc}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * 걸어온 길 — 11-11: 한 줄 6칸이 답답해서 3칸씩 두 줄. 윗줄은 왼쪽 → 오른쪽, 오른쪽 끝에서 둥글게 꺾여(⊃)
 * 아랫줄은 오른쪽 → 왼쪽으로 이어진다. 선은 왼쪽부터 그려지고 해마다 점 · 글이 차례로 (폰은 세로 한 줄)
 */
export function Timeline() {
  const rows = [history.slice(0, 3), history.slice(3)];
  return (
    <div className="hsn" data-rv>
      <i className="hsn-turn" aria-hidden="true" />
      {rows.map((row, r) => (
        <ol key={r} className={`hsn-row${r ? " rev" : ""}`} start={r * 3 + 1}>
          {row.map((h, k) => {
            const i = r * 3 + k;
            return (
              <li key={h.year} style={{ ["--d" as string]: `${0.2 + i * 0.3}s` }} className={i === history.length - 1 ? "now" : undefined}>
                <p className="hsn-y">{h.year}</p>
                <i aria-hidden="true" />
                <b>{h.title}</b>
                <span>{h.desc}</span>
              </li>
            );
          })}
        </ol>
      ))}
    </div>
  );
}

/** 문제가 생기면 — 3단계 그림 (QR 찍기 · 마스터 연락 · 부품 교체) */
const FLOW_ICON = [
  // 휴대폰으로 문틀 QR
  <svg key="qr" viewBox="0 0 120 74" aria-hidden="true">
    <path className="fi-floorline" d="M0 66H120" />
    <rect className="fi-frame" x={62} y={8} width={34} height={58} rx={1} />
    <rect className="fi-glass" x={65} y={11} width={28} height={52} />
    <g className="cf-qr"><rect x={70} y={26} width={14} height={14} /><path d="M73 29h3v3h-3zM78 29h3v3h-3zM73 34h3v3h-3zM79 35h2v2h-2z" /></g>
    <g className="fi-m cf-phone">
      <rect className="cf-ph" x={22} y={20} width={22} height={38} rx={4} />
      <rect className="cf-scr" x={25} y={25} width={16} height={26} rx={1.5} />
      <path className="cf-scan" d="M28 30h4M28 30v4M38 30h-4M38 30v4M28 46h4M28 46v-4M38 46h-4M38 46v-4" />
    </g>
    <path className="fi-arrow" d="M48 33H62" />
  </svg>,
  // 마스터 연락 — 말풍선 + 사람
  <svg key="call" viewBox="0 0 120 74" aria-hidden="true">
    <path className="fi-floorline" d="M0 66H120" />
    <circle className="cf-head" cx={40} cy={30} r={8} />
    <path className="cf-body" d="M26 66c0-14 6-22 14-22s14 8 14 22" />
    <rect className="cf-badge" x={34} y={50} width={12} height={6} rx={1} />
    <g className="fi-m cf-bubble">
      <rect className="cf-bub" x={60} y={14} width={44} height={24} rx={6} />
      <path className="cf-bub" d="M68 38l-4 7 10-7" />
      <path className="cf-dots" d="M72 26h.1M82 26h.1M92 26h.1" />
    </g>
  </svg>,
  // 바퀴만 바꿔 끼우기 — 레일 위 롤러 교체
  <svg key="swap" viewBox="0 0 120 74" aria-hidden="true">
    <rect className="fi-railbar" x={8} y={10} width={104} height={4} />
    <rect className="fi-frame" x={24} y={20} width={56} height={46} rx={1} />
    <rect className="fi-glass" x={27} y={23} width={50} height={40} />
    <circle className="fi-roller" cx={34} cy={16} r={3} />
    <g className="fi-m cf-swap"><circle className="cf-new" cx={70} cy={16} r={3.6} /></g>
    <circle className="cf-old" cx={98} cy={36} r={3.6} />
    <path className="fi-arrow" d="M94 32Q88 18 76 16" />
    <path className="fi-floorline" d="M0 66H120" />
  </svg>,
];

export function CareFlow() {
  return (
    <ol className="cfl">
      {careFlow.map((s, i) => (
        <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <div className="cfl-fig">{FLOW_ICON[i]}</div>
          <p className="mfeel-k">
            <em>{String(i + 1).padStart(2, "0")}</em>
          </p>
          <b>{s.title}</b>
          <span>{s.desc}</span>
        </li>
      ))}
    </ol>
  );
}
