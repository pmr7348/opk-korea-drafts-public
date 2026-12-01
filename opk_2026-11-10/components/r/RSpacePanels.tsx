"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 11-26 a-2: 홈 「OPK 문 디자인」 위 — 화면 가득 연출 사진 + 세 칸 패널(레퍼런스: 예림 홈 「인테리어 공간」 구성 결, 내용 · 사진은 OPK).
 * - 뒤 사진은 AI 연출 사진(public/media/mood)이 천천히 번갈아 바뀜(6초)
 * - 칸에 마우스를 올리면(터치는 누르기 전 초점) 그 칸 사진으로 바뀌고 칸이 살짝 밝아짐
 * - 가운데 칸은 구간 이름 + 한 줄, 양옆 칸은 이름 + open
 */
export type SpacePanel = { title: string; desc?: string; href: string; img: string };

export default function RSpacePanels({ kicker, title, panels, slides }: { kicker: string; title: string; panels: [SpacePanel, SpacePanel, SpacePanel]; slides: string[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  // 11-26: 예림 「인테리어 공간」처럼 — 구간이 보이면 세 칸이 하나씩(0.5 · 1.0 · 1.5초 뒤) 세로축으로 뒤집히며 들어옴(flip-left)
  const sec = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpened(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOpened(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (hover !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => window.clearInterval(t);
  }, [hover, slides.length]);
  const showing = hover !== null ? panels[hover].img : slides[i];
  // 11-26: 사진이 많아져(38장) 한꺼번에 받지 않게 — 지금 · 바로 앞(사라지는 중) · 다음(미리 받기) 장과 칸 사진만 그림
  const n = slides.length;
  const near = [slides[(i - 1 + n) % n], slides[i], slides[(i + 1) % n]];
  const all = Array.from(new Set([...near, ...panels.map((p) => p.img)]));
  return (
    <section ref={sec} className={`rspan${opened ? " is-open" : ""}`} aria-label={title}>
      <div className="rspan-bg" aria-hidden="true">
        {all.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" loading="lazy" className={src === showing ? "on" : undefined} />
        ))}
      </div>
      <header className="rspan-head">
        <p className="rspan-k">{kicker}</p>
        <h2>{title}</h2>
      </header>
      <ul className="rspan-cols">
        {panels.map((p, n) => (
          <li key={p.title} className={`${n === 1 ? "is-mid" : ""}${hover === n ? " is-on" : ""}`} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n)} onBlur={() => setHover(null)}>
            <Link href={p.href}>
              <b>{p.title}</b>
              {p.desc ? (
                <>
                  <i className="rspan-bar" aria-hidden="true" />
                  <span className="rspan-d">{p.desc}</span>
                </>
              ) : (
                <span className="rspan-open" aria-hidden="true">
                  <i />
                  open
                  <i />
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
