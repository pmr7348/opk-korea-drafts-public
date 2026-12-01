import Link from "next/link";
import { SubSecHead } from "@/components/site/sub";
import FactsVisual from "@/components/c/FactsVisual";
import { OpenCustomize } from "@/components/site/CustomizePanel";
import { glassView, options, styleOf, type Design } from "@/content/site";
import { GLASS, HANDLE, FRAME_PAIR, OPTION_IMPACT } from "@/content/designGuide";
import { GUIDE_DRAFT, type MethodGuide } from "@/content/methodGuide";

/**
 * 11-17: 디자인 상세 「소비자가 결정할 때 묻는 정보」 구간들 (데이터 content/designGuide.ts · methodGuide.ts — 가안).
 * DesignSpec(구성과 맞춤) · DesignFacts(크기 · 기간 · 가격) · DesignPair(어울리는 집) · DesignCare(오래 쓰려면 + 묻는 질문) · CareStrip(보증 한 줄)
 */
// copy-lint-ignore — 개발용 표시 (GUIDE_DRAFT=false 라 화면에 나오지 않음)
const Draft = () => (GUIDE_DRAFT ? <small className="mg-draft">예시 / 확정 전</small> : null);


/** 11-17: Blender 렌더 (_assets/sources/blender/door-config) — 프레임 색 클로즈업 · 이 디자인 구성 그대로 입힌 문 */
const FRAME_SLUG: Record<string, string> = { 블랙: "black", 차콜: "charcoal", "다크 브라운": "dark-brown", 브론즈: "bronze", 실버: "silver", "라이트 그레이": "light-grey", "샌드 베이지": "sand-beige", 아이보리: "ivory", "밀크 화이트": "milk-white" };
const frameImg = (frame: string) => (FRAME_SLUG[frame] ? `/media/config/frame-${FRAME_SLUG[frame]}.webp` : null);

const swatch = (frame: string) => options.find((o) => o.key === "frame")?.items.find((i) => i.name === frame)?.swatch ?? "#ccc";

