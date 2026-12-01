"use client";

import Link from "next/link";
import WordRise from "@/components/c/WordRise";
import { useEffect, useRef, useState } from "react";
import { pencilLine } from "@/components/site/DoorSketch";

/**
 * 홈 「OPK 한눈에」 — makervil.com/en/about 의 Process 구간 방식 (단계에 큰 숫자 value · unit을 넣을 수 있다):
 * 왼쪽: 괄호 라벨 + 첫 줄을 들여 쓴 큰 문장, 아래 세로선을 따라 01~04 단계.
 * 진행되는 동안 구간 전체가 화면 한 장(100vh)에 고정되고, 스크롤 진행률로 단계가 넘어간다.
 * 오른쪽: 사진. 다음 단계로 넘어가면
 * 그 단계 사진이 가운데의 작은 네모에서 시작해 사진 틀 전체로 커지며 앞 사진을 덮는다.
 */
export type ProcessStep = { title: string; desc: string; img: string; value?: string; unit?: string };

/** 진행선 — 문 스케치(DoorSketch)와 같은 흔들리는 연필 획 (viewBox 0 0 24 1000을 세로로 늘려 쓴다) */
const PENCIL_A = pencilLine(12, 0, 12, 1000, 3);
const PENCIL_B = pencilLine(11, 4, 13, 996, 11);
const TICKS = [0, 1, 2, 3].map((k) => pencilLine(1, 3, 29, 3 + (k % 2 ? 0.6 : -0.6), k * 5 + 2));
const MARK = [pencilLine(3, 3, 11, 3, 1), pencilLine(11, 3, 11, 11, 2), pencilLine(11, 11, 3, 11, 3), pencilLine(3, 11, 3, 3, 4), pencilLine(4, 7, 10, 6, 5)].join(" ");

/** 단계가 처음 켜질 때 숫자가 세어 올라간다 (1996처럼 큰 수는 끝자리 몇십만) */
function Num({ value, run }: { value: string; run: boolean }) {
  const n = Number(value);
  const [v, setV] = useState<number | null>(null);
  const done = useRef(false);
  useEffect(() => {
    if (!run || done.current || !Number.isFinite(n)) return;
    done.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = n > 200 ? n - 30 : 0;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      setV(Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
      else setV(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, n]);
  return <>{v ?? value}</>;
}

export default function SmoothProcess({ label, lead, rest, steps, link }: { label?: string; lead: string; rest: string; steps: ProcessStep[]; link?: { href: string; label: string } }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setActive(Math.floor(p * steps.length));
      el.style.setProperty("--sp", p.toFixed(4));
      // 작은 네모 · 진한 연필 선: 지금 단계(active)의 눈금에 맞춘다 — 사이로 어중간하게 멈추지 않게 (CSS로 부드럽게 옮겨 감)
      const ol = el.querySelector<HTMLElement>(".sp-steps");
      const lis = Array.from(ol?.children ?? []).filter((c) => c.tagName === "LI") as HTMLElement[];
      if (ol && lis.length) {
        const k = Math.min(lis.length - 1, Math.floor(p * steps.length));
        const li = lis[k];
        const y = li.offsetTop + parseFloat(getComputedStyle(li).fontSize) * 0.95;
        ol.style.setProperty("--mk", `${(y - 4).toFixed(1)}px`);
        ol.style.setProperty("--fill", Math.min(1, y / Math.max(1, ol.offsetHeight)).toFixed(4));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    // 글꼴 · 사진이 늦게 불러와져 줄 높이가 바뀌어도 눈금 자리를 다시 잰다
    document.fonts?.ready.then(on);
    window.addEventListener("load", on);
    const ro = new ResizeObserver(on);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      window.removeEventListener("load", on);
      ro.disconnect();
    };
  }, [steps.length]);

  return (
    <section ref={ref} className="sp" style={{ height: `${steps.length * 70 + 100}vh` }}>
      <div className="sp-stage">
      <div className="sp-l">
        {label && <p className="sp-label">({label})</p>}
        <WordRise>
          <span className="sp-indent">{lead}</span> {rest}
        </WordRise>
        <ol className="sp-steps">
          {/* 손으로 그은 연필 선: 옅은 두 겹 + 위에서부터 그려지는 진한 선 + 연필로 그린 작은 네모 (문 스케치와 같은 선) */}
          <svg className="sp-pencil" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="sp-pencil-base" d={PENCIL_A} />
            <path className="sp-pencil-base b" d={PENCIL_B} />
            <path className="sp-pencil-ink" d={PENCIL_A} pathLength={1} />
          </svg>
          <svg className="sp-pencil-mark" viewBox="0 0 14 14" aria-hidden="true">
            <path d={MARK} />
          </svg>
          {steps.map((s, i) => (
            <li key={s.title} className={i === active ? "on" : i < active ? "past" : ""}>
              <svg className="sp-tick" viewBox="0 0 30 6" aria-hidden="true">
                <path d={TICKS[i % TICKS.length]} />
              </svg>
              <span className="sp-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>
                  {s.value && (
                    <b className="sp-v">
                      <Num value={s.value} run={i <= active} />
                      {s.unit}
                    </b>
                  )}
                  {s.title}
                </h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        {link && (
          <Link href={link.href} className="sbx-more sp-more">
            {link.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <div className="sp-r" aria-hidden="true">
        <div className="sp-frame">
          {steps.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.img + i} src={s.img} alt="" className={i < active ? "past" : i === active ? "on" : ""} style={{ zIndex: i + 1 }} />
          ))}
          {steps[active]?.img.includes("/generated/") && <span className="sbx-image-note" style={{ zIndex: steps.length + 1 }}>AI 연출 이미지</span>}
        </div>
      </div>
      </div>
    </section>
  );
}
