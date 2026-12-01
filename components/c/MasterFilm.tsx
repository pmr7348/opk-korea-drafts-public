"use client";

import Link from "next/link";
import Btn from "@/components/r/Btn";
import { useEffect, useRef, useState } from "react";
import { consultTerms, liveMethods, masterInfo } from "@/content/site";
import { thumb } from "@/components/site/thumb";
// 손 사진(mh-hand) 속 휴대폰 화면 자리 — 사진 폭 · 높이에 대한 % (흰 화면을 찾아 잰 값)
import SCREEN from "@/content/masterScreen.json";

/**
 * 11-17 (3): 엔터프라이즈 › OPK 마스터 — 레퍼런스 launch.joinautopilot.com 구성.
 * 어두운 시네마틱 실사 + 떠 있는 유리 UI 카드 · 손에 든 휴대폰 고정 장면(01 · 02 · 03) · 실사 위 곡선을 따라 흐르는 진행
 * · 흰 섹션 큰 숫자 · 흐르는 문 이름 띠 · FAQ · 풍경 + 떠 있는 휴대폰 마무리.
 * 앱 화면 = github.com/pmr7348/opk-master-technician 캡처. 금액 · 기한 = PRD 「가 값」. 모양 = master-film.css
 */
const A = "/media/master-app";
const F = "/media/master-film";
const JOIN = "/enterprise/contact?type=%EC%8B%9C%EA%B3%B5+%EA%B8%B0%EC%82%AC+%28OPK+%EB%A7%88%EC%8A%A4%ED%84%B0%29";

function useScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const up = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      el.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / Math.max(1, el.offsetHeight - vh))).toFixed(4));
      el.style.setProperty("--v", Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))).toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(up);
    };
    up();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return ref;
}

const Arr = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mf-arr">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

