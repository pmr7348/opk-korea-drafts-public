"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DoorSketch from "@/components/site/DoorSketch";

/**
 * 「여는 방식으로 고르는 문」 — 아코디언 가로 띠.
 * 문 8개가 좁은 세로 띠로 나란히 서 있고, 마우스를 올린(또는 차례가 된) 띠가 넓어지며 스케치가 크게 나타나 그 방식대로 열린다.
 * 아무도 만지지 않으면 몇 초마다 다음 띠가 넓어진다 (마우스가 구간 위에 있으면 멈춤).
 */
export type StageDoor = { slug: string; name: string; alias: string; how: string; lead: string; fits: string[]; href: string };

const OPEN_MS = 2400; // 열림 ↔ 닫힘 바뀌는 간격
const AUTO_MS = 5600;

export default function DoorStage({ doors, title, more }: { doors: StageDoor[]; title: string; more?: { href: string; label: string } }) {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0, rootMargin: "-25% 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 띠가 넓어진 뒤 열림 → 머묾 → 닫힘을 반복
  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOpen(false);
    const t0 = window.setTimeout(() => setOpen(true), 700);
    const loop = window.setInterval(() => setOpen((v) => !v), OPEN_MS);
    return () => {
      window.clearTimeout(t0);
      window.clearInterval(loop);
    };
  }, [cur, seen]);

  useEffect(() => {
    if (!seen || hold) return;
    const t = window.setTimeout(() => setCur((v) => (v + 1) % doors.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [cur, seen, hold, doors.length]);

  return (
    <section ref={ref} className="dst" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="sbx-head">
        <h2>{title}</h2>
        {more && (
          <Link href={more.href} className="sbx-more">
            {more.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>

      <ol className="dac" aria-label="문 방식">
        {doors.map((d, i) => {
          const on = i === cur;
          return (
            <li key={d.slug} className={`dac-item${on ? " on" : ""}`} onMouseEnter={() => setCur(i)}>
              <Link href={d.href} className={`dac-link dst-big${on && open ? " open" : ""}`} onFocus={() => setCur(i)} aria-label={`${d.name} — ${d.how}`}>
                <span className="dac-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="dac-v" aria-hidden="true">{d.name}</span>
                <figure className="door-sketch-card dac-fig">
                  <DoorSketch method={d.slug} />
                </figure>
                <span className="dac-info">
                  <span className="dac-alias">{d.alias}</span>
                  <span className="dac-name">{d.name}</span>
                  <span className="dac-lead">{d.lead || d.how}</span>
                  <span className="dac-more">
                    자세히 보기 <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
