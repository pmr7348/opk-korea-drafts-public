import type { MethodGuide } from "@/content/methodGuide";

/**
 * 11-17: 「크기 · 기간 · 가격」을 그림으로 — 글자만으로는 우리 집과 비교 · 순서 감각이 어렵던 것.
 * ① 크기: 문 정면(문짝 수만큼) + 폭 범위 · 최대 높이 화살표 + 사람(170cm) 실루엣 — 실제 비율
 * ② 기간: 상담 · 실측 → 제작 → 설치 → 완료 타임라인 (막대 길이 = 실제 날수 비율, 너무 짧은 칸은 최소 폭)
 * ③ 가격: 시작가 + 가격이 달라지는 요소 칩
 * 값은 methodGuide(가안) 문자열에서 숫자를 읽어 그린다 — 데이터가 확정되면 그림도 같이 바뀜.
 */
/** Blender 크기 배경이 있는 방식 (public/media/config/size-<방식>.webp) */
const SIZE_BG = new Set(["perfect-sliding", "two-panel-sliding", "bi-parting-sliding", "pocket", "hidden-hanger", "folding", "pivot", "swing"]);

const nums = (s: string) => (s.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);

function sizeOf(g: MethodGuide) {
  const w = nums(g.size.w);
  const h = nums(g.size.h);
  const panels = Number(g.price.match(/(\d)짝/)?.[1] ?? 1);
  return { wMin: w[0] ?? 0.9, wMax: w[1] ?? w[0] ?? 0.9, hMax: h[0] ?? 2.4, panels };
}

/** 「약 2 ~ 3주」 · 「반나절 ~ 하루」 · 「2 ~ 3일」 → 날수 (큰 쪽) */
function daysOf(s: string) {
  const n = nums(s);
  const big = n.length ? Math.max(...n) : 0;
  if (/주/.test(s)) return big * 7;
  if (/일/.test(s) && big) return big;
  if (/하루/.test(s)) return 1;
  if (/반나절/.test(s)) return 0.5;
  return big || 1;
}

function SizeFigure({ g, methodName, bg }: { g: MethodGuide; methodName: string; bg?: string }) {
  const { wMin, wMax, hMax, panels } = sizeOf(g);
  // 11-25 폰 QA: 오른쪽 높이 글자(「최대 2.7m」)가 그림 끝(380)에서 잘리던 것 — 문 폭 최대 180 → 160, 시작 116 → 108 로 글자 자리 확보
  const VW = 380, VH = 270, floor = 228, left = 108;
  const k = Math.min(178 / hMax, 160 / wMax); // px per m — 오른쪽 높이 글자 자리를 남김
  const dw = wMax * k, dh = hMax * k, top = floor - dh;
  const pw = dw / panels;
  const person = 1.7 * k;
  const minW = wMin * k;
  return (
    <svg className="fv-size" viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={`${methodName} 설치 가능한 폭 ${g.size.w}, 높이 ${g.size.h}`}>
      {/* 11-17: 배경 = Blender 정면(원근 없음) 렌더 — 같은 좌표라 아래 치수선이 그대로 맞음. 없으면 2D 도형 */}
      {bg && <image href={bg} x="0" y="0" width={VW} height={VH} preserveAspectRatio="none" />}
      {!bg && <path className="fv-floor" d={`M8 ${floor}H${VW - 8}`} />}
      {/* 사람 170cm */}
      {!bg && (<g className="fv-person" transform={`translate(52 ${floor - person})`}>
        <circle cx="0" cy={person * 0.075} r={person * 0.068} />
        <rect x={-person * 0.105} y={person * 0.16} width={person * 0.21} height={person * 0.4} rx={person * 0.06} />
        <rect x={-person * 0.085} y={person * 0.5} width={person * 0.075} height={person * 0.5} rx={person * 0.03} />
        <rect x={person * 0.01} y={person * 0.5} width={person * 0.075} height={person * 0.5} rx={person * 0.03} />
      </g>)}
      <text className="fv-cap" x="52" y={floor + 18} textAnchor="middle">170cm</text>
      {/* 문 (문짝 수만큼) */}
      {!bg && Array.from({ length: panels }, (_, i) => (
        <g key={i}>
          <rect className="fv-frame" x={left + i * pw} y={top} width={pw} height={dh} />
          <rect className="fv-glass" x={left + i * pw + 3} y={top + 3} width={pw - 6} height={dh - 6} />
        </g>
      ))}
      {/* 최소 폭 (점선) */}
      {wMin < wMax && (
        <g>
          <rect className="fv-min" x={left} y={top + 10} width={minW} height={dh - 10} />
          <text className="fv-min-t" x={left + 6} y={top + 26}>최소 폭 {wMin}m</text>
        </g>
      )}
      {/* 폭 화살표 */}
      <g className="fv-dim">
        <path d={`M${left} ${floor + 14}H${left + dw}M${left + 6} ${floor + 10}l-6 4 6 4M${left + dw - 6} ${floor + 10}l6 4-6 4`} />
        <text x={left + dw / 2} y={floor + 34} textAnchor="middle">
          폭 {g.size.w.replace(/\s*\(.*\)/, "")}
        </text>
      </g>
      {/* 높이 화살표 */}
      <g className="fv-dim">
        <path d={`M${left + dw + 16} ${top}V${floor}M${left + dw + 12} ${top + 6}l4-6 4 6M${left + dw + 12} ${floor - 6}l4 6 4-6`} />
        <text x={left + dw + 24} y={top + dh / 2 + 4}>{g.size.h}</text>
      </g>
      {panels > 1 && (
        <text className="fv-cap" x={left + dw / 2} y={top - 8} textAnchor="middle">
          {panels}짝, 폭 {wMax}m일 때
        </text>
      )}
    </svg>
  );
}