/* 휴대폰 — 검정 본체 · 얇은 금속 테두리 · 균일한 베젤(px) · 화면은 앱 캡처 비율(390:844) 그대로 · 측면 버튼 · 유리 반사 */
function Device({ src, className = "", alt = "", list }: { src: string; className?: string; alt?: string; list?: { s: string; on: boolean }[] }) {
  return (
    <div className={`mf-dev ${className}`}>
      <i className="mf-dev-btn a" />
      <i className="mf-dev-btn b" />
      <i className="mf-dev-btn c" />
      <i className="mf-dev-btn d" />
      <div className="mf-dev-body">
        <div className="mf-dev-scr">
          {list ? (
            list.map((x) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={x.s} src={`${A}/${x.s}.webp`} alt={x.on ? alt : ""} loading="lazy" className={x.on ? "on" : undefined} />
            ))
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${A}/${src}.webp`} alt={alt} loading="lazy" className="on" />
          )}
          <i className="mf-dev-glare" />
          <i className="mf-dev-island" />
        </div>
      </div>
    </div>
  );
}

/* 유리 카드 */
function Glass({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`mf-glass ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ① 첫 화면 */
const FLOAT = [
  { x: 64, y: 16, z: 1, r: -6, c: <><small>새 주문 / 시공</small><b>85,000원</b><span>정자동 / 6.4km</span></> }, // (가) PH-084 수수료 15% 뺀 금액
  { x: 78, y: 34, z: 0.7, r: 8, c: <><small>마감까지</small><b className="o">14:32</b><span>남은 시간</span></> }, // (가) PH-085 수락 마감 15분
  { x: 58, y: 58, z: 0.85, r: 5, c: <><small>오늘 일정</small><b>오전 9시 실측</b><span>분당구 정자동 / 여닫이 1짝</span></> },
  { x: 82, y: 64, z: 0.6, r: -9, c: <><small>이번 주 받을 돈</small><b>117,500원</b><span>매주 수요일 지급</span></> }, // (가) PH-029
  { x: 70, y: 74, z: 0.9, r: 4, c: <><small>사진</small><b className="g">5 / 5 찍었어요</b><span>얼굴 / 서류 자동 가림</span></> },
  { x: 90, y: 14, z: 0.5, r: 10, c: <><small>도착</small><b>도착했어요</b><span>방문 당일</span></> },
];
export function MfHero() {
  const ref = useScroll<HTMLElement>();
  return (
    <section ref={ref} className="mf-hero" aria-labelledby="mf-hero-h">
      <div className="mf-hero-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mf-hero-bg" src={`${F}/mh-portrait.webp`} alt="" />
        {/* 11-24 M-03: AI 로 만든 배경 사진 표시 */}
        <span className="sg-note mf-ai">AI 연출 이미지</span>
        <div className="mf-dots" aria-hidden="true" />
        <div className="mf-float" aria-hidden="true">
          {FLOAT.map((f, i) => (
            <Glass key={i} className="mf-fc" style={{ left: `${f.x}%`, top: `${f.y}%`, ["--z" as string]: f.z, ["--r" as string]: `${f.r}deg`, ["--i" as string]: i }}>
              {f.c}
            </Glass>
          ))}
        </div>
        <div className="mf-hero-lead">
          <p>
            OPK 문 시공을 맡을 시공 기사를 찾습니다.
            <br />
            교육과 평가를 통과하면 내 지역 주문을 받습니다.
          </p>
          <span>OPK 마스터(OPK 교육과 평가를 통과한 시공 기사)는 OPK MASTER 앱으로 주문을 받고, 현장을 기록하고, 건별로 정산받습니다. 앱은 2027년 상반기에 출시합니다.</span>{/* (가) PH-055 */}
        </div>
        <h1 id="mf-hero-h" className="mf-word" aria-label="OPK MASTER 앱(기사용)">
          <span aria-hidden="true">OPK</span> <span aria-hidden="true">Master</span>
        </h1>
        <Btn href={JOIN} look="light" className="mf-hero-cta">관심 등록</Btn>
        <p className="mf-badge">
          <i />
          2027년 상반기 출시 예정 / 화면은 개발 중인 예시{/* (가) PH-055 */}
        </p>
      </div>
    </section>
  );
}

/* 사각형(0,0 ~ w,h) → 사진 속 화면 네 꼭짓점으로 보내는 원근 변형(CSS matrix3d) */
function quadMatrix(w: number, h: number, q: number[][]) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [];
  const bv: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    bv.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    bv.push(v);
  }
  // 가우스 소거
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [bv[c], bv[p]] = [bv[p], bv[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k];
      bv[r] -= f * bv[c];
    }
  }
  const [a, b, c2, d, e, f, g, hh] = bv.map((v, i) => v / A[i][i]);
  return `matrix3d(${a},${d},0,${g},${b},${e},0,${hh},0,0,1,0,${c2},${f},0,1)`;
}
// 사진 속 화면 꼭짓점(사진 크기 비율) — 테두리 쪽으로 조금씩 넓혀 베젤을 얇게(왼 · 위 · 아래 약 8~10px, 오른쪽은 원래 얇아 1px)
const PW = 1672, PH = 941;
const EXP = { l: 0, r: 0, t: 0, b: 0 }; // 11-17: 테두리 넓혀 덮기 취소 — 사진 속 원래 화면 영역 그대로 (PM: 처음 버전이 더 좋음)
const QUAD = (SCREEN.quad as number[][]).map(([x, y], i) => [x + (i === 0 || i === 3 ? -EXP.l : EXP.r), y + (i < 2 ? -EXP.t : EXP.b)]);

