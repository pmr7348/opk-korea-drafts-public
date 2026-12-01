import Link from "next/link";
import { careTerms } from "@/content/site";

/**
 * 11-17: OPK 이야기 — 소비자 관점 신뢰 구간 3개.
 * ① 숫자로 보는 약속(가안 — OPK 실제 시험 수치 받으면 교체) ② 일반적인 중문과 무엇이 다른가 ③ 달고 난 뒤의 약속.
 * 사이트 결: 선 아이콘(검정 + 초록) · 굵은 위 선 · 얇은 줄 · 초록 강조.
 */
const DRAFT = true;

const NUMS: { v: string; u: string; k: string; d: string; icon: React.ReactNode }[] = [
  {
    v: "100,000", // (가) PH-013 · 시험 규격과 기관은 PH-0xx (값 받으면 아래 안내 줄에 넣음)
    u: "회",
    k: "여닫기 시험 (Perfect System 기준)",
    d: "하루 열 번씩 27년 넘게 여닫는 횟수를 시험했어요.",
    icon: <><path d="M5 20V4h10v16" /><path d="M15 6l4 2v12l-4-2" className="g" /><path d="M8 12h2" /><path d="M3 20h18" /></>,
  },
  // 11-19: 「닫힐 때 소리 30dB대」는 측정 거리 · 조건이 없어 뺌 — (가) PH-0xx 소리 측정 조건 받으면 다시 넣음. 자리는 유리 두께(systemParts 규격)로
  {
    v: "8~11",
    u: "mm",
    k: "유리 두께",
    d: "OPK 문에 들어가는 유리는 모두 강화유리예요.", // 07 #20 (가) PH-045
    icon: <><path d="M6 3h12v18H6z" /><path d="M9 7l6 6M9 12l4 4" className="g" /></>,
  },
  {
    v: "80", // (가) PH-013 · 방식 규격 문짝 하중 기준
    u: "kg",
    k: "문 한 짝 최대 무게",
    d: "문 한 짝이 80kg이어도 바퀴가 무게를 받아서 손으로 밀 수 있어요. 행거도어는 60kg, 폴딩도어는 40kg까지예요.",
    icon: <><path d="M7 9h10l2 11H5z" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0" /><path d="M10 15h4" className="g" /></>,
  },
  {
    v: "10",
    u: "짝",
    k: "함께 움직이는 문짝 (Perfect System)", // 07 #19
    d: "한 짝만 밀면 최대 10짝이 차례로 따라와요.",
    icon: <><path d="M3 6h4v12H3zM9 6h4v12H9z" /><path d="M15 6h4v12h-4z" className="g" /><path d="M5 21h14" className="g" /></>,
  },
];

