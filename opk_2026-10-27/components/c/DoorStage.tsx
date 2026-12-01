"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DoorThumb from "./DoorThumb";

/**
 * 「여는 방식으로 고르는 문」 — 아코디언 가로 띠.
 * 문 8개가 좁은 세로 띠로 나란히 서 있고, 마우스를 올린(또는 차례가 된) 띠가 넓어지며 실사 사진이 나타난다.
 * 손그림 열림은 규칙 하나 — 넓어진 띠 위에 마우스가 머물 때만(띠가 다 넓어진 뒤) 나타나 그 방식대로 열린다 (DoorThumb, 11/06 PM).
 * 터치 기기는 펼친 띠가 화면 가운데에 오면. 아무도 만지지 않으면 몇 초마다 다음 띠로 넘어간다(사진만, 마우스가 구간 위에 있으면 멈춤).
 */
export type StageDoor = { slug: string; name: string; alias: string; how: string; lead: string; fits: string[]; href: string; img: string };

const AUTO_MS = 5600;

export default function DoorStage({ doors, title, more }: { doors: StageDoor[]; title: string; more?: { href: string; label: string } }) {
  const [cur, setCur] = useState(0);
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
              <Link href={d.href} className="dac-link dst-big" onFocus={() => setCur(i)} aria-label={`${d.name} — ${d.how}`}>
                <span className="dac-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="dac-v" aria-hidden="true">{d.name}</span>
                <DoorThumb slug={d.slug} img={d.img} full className="dac-fig" />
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