/* ② 손에 든 휴대폰 — 단계 3 */
const STEPS = [
  {
    t: "주문 받기",
    d: "받는 돈과 거리, 희망 날짜를 한 화면에서 보고 정합니다. 희망 날짜가 맞지 않으면 다른 날짜를 제안할 수 있습니다.",
    s: "offer",
    cards: [
      { x: -66, y: 18, c: <><small>받는 돈</small><b>85,000원</b><span>시공비 100,000원 − 수수료 15,000원</span></> }, // (가) PH-084
      { x: -62, y: 44, c: <><small>거리</small><b>6.4km</b><span>정자동 / 아파트</span></> },
      { x: -66, y: 70, c: <><small>희망 날짜</small><b>11월 26일(목) 오후</b><span>내 일정과 안 겹쳐요</span></> },
    ],
  },
  {
    t: "현장 기록",
    d: "촬영 동의, 현장 체크, 치수, 지정 각도 사진, 견적 순서로 기록합니다. 빈 칸이 있으면 다음 단계로 넘어가지 않습니다.",
    s: "photos",
    cards: [
      { x: -36, y: 22, c: <><small>가운데 치수</small><b>폭 902 × 높이 2,101mm</b><span>위아래 차이 경고</span></> },
      { x: -64, y: 48, c: <><small>OPK 카메라</small><b className="g">얼굴 가림 1</b><span>올리기 전에 기기 안에서</span></> },
      { x: -28, y: 74, c: <><small>촬영 동의</small><b>동의했어요</b><span>QR / 문자로 요청</span></> },
    ],
  },
  {
    t: "건별 정산",
    d: "고객 확인으로 완료된 주문은 매주 수요일에 지급합니다. 언제, 얼마가, 왜 들어오는지 건별로 보여 주고, 분쟁이 생기면 그 주문만 보류합니다.", // (가) PH-029 — 11-19 21 #3: 지급 주기를 본문 글자로
    s: "settle",
    cards: [
      { x: -34, y: 20, c: <><small>이번 주 받을 돈</small><b>117,500원</b><span>다음 지급 12월 9일(수)</span></> }, // (가) PH-029 매주 수요일
      { x: -62, y: 46, c: <><small>받은 돈</small><b>224,000원</b><span>2건</span></> },
      { x: -26, y: 72, c: <><small>보류된 돈</small><b className="g">0원</b><span>그 주문만 보류</span></> },
    ],
  },
];
export function MfSteps() {
  const ref = useScroll<HTMLElement>();
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const p = Number(el.style.getPropertyValue("--p") || 0);
      setK(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length * 0.999)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [ref]);
  const st = STEPS[k];
  const hand = useRef<HTMLDivElement>(null);
  const [mx, setMx] = useState("");
  useEffect(() => {
    const el = hand.current;
    if (!el) return;
    const fit = () => setMx(quadMatrix(390, 844, QUAD.map(([x, y]) => [x * el.offsetWidth, y * el.offsetHeight])));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <section ref={ref} className="mf-steps" aria-label="앱으로 하는 일 세 가지" id="mf-steps">
      <div className="mf-steps-stage">
        <div ref={hand} className="mf-hand" style={{ ["--sl" as string]: `${SCREEN.l}%`, ["--st" as string]: `${SCREEN.t}%`, ["--sw" as string]: `${SCREEN.w}%`, ["--sh" as string]: `${SCREEN.h}%` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mf-hand-bg" src={`${F}/mh-hand.webp`} alt="" />
          {/* 11-24 M-03: AI 로 만든 배경 사진 표시 */}
          <span className="sg-note mf-ai">AI 연출 이미지</span>
          {/* 앱 화면 — 390 × 844 상자를 원근 변형으로 사진 속 화면에 딱 맞춤 */}
          <div className="mf-hand-q" style={{ transform: mx }}>
            {STEPS.map((x, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={x.s} src={`${A}/${x.s}.webp`} alt={i === k ? `${x.t} 앱 화면` : ""} className={i === k ? "on" : undefined} />
            ))}

          </div>
          <div className="mf-hand-scr">
            <div className="mf-hand-cards" key={k}>
              {st.cards.map((c, i) => (
                <Glass key={i} className="mf-sc" style={{ left: `${c.x}%`, top: `${c.y}%`, ["--i" as string]: i }}>
                  {c.c}
                </Glass>
              ))}
            </div>
          </div>
        </div>
        <ol className="mf-step-nav" aria-hidden="true">
          {STEPS.map((x, i) => (
            <li key={x.s} className={i === k ? "on" : undefined}>
              {i === k ? `STEP ${String(i + 1).padStart(2, "0")}` : String(i + 1).padStart(2, "0")}
            </li>
          ))}
        </ol>
        <div className="mf-step-text" key={k}>
          <h2>{st.t}</h2>
          <p>{st.d}</p>
        </div>
      </div>
    </section>
  );
}

/* ③ 운전 장면 — 곡선을 따라 하루가 흐름 */
const DAY = ["새 주문 알림", "수락 / 일정 확정", "현장 도착", "실측 / 견적 보내기", "시공 완료 제출", "다음 일정 확인", "정산 지급"];
const DAY_S = ["home", "offer", "job", "quote", "install", "schedule", "settle"];
const DAY_D = ["홈에서 오늘 일정과 새 주문을 먼저 확인합니다.", "받는 돈과 거리, 날짜를 보고 수락합니다.", "방문 당일에만 켜지는 버튼으로 작업을 시작합니다.", "치수와 사진을 채우면 OPK 시공비표에 따라 견적이 자동으로 계산됩니다." /* (가) PH-021 */, "시공 전후 사진과 작동 영상을 남깁니다.", "확정된 일정이 날짜별로 쌓입니다.", "언제, 얼마가 들어오는지 건별로 확인합니다."];
export function MfRoad() {
  const ref = useScroll<HTMLElement>();
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const p = Number(el.style.getPropertyValue("--p") || 0);
      setK(Math.min(DAY.length - 1, Math.floor(p * DAY.length * 0.999)));
      const pa = path.current, d = dot.current;
      if (pa && d) {
        const q = 0.08 + Math.min(1, p) * 0.8;
        const pt = pa.getPointAtLength(pa.getTotalLength() * q);
        d.style.left = `${(pt.x / 1600) * 100}%`;
        d.style.top = `${(pt.y / 1000) * 100}%`;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [ref]);
  return (
    <section ref={ref} className="mf-road" aria-label="주문부터 정산까지">
      <div className="mf-road-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mf-road-bg" src={`${F}/mh-drive.webp`} alt="" />
        {/* 11-24 M-03: AI 로 만든 배경 사진 표시 */}
        <span className="sg-note mf-ai">AI 연출 이미지</span>
        <i className="mf-road-shade" aria-hidden="true" />
        <svg className="mf-curve" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
          <path className="trk" d="M-40 930 C 520 900, 1100 800, 1660 610" />
          <path ref={path} className="fill" d="M-40 930 C 520 900, 1100 800, 1660 610" />
        </svg>
        <div ref={dot} className="mf-road-dot" aria-hidden="true">
          <i />
        </div>
        <div className="mf-road-dev">
          <Device src="home" list={DAY_S.map((x, i) => ({ s: x, on: i === k }))} alt={`${DAY[k]} 단계 앱 화면`} />
          <p className="mf-road-dev-cap" key={k}>
            <b>{DAY[k]}</b>
            <span>{DAY_D[k]}</span>
          </p>
        </div>
        <div className="mf-road-big">
          <small>주문 하나가 지나는 길</small>
          <b>
            {String(k + 1).padStart(2, "0")}
            <em>/ {String(DAY.length).padStart(2, "0")}</em>
          </b>
          <span key={k}>{DAY[k]}</span>
          <ol className="mf-road-list" aria-hidden="true">
            {DAY.map((d, i) => (
              <li key={d} className={i === k ? "on" : i < k ? "past" : undefined}>
                {d}
              </li>
            ))}
          </ol>
        </div>
        <div className="mf-road-cap">
          <p className="mf-step-pill">ORDER TO PAY</p>
          <h2>다음 할 일은 앱이 알려 줍니다</h2>
          <p>앱 홈의 ‘해야 할 일’에 지금 할 일이 나옵니다.</p>
        </div>
        <div className="mf-road-cta">
          <span>
            <Arr />
            교육은 매월 첫째 주, 1일 과정입니다. 교육비와 장소는 관심 등록 뒤 담당자가 안내합니다.{/* (가) PH-028 — 교육비 값이 정해지면 문장에 넣음 */}
          </span>
          <Btn href={JOIN} look="light">관심 등록</Btn>
        </div>
      </div>
    </section>
  );
}

/* ④ 흰 섹션 — 원칙 + 휴대폰 */
export function MfRules() {
  return (
    <section className="mf-white mf-rules" aria-label="배정 원칙">
      <div className="mf-rules-l">
        <p className="mf-k" data-rv>
          ORDER RULES
        </p>
        <h2 className="mf-h" data-rv>
          주문은 정해진
          <br />
          배정 규칙으로 나갑니다
        </h2>
        <p className="mf-sub" data-rv>
          알림은 활동 지역과 자격이 맞는 OPK 마스터에게 함께 갑니다. 아래 네 가지 규칙으로 배정합니다.{/* (가) PH-085 — 11-20 최종 검수: 15분은 카드 02에만 (바로 아래와 같은 문장) */}
        </p>
        <ul className="mf-rules-list" data-rv>
          {masterInfo.orders.map((o, i) => (
            <li key={o.t}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{o.t}</b>
              <span>{o.d}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mf-rules-r" data-rv>
        <p className="mf-badge light">
          <i />
          개발 중인 앱 화면 예시
        </p>
        <Device src="offer" className="mf-rules-dev" alt="새 주문 미리보기" />
        <Glass className="mf-rc a">
          <small>상세 주소 / 연락처</small>
          <b>수락한 뒤에 열려요</b>
        </Glass>
        <Glass className="mf-rc b">
          <small>업체 소속 기사</small>
          <b>○○업체를 대신해 수락</b>
        </Glass>
      </div>
    </section>
  );
}

/* ⑤ 큰 숫자 */
const NUMS = [
  { v: "15", u: "분", k: "수락 마감", s: "알림을 받은 뒤 이 시간 안에 수락" }, // (가) PH-085
  { v: "24", u: "시간", k: "시공 우선 제안", s: "고객이 견적을 승인하면 실측한 OPK 마스터에게 먼저 제안" }, // (가) PH-085
  { v: "7", u: "일", k: "자동 완료", s: "설치 후 7일 안에 고객 확인이 없으면 완료, 다음 지급일에 정산" }, // (가) PH-066 · PH-029
];
export function MfNums() {
  return (
    <section className="mf-white mf-nums" aria-label="숫자로 보는 주문 규칙">
      <ul>
        {NUMS.map((n) => (
          <li key={n.k} data-rv>
            <small>{n.k}</small>
            <b>
              {n.v}
              <em>{n.u}</em>
            </b>
            <span>{n.s}</span>
          </li>
        ))}
      </ul>
      <p className="mf-fine">출시 전 기준입니다. 실제 시간과 기간은 입점 계약서를 따릅니다.</p>{/* (가) PH-029 */}
    </section>
  );
}

/* ⑥ 흐르는 문 이름 띠 — 교육받은 만큼 넓어지는 일 */
export function MfDoors() {
  // 11-19 21 #14: B2B 페이지라 방식 이름은 B2B 이름 (용어집 1장)
  const B2B: Record<string, string> = { "perfect-sliding": "엇갈림 도어", "two-panel-sliding": "연동 도어", "bi-parting-sliding": "양개 동기 도어", pocket: "포켓 도어", "hidden-hanger": "고스트 도어", swing: "여닫이 도어", pivot: "중심축 도어", folding: "폴딩 도어" };
  const row = liveMethods.map((m) => ({ n: B2B[m.slug] ?? m.name.replace(/\s*도어$/, ""), img: thumb(m.slug === "folding" ? "/media/doors-ai/folding-1.webp" : `/media/doors/${m.slug}-1.jpg`) }));
  return (
    <section className="mf-white mf-doors" aria-labelledby="mf-doors-h">
      <div className="mf-marq" aria-hidden="true">
        <div>
          {[...row, ...row].map((d, i) => (
            <span key={i}>
              {d.n},
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.img} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      </div>
      <div className="mf-doors-cap">
        <p id="mf-doors-h">방식별 교육을 통과할 때마다 받을 수 있는 주문 종류가 늘어납니다.</p>
        {/* 11-19 21 #16: 자료실의 시공 자료는 모두 준비 중이라 「보기」 대신 요청 */}
        <Btn href={`${JOIN}&memo=${encodeURIComponent("OPK 마스터 교육 안내서를 요청합니다.")}`} look="line">시공 자료 요청</Btn>
      </div>
    </section>
  );
}

/* ⑦ 가입 + FAQ */
const FAQ = [
  { q: "누가 OPK 마스터가 될 수 있나요?", a: "OPK 교육과 평가를 통과한 중문 시공 기사입니다. 개인사업자는 사업자 인증을, 시공 업체 소속 기사는 업체 승인을 먼저 받습니다." },
  // 11-19 21 #20: 입점 판단의 첫 조건(수입)을 본문으로 (가) PH-021 · PH-084 · PH-029
  { q: "받는 돈은 어떻게 정해지나요?", a: "시공비는 OPK가 방식별로 정한 정액 시공비표를 따릅니다. 시공비에서 수수료 15%를 뺀 금액을 받습니다. 고객 확인으로 완료된 주문은 매주 수요일에 지급하고, 개인사업자는 본인 계좌로 받습니다." },
  // (가) PH-085 — 11-19 21 #10: 「정해진 순서」(차례)와 「먼저 수락」(경쟁)이 부딪혀 함께 알림 · 먼저 수락으로 맞춤. 실제가 차례 방식이면 반대로
  { q: "주문은 어떻게 배정되나요?", a: "앱이 나오면(2027년 상반기) 활동 지역과 자격이 맞는 OPK 마스터에게 함께 알림이 갑니다. 15분 안에 먼저 수락한 사람이 맡습니다. 출시 전에는 OPK 코리아 담당자가 현장을 연결합니다. 새로 시작한 OPK 마스터를 위한 배정 기준은 입점 계약 때 안내합니다." }, // 11-20 최종 검수: 출시 전 앱 기능을 지금 되는 것처럼 말하지 않게
  { q: "수락 전에 무엇을 볼 수 있나요?", a: "수락 전에는 다음을 볼 수 있습니다. 작업 종류, 문 종류, 동 이름, 거리, 희망 날짜와 시간, 받는 돈(수수료를 뺀 금액), 마감까지 남은 시간. 상세 주소와 연락처는 수락한 뒤에 열립니다." },
  { q: "시공 업체 소속이면 정산은 어떻게 되나요?", a: "시공 업체 소속 기사는 소속 업체를 대신해 주문을 수락하고 작업합니다. 대금은 업체가 받고, 앱에는 금액 대신 완료 건수가 보입니다." },
  { q: "현장 사진에 고객 얼굴이 찍히면요?", a: "앱이 나오면 앱 안 카메라로만 찍습니다. 찍은 직후 기기 안에서 얼굴과 신분증, 우편물, 도어록 번호를 찾아 가린 뒤 올립니다." },
  // (가) PH-086 A/S 비용 분담 · PH-014 보증 기간
  { q: "설치 뒤 A/S는 누가 맡나요?", a: "앱이 나오면 고객이 문에 붙은 QR로 A/S를 신청할 때 설치한 OPK 마스터에게 먼저 연결됩니다. 보증은 설치한 날부터 부품 5년, 설치 2년입니다. 설치 하자를 고치는 비용을 어떻게 나눌지는 입점 계약 때 정합니다." },
];
const JOIN_S = ["onboard", "signup", "training", "approved"];
export function MfJoin() {
  return (
    <section className="mf-white mf-join2" aria-labelledby="mf-join-h">
      <header className="mf-join-head" data-rv>
        <div>
          <p className="mf-k">HOW TO JOIN</p>
          <h2 id="mf-join-h" className="mf-h">가입부터 첫 주문까지, 네 단계</h2>
          <p className="mf-sub">사업자 인증과 교육을 마치면 주문을 받습니다. 교육이 매월 첫째 주에 열려, 관심 등록 시점에 따라 첫 교육까지 1~5주 걸립니다.</p>{/* (가) PH-028 — 대금 받는 곳은 FAQ 「받는 돈」 · 「시공 업체 소속」에 */}
        </div>
        <Btn href={JOIN} look="line">관심 등록</Btn>
      </header>
      <ol className="mf-jsteps">
        {masterInfo.steps.map((st, i) => (
          <li key={st.title} data-rv style={{ transitionDelay: `${i * 0.08}s` }}>
            <div className="mf-jstage">
              <Device src={JOIN_S[i]} />
            </div>
            <div className="mf-jtx">
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{st.title}</b>
              <span>{st.desc}</span>
              <small>필요한 것: {st.need.replace(/^필요한 것:\s*/, "")}</small>
            </div>
          </li>
        ))}
      </ol>
      <div className="mf-faq2">
        <div className="mf-faq2-head" data-rv>
          <p className="mf-k">FAQ</p>
          <h3 className="mf-h s">기사님이 자주 묻는 질문</h3>
          <p className="mf-sub">더 궁금한 점은 관심 등록 문의서의 메모 칸에 남겨 주십시오. {consultTerms.reply} 회신합니다.</p>
        </div>
        <div className="mf-faq2-list" data-rv>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <em>Q</em>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ⑧ 마무리 — 풍경 + 떠 있는 휴대폰 */
export function MfEnd() {
  const ref = useScroll<HTMLElement>();
  return (
    <section ref={ref} className="mf-end" aria-labelledby="mf-end-h">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="mf-end-bg" src={`${F}/mh-close.webp`} alt="" loading="lazy" />
      {/* 11-24 M-03: AI 로 만든 배경 사진 표시 */}
      <span className="sg-note mf-ai">AI 연출 이미지</span>
      <i className="mf-end-shade" aria-hidden="true" />
      <div className="mf-end-in">
        <h2 id="mf-end-h">
          교육은 매월
          <br />
          첫째 주에 열립니다
        </h2>
        <Btn href={JOIN} look="light">관심 등록</Btn>
        <p>
          회신: {consultTerms.reply.replace(/에$/, "")} / 교육: 1일 과정 / 앱: 2027년 상반기 출시 예정{/* (가) PH-028 · PH-055 */}
        </p>
      </div>
      <Device src="home" className="mf-end-dev" alt="OPK MASTER 앱 홈 화면" />
    </section>
  );
}