const ROWS: { k: string; a: string; b: string; icon: React.ReactNode }[] = [
  { k: "닫힐 때", a: "끝에서 쾅 부딪힐 수 있어요", b: "끝에서 속도를 줄여 천천히 멈춰요", icon: <><path d="M5 20V4h9v16" /><path d="M17 9l3 3-3 3M20 12h-6" className="g" /></> },
  { k: "손끼임", a: "닫히는 끝에서 손이 낄 수 있어요", b: "끝에서 속도가 줄고 고무로 마감해 덜 위험해요", icon: <><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14c0 3.3-2.2 6-5.5 6S6 17.8 5 15.5l-1.6-3.6a1.4 1.4 0 0 1 2.4-1.4L8 13" /><path d="M20 3l-2 2" className="g" /></> },
  { k: "바닥", a: "높은 바닥 레일이나 문턱이 생길 수 있어요", b: "낮은 레일이나 레일 없는 행거도어도 고를 수 있어요", icon: <><path d="M6 17V4h12v13" /><path d="M3 20h18" className="g" /><path d="M9 17h6" /></> },
  { k: "흔들림", a: "열고 닫을 때 덜컹거릴 수 있어요", b: "네 바퀴가 문을 잡아 반듯하게 움직여요", icon: <><path d="M8 4h8v16H8z" /><path d="M4 9c-1 1-1 5 0 6M20 9c1 1 1 5 0 6" className="g" /></> },
  { k: "부품 / A/S", a: "부품이 단종되면 고치기 어려울 수 있어요", b: "단종 뒤에도 7년 동안 부품을 공급해요" /* (가) PH-036 */, icon: <><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.3-.7-.7-2.3z" /><circle cx="18" cy="18" r="2" className="g" /></> },
];

const CARE: { k: string; v: string; d: string; icon: React.ReactNode }[] = [
  {
    k: "보증",
    v: careTerms.warranty.split(" (")[0], // (가) PH-014 「부품 5년 · 설치 2년」 — careTerms 한 곳에서 고침
    d: "설치한 날부터 무상으로 고쳐 드려요.",
    icon: <><path d="M12 3l7 3v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6z" /><path d="M9 12l2 2 4-4" className="g" /></>,
  },
  {
    k: "A/S",
    v: "문에 붙은 QR 하나로",
    d: "찍으면 설치한 OPK 마스터와 문 구성을 바로 볼 수 있어요.",
    icon: <><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" /><path d="M14 14h2v2h-2zM18 14h2v2M14 18v2h2M18 18h2v2h-2" className="g" /></>,
  },
  {
    k: "부품",
    v: "단종 뒤 7년 부품 공급", // 07 #24 (가) PH-036
    d: "바퀴와 레일, 끝에서 멈추는 장치를 OPK가 만들어서 그 부품만 바꿔 끼울 수 있어요.",
    icon: <><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="3" className="g" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" /></>,
  },
];

const Ico = ({ d }: { d: React.ReactNode }) => (
  <svg className="bp-ico" viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);

export default function BPromise() {
  return (
    <>
      {/* ① 숫자로 보는 약속 */}
      <section className="bp bp-nums" aria-labelledby="bp-nums-h">
        <header className="bp-head">
          <p className="bp-k">OPK PROMISE</p>
          <h2 id="bp-nums-h">
            <span>숫자로 보는</span>
            <b>OPK 문</b>
          </h2>
        </header>
        <ul className="bp-numlist">
          {NUMS.map((n, i) => (
            <li key={n.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
              <Ico d={n.icon} />
              <p className="bp-v">
                {n.v}
                <small>{n.u}</small>
              </p>
              <b>{n.k}</b>
              <p className="bp-d">{n.d}</p>
            </li>
          ))}
        </ul>
        {DRAFT && <p className="bp-draft">시험 수치는 OPK 본사 자체 시험 기준이에요.</p> /* (가) PH-0xx 시험 규격 · 기관 (예: EN1527, SGS) 받으면 「시험 규격: …」으로 바꿈 */}
      </section>

      {/* ② 일반적인 중문과 무엇이 다른가 */}
      <section className="bp bp-cmp" aria-labelledby="bp-cmp-h">
        <header className="bp-head">
          <p className="bp-k">WHY OPK</p>
          <h2 id="bp-cmp-h">
            <span>매일 쓰면</span>
            <b>차이가 나는 다섯 가지</b>
          </h2>
        </header>
        {/* 11-19: 좌우 대결 카드 → 엔터프라이즈 메인 「OPK를 쓰기 전과 후」와 같은 표(항목 · 일반 ✕ · → · OPK ✓) */}
        <div className="eba-table bp-table" data-rv>
          <div className="eba-cols" aria-hidden="true">
            <span />
            <span className="b">일반적인 중문</span>
            <span />
            <span className="a">OPK 시스템</span>
          </div>
          <ul>
            {ROWS.map((r, i) => (
              <li key={r.k} style={{ "--i": i } as React.CSSProperties}>
                <b className="eba-k">{r.k}</b>
                <p className="eba-b">
                  <i aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg></i>
                  <span className="sr-only">일반적인 중문: </span>
                  {r.a}
                </p>
                <span className="eba-arrow" aria-hidden="true"><svg viewBox="0 0 40 16" width="28" height="12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1 8h38M32 1l7 7-7 7" /></svg></span>
                <p className="eba-a">
                  <i aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5 6.5 12 13 4.5" /></svg></i>
                  <span className="sr-only">OPK: </span>
                  {r.b}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <p className="bp-note">제품과 시공에 따라 다를 수 있어요. 상담 때 우리 집 기준으로 비교해 드려요.</p>
      </section>

      {/* ③ 달고 난 뒤의 약속 */}
      <section className="bp bp-care" aria-labelledby="bp-care-h">
        <header className="bp-head bp-head-row">
          <div>
            <p className="bp-k">AFTER INSTALL</p>
            <h2 id="bp-care-h">
              <span>달고 난 뒤의</span>
              <b>약속 세 가지</b>
            </h2>
          </div>
          <Link className="bp-more" href="/brand/care">
            끝까지 책임 자세히 <span aria-hidden="true">→</span>
          </Link>
        </header>
        <ul className="bp-carelist">
          {CARE.map((c, i) => (
            <li key={c.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
              <span className="bp-care-ic">
                <Ico d={c.icon} />
              </span>
              <div>
                <p className="bp-ck">{c.k}</p>
                <b>{c.v}</b>
                <p className="bp-d">{c.d}</p>
              </div>
            </li>
          ))}
        </ul>
        {DRAFT && <p className="bp-draft">보증 기간과 범위는 보증서에 적어 드려요.</p>}
      </section>
    </>
  );
}
