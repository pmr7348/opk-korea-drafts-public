import Link from "next/link";
import ConsultSteps from "@/components/c/ConsultSteps";
import { bannerImage, liveMethods } from "@/content/site";
import FrameMarkers from "./FrameMarkers";
import "../../app/(site)/home-g.css";

/**
 * 패턴(11-24): 단계형 폼, 홈 슬라이드 미리보기 장면.
 * 단계형 폼은 사이트의 ConsultSteps 를 그대로 그림(보내기 전까지는 아무것도 보내지 않음).
 * 홈 슬라이드는 스크롤로 움직이는 부품이라, GSlides 와 같은 마크업 · className 으로 둘째 장을 고정해 그림.
 */
const enLines = (en: string): [string, string] => {
  const w = en.split(" ");
  return w.length > 1 ? [w[0], w.slice(1).join(" ")] : [en, "Door"];
};
const slides = liveMethods.map((m) => ({ href: `/doors/${m.slug}`, img: bannerImage[m.slug], en: enLines(m.en), name: m.name, desc: m.lead }));
const K = 1;

const Slides = () => (
  <section className="gs dsf-gs" style={{ ["--e" as string]: 1 }} aria-label="여는 방식(보기)">
    <div className="gs-stage">
      <span className="dsf-gs-pin" aria-hidden="true" />
      <div className="gs-frame">
        {slides.map((s, i) => (
          <figure key={s.href} className={`gs-img${i <= K ? " on" : ""}`} style={{ zIndex: i }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt="" loading={i <= K ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
      {slides.map((s, i) => (
        <div key={s.href} className={`gs-txt g4${i === K ? " on" : ""}`} aria-hidden={i !== K}>
          <h3 className="gs-en">
            <span>{s.en[0]}</span>
            <span>{s.en[1]}</span>
          </h3>
          <p className="gs-name">{s.name}</p>
          <div className="gs-desc">
            <p>{s.desc}</p>
            <Link href={s.href} className="g-more" tabIndex={-1}>
              VIEW MORE
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </Link>
          </div>
        </div>
      ))}
      <ol className="gs-dots">
        {slides.map((s, i) => (
          <li key={s.href}>
            <button type="button" className={i === K ? "on" : ""} aria-label={`${s.name} 보기`} />
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const SCENES_B5: Record<string, React.ReactNode> = {
  /* ── 단계형 폼 ── */
  "steps-anatomy": (
    <div className="sg-sec ct-sec dsf-steps">
      <FrameMarkers
        items={[
          { n: 1, sel: ".ct-step:first-of-type .ct-idx", at: "l" },
          { n: 2, sel: ".ct-step:first-of-type .ct-ways", at: "b" },
          { n: 3, sel: ".ct-sum-h", at: "t" },
          { n: 4, sel: ".ct-req", at: "l" },
          { n: 5, sel: ".ct-submit", at: "l" },
        ]}
      >
        <ConsultSteps />
      </FrameMarkers>
    </div>
  ),

  /* ── 홈 슬라이드 ── */
  "slides-anatomy": (
    <div className="dsf-gs-wrap">
      <FrameMarkers
        items={[
          { n: 1, sel: ".dsf-gs-pin", at: "c" },
          { n: 2, sel: ".dsf-gs .gs-txt.on .gs-en span:first-child", at: "t" },
          { n: 3, sel: ".dsf-gs .gs-txt.on .gs-name", at: "l" },
          { n: 4, sel: ".dsf-gs .gs-txt.on .gs-desc p", at: "t" },
          { n: 5, sel: ".dsf-gs .gs-txt.on .g-more", at: "b" },
          { n: 6, sel: ".dsf-gs .gs-dots", at: "l" },
        ]}
      >
        <Slides />
      </FrameMarkers>
    </div>
  ),

  /* 11-26 속성 미리보기 — 번호 없이 */
  steps: (
    <div className="sg-sec ct-sec dsf-steps">
      <ConsultSteps />
    </div>
  ),
  slides: (
    <div className="dsf-gs-wrap">
      <Slides />
    </div>
  ),
};
