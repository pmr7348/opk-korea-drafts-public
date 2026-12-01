"use client";

import { useEffect, useRef, useState } from "react";
import DoorTypeIcon from "./DoorTypeIcon";
import { products } from "@/lib/site";
import t from "@/messages/ko";

/**
 * 기능 2. 하나의 시스템, 여덟 가지 적용 방식.
 * 섹션을 고정한 채 스크롤하면 이름표가 차례로 켜진다(부록 B 1단계).
 * TODO: 대표님 3D 영상 원본(이름표 없는 고해상도) 수령 시 .apps-frame 안을 <video>로 교체하고,
 *       이름표는 지금처럼 사이트 글자로 얹는다.
 */
export default function Applications() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 860px)");
    const upd = () => setPinned(!mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(0.9999, Math.max(0, -r.top / total));
      setActive(Math.floor(p * products.length));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned]);

  const cur = products[active];
  const item = t.applications.items[cur.slug];

  return (
    <section className="apps" id="applications" aria-labelledby="apps-title">
      <div ref={ref} className={`apps-pin ${pinned ? "" : "is-static"}`}>
        <div className="apps-sticky">
          <div className="container apps-grid">
            <div className="apps-head">
              <p className="eyebrow">{t.applications.eyebrow}</p>
              <p className="apps-en">{t.applications.titleEn}</p>
              <h2 id="apps-title" className="h2">
                {t.applications.title.split(", ").map((l, i, a) => (
                  <span key={l} className="block">
                    {l}
                    {i < a.length - 1 ? "," : ""}
                  </span>
                ))}
              </h2>
              <p className="lead">{t.applications.sub}</p>
            </div>

            <div className="apps-stage">
              <div className="apps-frame">
                <div className="apps-frame-art" key={cur.slug}>
                  <DoorTypeIcon type={cur.slug} className="apps-big-icon" />
                </div>
                <div className="apps-frame-caption">
                  <span className="apps-count">
                    {String(active + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
                  </span>
                  <strong>
                    {item.name}
                    {item.sub && <small> {item.sub}</small>}
                  </strong>
                  <span>{item.d}</span>
                </div>
                <span className="apps-frame-note">{t.applications.videoNote}</span>
              </div>

              <ul className="apps-labels" aria-label="적용 방식">
                {products.map((pr, i) => (
                  <li key={pr.slug}>
                    <button
                      className={i === active ? "is-on" : i < active ? "is-seen" : ""}
                      onClick={() => {
                        const el = ref.current;
                        if (!pinned || !el) return setActive(i);
                        const total = el.offsetHeight - window.innerHeight;
                        const top = el.getBoundingClientRect().top + window.scrollY;
                        window.scrollTo({ top: top + ((i + 0.5) / products.length) * total, behavior: "smooth" });
                      }}
                    >
                      {pr.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="product-grid">
          {products.map((pr) => {
            const it = t.applications.items[pr.slug];
            return (
              <li key={pr.slug}>
                <a href={`/products/${pr.slug}`} className={`product-card reveal ${pr.main ? "is-main" : ""}`}>
                  <div className="product-card-top">
                    <DoorTypeIcon type={pr.slug} />
                    {pr.main && <span className="badge">{t.applications.main}</span>}
                  </div>
                  <h3>
                    {it.name}
                    {it.sub && <small>{it.sub}</small>}
                  </h3>
                  <p>{it.d}</p>
                  <span className="product-card-more">
                    {t.applications.detail} <Arrow />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="center">
          <a href="/products" className="btn btn-ghost">
            {t.applications.viewAll} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
