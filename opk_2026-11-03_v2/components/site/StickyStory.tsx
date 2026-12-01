"use client";

import { useEffect, useRef, useState } from "react";

/** 「왜 이렇게 부드럽지?」 — 이미지는 고정, 스크롤하면 질문이 하나씩 바뀌고 이미지가 따라 바뀐다 */
export default function StickyStory({ items }: { items: { q: string; a: string; photo: string }[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ss">
      <div className="ss-media" aria-hidden="true">
        <div className="ss-frame">
          {items.map((it, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={it.photo + i} src={it.photo} alt="" className={i === active ? "on" : ""} />
          ))}
          <div className="ss-count">
            <b>{String(active + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
          </div>
          <ol className="ss-dots">
            {items.map((_, i) => (
              <li key={i} className={i === active ? "on" : ""} />
            ))}
          </ol>
        </div>
      </div>
      <div className="ss-steps">
        {items.map((it, i) => (
          <article key={it.q} data-i={i} ref={(el) => void (refs.current[i] = el)} className={`ss-step${i === active ? " on" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.photo} alt="" className="ss-inline" />
            <p className="ss-n">{String(i + 1).padStart(2, "0")}</p>
            <h3>{it.q}</h3>
            <p>{it.a}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
