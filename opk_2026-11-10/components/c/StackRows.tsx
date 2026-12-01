"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import WordRise from "@/components/c/WordRise";
import HardwareSketch, { type HardwareSketchKind } from "@/components/site/HardwareSketch";

/**
 * 「왜 이렇게 부드럽지?」 — makervil.com/en/about 의 Service 구간 방식:
 * 위에 큰 문장, 아래 줄마다 [사진 | 번호 | 제목 · 설명 | 키워드 목록]. 줄은 스크롤하면 헤더 아래에 차례로 붙고(sticky),
 * 다음 줄이 아래에서 올라와 앞 줄 위에 겹쳐 쌓인다(CSS sticky). 지금 맨 위에 올라온 줄(.on)의 스케치만 움직인다.
 */
export type StackRow = { title: string; desc: string; img: string; tags: string[]; sketch?: HardwareSketchKind };

export default function StackRows({ lead, rows, link }: { lead: React.ReactNode; rows: StackRow[]; link?: { href: string; label: string } }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const rows = Array.from(listRef.current?.children ?? []) as HTMLElement[];
      // 화면 아래쪽 40% 안으로 들어온 줄 중 가장 뒤의 줄 = 지금 맨 위에 쌓인 줄
      let k = 0;
      rows.forEach((r, i) => {
        if (r.getBoundingClientRect().top < window.innerHeight * 0.6) k = i;
      });
      setOn(k);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="sk">
      <WordRise className="sk-lead">{lead}</WordRise>
      <ol ref={listRef} className="sk-list">
        {rows.map((r, i) => (
          <li key={r.title} className={`sk-row${i === on ? " on" : ""}`} style={{ zIndex: i + 1, top: `calc(var(--hh) + var(--strip) * ${i})`, minHeight: `calc(var(--strip) * ${2.2 + rows.length - 1 - i})` }}>
            <figure className={r.sketch ? "hardware-sketch-frame" : undefined}>
              {r.sketch ? <HardwareSketch kind={r.sketch} /> : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.img} alt="" loading="lazy" />
              )}
            </figure>
            <span className="sk-n">{String(i + 1).padStart(2, "0")}</span>
            <div className="sk-body">
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
            <ul className="sk-tags">
              {r.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {link && (
        <Link href={link.href} className="sbx-more sk-more">
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  );
}
