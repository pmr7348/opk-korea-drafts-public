import { SubSecHead } from "@/components/site/sub";
import MotionInView from "./MotionInView";
import FactsVisual from "./FactsVisual";
import { MOTION } from "@/content/motion";
import { GUIDE_DRAFT, STEP_IMG, type MethodGuide } from "@/content/methodGuide";

/**
 * 11-16: 방식 상세 「소비자가 결정할 때 묻는 정보」 구간들 (데이터 content/methodGuide.ts — 가안).
 * MethodMotion(3D 동작 + 제품 사진) · MethodCons(고려할 점 · 생활) · MethodInstall(설치까지) · MethodFaq(자주 묻는 질문)
 */
// copy-lint-ignore — 개발용 표시 (GUIDE_DRAFT=false 라 화면에 나오지 않음)
const Draft = () => (GUIDE_DRAFT ? <small className="mg-draft">예시 수치 / 확정 전</small> : null);

export function MethodMotion({ slug, name, shots }: { slug: string; name: string; shots: string[] }) {
  const mo = MOTION[slug];
  if (!mo && shots.length < 2) return null;
  return (
    <section className="px-sec mg-motion" aria-label={`${name} 움직임과 연출 사진`}>
      <SubSecHead title="이렇게 움직여요" note="3D로 그린 여닫는 모습과 연출 사진이에요" />
      <div className="mg-motion-row">
        {mo && <MotionInView src={mo.src} poster={mo.poster} label={`${name} 여닫는 모습`} />}
        {shots.slice(0, mo ? 2 : 3).map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`${name} 연출 사진`} loading="lazy" />
        ))}
      </div>
    </section>
  );
}

/** 생활 정보 아이콘 (2D · 선 굵기 1.6 · 24칸) — 손끼임 · 소음 · 단열 · 공간 · 문턱 · 개방감 · 닫힘 · 인상 · 밀폐 · 습기 */
const LIFE_ICON: Record<string, React.ReactNode> = {
  손끼임: <><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14c0 3.3-2.2 6-5.5 6S6 17.8 5 15.5l-1.6-3.6a1.4 1.4 0 0 1 2.4-1.4L8 13" /><path d="M19.5 3.5 21 2M20.5 7H22" className="g" /></>,
  소음: <><path d="M4 9.5h3l4-3.5v12l-4-3.5H4z" /><path d="M15 9.5c1 .8 1 4.2 0 5M18 7c2.4 2 2.4 8 0 10" className="g" /></>,
  단열: <><path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z" /><path d="M12 11v6" className="g" /><path d="M18 6h3M18 9.5h2" /></>,
  틈바람: <><path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z" /><path d="M12 11v6" className="g" /><path d="M18 6h3M18 9.5h2" /></> /* 11-19 03 #11: 칸 이름 「단열」 → 「틈바람」, 그림은 그대로 */,
  공간: <><path d="M3 20V4h18v16" /><path d="M14 4v16" className="g" /><path d="M7 12h4M9.5 9.5 12 12l-2.5 2.5" /></>,
  문턱: <><path d="M3 18h18" className="g" /><path d="M6 18V5h12v13" /><circle cx="9" cy="15.5" r="1.4" /><circle cx="15" cy="15.5" r="1.4" /></>,
  개방감: <><path d="M3 4h18v16H3z" /><path d="M9 12H3M15 12h6M5.5 9.5 3 12l2.5 2.5M18.5 9.5 21 12l-2.5 2.5" className="g" /></>,
  닫힘: <><path d="M12 3v18" /><path d="M12 7c4 0 7 2.2 7 5s-3 5-7 5" className="g" /><path d="M14.5 14.5 12 17l2.5 2.5" className="g" /></>,
  인상: <><path d="M12 3.5l2.4 5 5.4.7-4 3.8 1 5.4L12 15.8 7.2 18.4l1-5.4-4-3.8 5.4-.7z" className="g" /></>,
  밀폐: <><path d="M4 4h16v16H4z" /><path d="M7 7h10v10H7z" className="g" /></>,
  습기: <><path d="M12 3.5c3.5 4.5 5.5 7.6 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 11.1 8.5 8 12 3.5z" /><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" className="g" /></>,
};
export function LifeIcon({ k }: { k: string }) {
  return (
    <svg className="mg-ico" viewBox="0 0 24 24" aria-hidden="true">
      {LIFE_ICON[k] ?? <circle cx="12" cy="12" r="6" className="g" />}
    </svg>
  );
}

export function MethodCons({ g }: { g: MethodGuide }) {
  return (
    <section className="px-sec mg-cons">
      <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" />
      <div className={`mg-cons-in${g.consImg ? " has-img" : ""}`}>
        {g.consImg && (
          <figure className="mg-cons-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.consImg} alt={g.consAlt ?? g.consCap ?? "고려할 점이 보이는 모습"} loading="lazy" />
            {g.consCap && (
              <figcaption>
                <i aria-hidden="true">!</i>
                {g.consCap}
              </figcaption>
            )}
          </figure>
        )}
        <div className="mg-cons-txt">
          <div className="mg-cons-box">
            <h3>
              
              고려할 점
            </h3>
            <ol>
              {g.cons.map((c, i) => (
                <li key={c}>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {c}
                </li>
              ))}
            </ol>
          </div>
          <ul className="mg-life" aria-label="안전 / 생활">
            {g.life.map((l) => (
              <li key={l.k}>
                <LifeIcon k={l.k} />
                <span>{l.k}</span>
                <b>{l.v}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function MethodInstall({ g, name = "", slug }: { g: MethodGuide; name?: string; slug?: string }) {
  const steps = [
    { k: "상담 / 실측", v: "상담은 무료예요. 집에 와서 치수를 재는 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. 방문 전날까지 취소하면 실측비를 전액 돌려드려요.", t: "상담 무료, 실측 30,000원" } /* (가) PH-010 · PH-011 */,
    { k: "제작", v: "우리 집 크기에 맞춰 만들어요", t: g.install.make },
    { k: "설치", v: g.install.work, t: g.install.day },
    { k: "보증", v: "설치한 날부터 무상이에요. 보증서에 적어 드려요.", t: g.warranty } /* (가) PH-014 */,
  ];
  return (
    <section className="px-sec mg-install">
      <SubSecHead title="크기와 가격, 설치까지" note="우리 집 입구에 맞는지, 얼마인지, 언제 달 수 있는지 보세요" />
      {/* 11-17: 글자 네 칸 → 크기 그림 · 기간 타임라인 · 가격 (FactsVisual) */}
      <FactsVisual g={g} methodName={name} slug={slug} />
      <ol className="mg-steps">
        {steps.map((s, i) => (
          <li key={s.k}>
            <figure className="mg-step-ph">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STEP_IMG[i]} alt="" loading="lazy" />
            </figure>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <b>{s.k}</b>
            <span className="mg-t">{s.t}</span>
            <p>{s.v}</p>
          </li>
        ))}
      </ol>
      <Draft />
    </section>
  );
}

export function MethodFaq({ g }: { g: MethodGuide }) {
  return (
    <section className="px-sec mg-faq">
      <SubSecHead title="자주 묻는 질문" />
      <div>
        {g.faq.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <i className="px-plus" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