export function DesignSpec({ d, compare }: { d: Design; compare?: React.ReactNode }) {
  const gl = GLASS[d.base.glass];
  const hd = HANDLE[d.base.handle];
  const gv = glassView[d.base.glass];
  return (
    <section className="px-sec dd-spec">
      <SubSecHead title="이 디자인의 구성" note="모든 OPK 문은 맞춤이에요. 색과 유리, 손잡이, 간살을 바꿀 수 있어요" />
      <ul className="dd-tiles">
        <li>
          <div className="dd-vis dd-chip" style={{ background: swatch(d.base.frame) }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {frameImg(d.base.frame) && <img src={frameImg(d.base.frame)!} alt={`${d.base.frame} 프레임 클로즈업`} loading="lazy" />}
          </div>
          <p className="dd-k">프레임 색</p>
          <b>{d.base.frame}</b>
          <span>슬림 알루미늄 프레임</span>
        </li>
        <li>
          <div className="dd-vis">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {gl ? <img src={gl.img} alt={`${d.base.glass} 클로즈업`} loading="lazy" /> : null}
          </div>
          <p className="dd-k">유리</p>
          <b>{d.base.glass}</b>
          {gv?.n !== undefined && (
            <span className="gv">
              <span className="gv-dots" role="img" aria-label={`안이 보이는 정도 다섯 칸 중 ${gv.n}칸`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <i key={i} className={i <= gv.n! ? "on" : undefined} />
                ))}
              </span>
              {gv.t}
            </span>
          )}
          {gl && (
            <dl className="dd-dn">
              <div><dt>낮</dt><dd>{gl.day}</dd></div>
              <div><dt>밤</dt><dd>{gl.night}</dd></div>
            </dl>
          )}
        </li>
        <li>
          <div className="dd-vis">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {hd ? <img src={hd.img} alt={d.base.handle === "손잡이 없음" ? "손잡이 대신 잡는 프레임 옆 홈" : `${d.base.handle} 클로즈업`} loading="lazy" /> : null}
          </div>
          <p className="dd-k">손잡이</p>
          <b>{d.base.handle}</b>
          {hd && <span>{hd.feel}</span>}
        </li>
        <li>
          <div className="dd-vis dd-patbox">
            {/* 이 디자인 구성(프레임 색 · 유리 · 손잡이 · 간살)을 그대로 입힌 3D — 간살이 실제로 보이게 */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/config/door-${d.method}-${d.slug}.webp`} alt={`${d.base.frame} 프레임, ${d.base.glass}, ${d.base.handle} 구성으로 만든 문짝 3D 그림`} loading="lazy" />
            <span className="dd-3d">이 구성으로 만든 3D</span>
          </div>
          <p className="dd-k">간살 / 패턴</p>
          <b>{d.base.pattern}</b>
          <span>{d.base.pattern === "간살 없음" ? "간살(유리 위 가는 선)이 없어요. 유리 면이 넓어 보여요." : "간살(유리 위 가는 선)로 유리 면을 나눠요."}</span>
        </li>
      </ul>
      <div className="dd-custom">
        <div>
          <b>내 문 맞춰 보기</b>
          <p>고른 구성은 상담 신청서에 그대로 담겨요. 옵션마다 가격과 제작 기간이 이렇게 달라져요.</p>
          <ul className="dd-impact">
            {Object.entries(OPTION_IMPACT)
              .filter(([k]) => ![d.base.glass, d.base.pattern].includes(k))
              .slice(0, 4)
              .map(([k, v]) => (
                <li key={k}>
                  <span>{k}</span>
                  <em>{v}</em>
                </li>
              ))}
          </ul>
          <Draft />
        </div>
        <p className="dd-custom-acts">
          <OpenCustomize className="btn2 btn2-fill">
            <span className="btn2-t">구성 바꿔 보기</span>
            <span className="btn2-a" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </span>
          </OpenCustomize>
          {compare}
        </p>
      </div>
    </section>
  );
}

export function DesignFacts({ g, methodName, slug, note }: { g: MethodGuide; methodName: string; slug?: string; note?: string }) {
  return (
    <section className="px-sec dd-facts">
      <SubSecHead title="크기 / 기간 / 가격" note={`${methodName}, 투명 유리에 간살 없는 문 기준이에요`} /* 04 #45: 「실측 뒤」는 상담 전에 03 칸에만 */ />
      <FactsVisual g={g} methodName={methodName} slug={slug} note={note} />
      <Draft />
    </section>
  );
}

export function DesignPair({ d, spaceImg }: { d: Design; spaceImg: string; spaceHref?: string }) {
  const p = FRAME_PAIR[d.base.frame];
  const style = styleOf(d.name); // 04 #19: 프레임 색 · 인테리어 톤 구간이라 공간 대신 느낌으로
  if (!p) return null;
  const chips: [string, [string, string]][] = [["바닥", p.floor], ["벽", p.wall], ["가구 / 패브릭", p.furniture]];
  return (
    <section className="px-sec dd-pair">
      <SubSecHead title="이런 집에 어울려요" note={`${d.base.frame} 프레임과 잘 맞는 인테리어 톤이에요. 사진은 공간 분위기 예시라 사진 속 문은 이 디자인과 달라요.`} /* 11-19 04 #18: 공용 공간 사진 — 디자인 사진으로 바꾸기 전까지 */ />
      <div className="dd-pair-in">
        <figure className="dd-pair-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={spaceImg} alt={`${d.space} 분위기 예시 (AI 연출 이미지)`} loading="lazy" />
          <figcaption>{d.space} 분위기 예시 / AI 연출 이미지</figcaption>
        </figure>
        <div className="dd-pair-txt">
          <p className="dd-pair-line">{p.line}</p>
          <ul className="dd-tones">
            <li>
              <i style={{ background: swatch(d.base.frame) }} />
              <span>문 프레임</span>
              <b>{d.base.frame}</b>
            </li>
            {chips.map(([k, [name, c]]) => (
              <li key={k}>
                <i style={{ background: c }} />
                <span>{k}</span>
                <b>{name}</b>
              </li>
            ))}
          </ul>
          <Link className="dd-link" href={`/doors/all?${new URLSearchParams({ style })}`}>
            {style} 느낌 문 더 보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const CARE_ICON = [
  <path key="a" d="M5 18c3-1 5-4 6-8l2 1c-1 4 0 6 3 7M4 20h16" />,
  <path key="b" d="M12 4c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z" />,
  <path key="c" d="M6 6l12 12M18 6 6 18M12 3v3M12 18v3" />,
];

export function DesignCare({ d, faq }: { d: Design; faq: { q: string; a: string }[] }) {
  const gl = GLASS[d.base.glass];
  const qs = [...(gl ? [gl.faq] : []), ...faq].slice(0, 4);
  return (
    <section className="px-sec dd-care">
      <SubSecHead title="오래 쓰려면" note={`${d.base.glass} 닦는 법과, 이 문을 쓰면서 자주 묻는 질문이에요`} />
      <div className="dd-care-in">
        <ol className="dd-tips">
          {(gl?.care ?? []).map((t, i) => (
            <li key={t}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{CARE_ICON[i % 3]}</svg>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{t}</b>
            </li>
          ))}
        </ol>
        <div className="mg-faq-list">
          {qs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <i className="px-plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CareStrip({ warranty }: { warranty: string }) {
  return (
    <div className="dd-strip">
      <ul>
        <li><b>보증</b>{warranty} (설치한 날부터)</li>{/* (가) PH-014 */}
        <li><b>설치</b>OPK 마스터가 직접</li>
        <li><b>A/S</b>문에 붙은 QR로 바로 접수</li>
      </ul>
      <Link href="/brand/care">
        보증과 A/S 자세히 <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