function Timeline({ g }: { g: MethodGuide }) {
  const steps = [
    { k: "실측", t: "집 방문", d: 1 } /* 04 #12: 상담은 쇼룸 · 전화로도 하므로 집 방문은 실측만 */,
    { k: "제작", t: g.install.make.replace(/^실측 후\s*/, ""), d: daysOf(g.install.make) },
    { k: "설치", t: g.install.day, d: daysOf(g.install.day) },
  ];
  const total = steps.reduce((a, s) => a + s.d, 0);
  return (
    <div className="fv-time" role="img" aria-label={`실측 집 방문 1회, 제작 ${steps[1].t}, 설치 ${steps[2].t}`}>
      <ol>
        {steps.map((s, i) => (
          <li key={s.k} className={`s${i}`} style={{ flexGrow: Math.max(s.d / total, 0.16) }}>
            <i />
            <b>{s.k}</b>
            <span>{s.t}</span>
          </li>
        ))}
        <li className="fv-done">
          <i />
          <b>완료</b>
        </li>
      </ol>
      <p className="fv-note">
        {steps[2].d <= 1
          ? "우리 집에서 하는 공사는 설치 날 하루 안팎이에요. 나머지는 공장에서 만들어요."
          : `${/벽 공사/.test(g.install.day) ? "벽" : "천장"} 공사까지 하면 우리 집에서 하는 공사는 ${g.install.day.replace(/.*(포함|까지)\s*/, "")} 걸려요. ${/벽 공사/.test(g.install.day) ? "벽" : "천장"} 공사 비용은 가격에 들어 있지 않아요.`} {/* 04 #42 (가) PH-046 */}
      </p>
    </div>
  );
}

export default function FactsVisual({ g, methodName, extra, slug, note }: { g: MethodGuide; methodName: string; extra?: string[]; slug?: string; note?: string }) {
  // 03 #23: 상담 전에 구간(크기 · 유리 · 설치 조건)과 같은 요인으로
  const ups = ["크기", "유리 종류", "간살과 무늬", "스마트 기능", ...(/벽 공사/.test(g.price) ? ["벽 공사"] : /천장 공사/.test(g.price) ? ["천장 공사"] : []), ...(extra ?? [])];
  // 03 #22: 「3짝 / 폭 2.4m 기준 약 250만원대부터 (…)」 → 기준(머리)과 금액(값)으로 나눔
  const pm = g.price.match(/^(.*?) 기준 (약 [^(]+?)( \(.+\))?$/);
  const priceBase = pm ? `${pm[1].replace(" / ", ", ")}, ` : "";
  const priceVal = pm ? `${pm[2]}${pm[3] ?? ""}` : g.price;
  return (
    <div className="fv">
      <figure className="fv-box fv-box-size">
        <figcaption>
          <b>크기</b>
          <span>설치 가능한 폭 {g.size.w} / 높이 {g.size.h}</span>
        </figcaption>
        <SizeFigure g={g} methodName={methodName} bg={slug && SIZE_BG.has(slug) ? `/media/config/size-${slug}.webp` : undefined} />
        <p className="fv-side">필요한 자리: {g.size.side}</p>
      </figure>
      <div className="fv-col">
        <div className="fv-box">
          <p className="fv-h">
            <b>기간</b>
            <span>실측부터 설치까지</span>
          </p>
          <Timeline g={g} />
        </div>
        <div className="fv-box">
          <p className="fv-h">
            <b>가격</b>
            <span>{priceBase}투명 유리, 간살 없는 문 기준</span>{/* 11-19 04 #38: 「기본 구성」이 디자인 구성으로 읽혀 기준을 드러냄 */}
          </p>
          <p className="fv-price">{priceVal}</p>
          {note && <p className="fv-side fv-note">{note}</p>}
          {/* (가) PH-040 — 가격에 들어가는 것. 03 #30: 「최종 가격은 실측 뒤」는 상담 전에 03 칸에만 */}
          <p className="fv-side">제품, 설치비, 부가세를 포함한 값이에요.</p>
          {/* 11-19: 누르는 버튼처럼 보이던 「+ 칩」 → 글 한 줄. 무엇을 고르냐에 따라 값이 바뀌는지 알려 주는 정보일 뿐 */}
          <p className="fv-ups-line">
            <b>가격이 달라지는 것</b>
            <span>{ups.join(", ")}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
