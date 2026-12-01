import { careFlow, history, smoothStory, type WhyG } from "@/content/site";
import HardwareSketch, { type HardwareSketchKind } from "@/components/site/HardwareSketch";
import PlayInView from "@/components/site/PlayInView";
import { thumb } from "@/components/site/thumb";
import Sketchy from "@/components/site/Sketchy";

/**
 * (이 사이트: 그림에 연필 필터, 11/06 — 원본 10-29 v2)
 * 브랜드 3쪽 재구성 (11/05 PM, 소비자 관점) — 사이트 결: 굵은 위 선 · 얇은 줄 · 초록 강조 · 2D 선 그림.
 * SmoothList(왜 부드럽지 · 펼친 카드 + 체감 그림) · SystemDiagram(문 한 짝 분해 그림) · CaptionGrid(설명 달린 사진)
 * · Timeline(걸어온 길) · CareFlow(문제가 생기면 3단계)
 */

/** 왜 부드럽지 그림 — 홈 「왜 이렇게 부드럽지?」와 같은 부품 손그림(HardwareSketch)을 쓴다 (11/06 PM, 그림 결 통일).
 * smoothStory 의 w(원리) → 부품 그림 */
const WHY_SKETCH: Record<WhyG, HardwareSketchKind> = { speed: "damper", link: "synchro", section: "concealed-rail", force: "roller", settle: "settle" };

/** 왜 이렇게 부드럽지 — 접지 않고 펼친 카드. 고객이 느끼는 말(q)이 제목, 이유(a)가 설명, 원리 그림(w) */
export function SmoothList() {
  return (
    <>
      <PlayInView selector=".bsm-list > li" />
    <ul className="bsm-list">
      {smoothStory.map((x, i) => (
        <li key={x.q} data-rv style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }}>
          {/* 한 묶음 = 그림(위) → 번호 · 제목 → 설명 */}
          <figure className="bsm-fig">
            <HardwareSketch kind={WHY_SKETCH[x.w]} />
          </figure>
          <p className="bsm-k">{String(i + 1).padStart(2, "0")}</p>
          <h3>{x.q}</h3>
          <p className="bsm-s">{x.a}</p>
        </li>
      ))}
    </ul>
    </>
  );
}

/** 문 한 짝 분해 그림 — 01 프레임 · 02 유리 · 03 움직이는 장치 · 04 손잡이 (정면, 조금씩 떨어뜨려 그림) */
export function SystemDiagram({ parts }: { parts: { name: string; desc: string }[] }) {
  const mark = (n: string, x: number, y: number) => (
    <g className="sd-mark">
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
          <Sketchy id="sd" wobble={1.6}>
          {/* 03 움직이는 장치 — 레일 · 롤러 두 개 · 끝 완충 장치 */}
          <g className="sd-part sd-hw">
            <rect className="sd-rail" x={30} y={18} width={300} height={10} rx={2} />
            <rect className="sd-damper" x={262} y={20.5} width={50} height={5} rx={2.5} />
            <g className="sd-roller"><rect x={78} y={30} width={26} height={12} rx={2} /><circle cx={84} cy={29} r={5} /><circle cx={98} cy={29} r={5} /></g>
            <g className="sd-roller"><rect x={186} y={30} width={26} height={12} rx={2} /><circle cx={192} cy={29} r={5} /><circle cx={206} cy={29} r={5} /></g>
            <path className="sd-guide" d="M91 42V64M199 42V64" />
          </g>
          {/* 01 프레임 */}
          <g className="sd-part sd-frame">
            <rect x={56} y={66} width={170} height={168} rx={2} />
            <rect className="sd-inner" x={66} y={76} width={150} height={148} />
          </g>
          {/* 02 유리 — 프레임에서 오른쪽으로 빼낸 판 */}
          <g className="sd-part sd-glass">
            <rect x={250} y={86} width={76} height={128} rx={1} />
            <path className="sd-glint" d="M260 112l22-16M260 132l38-28M262 196l20-14" />
            <path className="sd-guide" d="M226 150H250" />
          </g>
          {/* 04 손잡이 */}
          <g className="sd-part sd-handle">
            <rect x={196} y={128} width={6} height={44} rx={3} />
            <path className="sd-guide" d="M202 150H214" />
          </g>
          </Sketchy>
          {mark("01", 48, 236)}
          {mark("02", 288, 226)}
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
            {!it.real && <span className="sm-note">연출 이미지</span>}
          </figure>
          <b>{it.title}</b>
          <span>{it.desc}</span>
        </li>
      ))}
    </ul>
  );
}

/** 걸어온 길 — 가로 선 위 해마다 초록 점 (폰은 세로) */
export function Timeline() {
  return (
    <ol className="htl">
      {history.map((h, i) => (
        <li key={h.year} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }} className={i === history.length - 1 ? "now" : undefined}>
          <p className="htl-y">{h.year}</p>
          <i aria-hidden="true" />
          <b>{h.title}</b>
          <span>{h.desc}</span>
        </li>
      ))}
    </ol>
  );
}

/** 문제가 생기면 — 3단계 그림 (QR 찍기 · 마스터 연락 · 부품 교체) */
const FLOW_ICON = [
  // 휴대폰으로 문틀 QR
  <svg key="qr" viewBox="0 0 120 74" aria-hidden="true">
    <Sketchy id="cf" wobble={0.9}>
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
    </Sketchy>
  </svg>,
  // 마스터 연락 — 말풍선 + 사람
  <svg key="call" viewBox="0 0 120 74" aria-hidden="true">
    <Sketchy id="cf" wobble={0.9}>
    <path className="fi-floorline" d="M0 66H120" />
    <circle className="cf-head" cx={40} cy={30} r={8} />
    <path className="cf-body" d="M26 66c0-14 6-22 14-22s14 8 14 22" />
    <rect className="cf-badge" x={34} y={50} width={12} height={6} rx={1} />
    <g className="fi-m cf-bubble">
      <rect className="cf-bub" x={60} y={14} width={44} height={24} rx={6} />
      <path className="cf-bub" d="M68 38l-4 7 10-7" />
      <path className="cf-dots" d="M72 26h.1M82 26h.1M92 26h.1" />
    </g>
    </Sketchy>
  </svg>,
  // 바퀴만 바꿔 끼우기 — 레일 위 롤러 교체
  <svg key="swap" viewBox="0 0 120 74" aria-hidden="true">
    <Sketchy id="cf" wobble={0.9}>
    <rect className="fi-railbar" x={8} y={10} width={104} height={4} />
    <rect className="fi-frame" x={24} y={20} width={56} height={46} rx={1} />
    <rect className="fi-glass" x={27} y={23} width={50} height={40} />
    <circle className="fi-roller" cx={34} cy={16} r={3} />
    <g className="fi-m cf-swap"><circle className="cf-new" cx={70} cy={16} r={3.6} /></g>
    <circle className="cf-old" cx={98} cy={36} r={3.6} />
    <path className="fi-arrow" d="M94 32Q88 18 76 16" />
    <path className="fi-floorline" d="M0 66H120" />
    </Sketchy>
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
