"use client";

import { useEffect, useRef } from "react";

/**
 * 홈 11-02 v3 — 철학과 큰 낱말 사이, 한 장면처럼 이어지는 세 구간(스크롤해도 「내린다」는 느낌 없이):
 *  ① 시스템: 어둠에 레일이 그어지고 바퀴가 그 위를 굴러감 — 지나간 자리마다 네 칸이 나타남.
 *     끝에 레일이 천장으로 올라가고, 그 레일에 매달린 유리문이 옆에서 밀려 들어와 화면을 닫음
 *  ② 공간에 단 문: 닫힌 유리문(뒤 공간이 흐릿하게 비침)이 밀려 열리면 공간이 드러나고, 그 안으로 걸어 들어가면
 *     다음 유리문이 밀려옴. 마지막엔 검은 문이 닫힘
 *  ⑤ 우리의 방식: 롤러 클로즈업에서 카메라가 물러나듯 — 사진이 작아지면 뒤의 더 넓은 장면이 드러남(재고 → 깎고 → 밀어 보고 → 닫아 봅니다),
 *     끝엔 네 장이 한 줄로 놓임 → 큰 낱말로
 *  연출은 전부 스크롤 진행으로(요소 style 직접), 모양은 home-rail.css(.mv- · .zo-)
 */
type Door = { name: string; lead: string; kw: string; img: string };
type Sys = { t: string; d: string };
type Step = { v: string; img: string };

const U1 = 2.6; // ① 길이(화면 수)
const UD = 1.6; // 문 하나 길이
const UZ = 4.6; // ⑤ 길이

export default function RailJourney({ sys, doors, steps }: { sys: Sys[]; doors: Door[]; steps: Step[] }) {
  const mvRef = useRef<HTMLElement>(null);
  const zoRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const mv = mvRef.current, zo = zoRef.current;
    if (!mv || !zo) return;
    const q = <T extends HTMLElement>(r: HTMLElement, s: string) => Array.from(r.querySelectorAll<T>(s));
    const rail = mv.querySelector<HTMLElement>(".mv-rail")!;
    const wheel = mv.querySelector<HTMLElement>(".mv-wheel")!;
    const wheelI = mv.querySelector<HTMLElement>(".mv-wheel i")!;
    const title = mv.querySelector<HTMLElement>(".mv-title")!;
    const sysEls = q(mv, ".mv-sys");
    const rooms = q(mv, ".mv-room");
    const glass = q(mv, ".mv-glass"); // 문 수 + 1(마지막 = 검은 문)
    const caps = q(mv, ".mv-cap");
    const imgs = q(zo, ".zo-img");
    const verbs = q(zo, ".zo-verb");
    const tags = q(zo, ".zo-tag");
    const zoLab = zo.querySelector<HTMLElement>(".zo-lab")!;
    const N = rooms.length, M = imgs.length;
    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const sm = (v: number) => {
      const x = clamp(v);
      return x * x * (3 - 2 * x);
    };
    const size = () => {
      mv.style.height = `${(1 + U1 + UD * N) * 100}vh`;
      zo.style.height = `${(1 + UZ) * 100}vh`;
    };
    size();
    const prog = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    };
    let raf = 0;
    const draw = () => {
      const W = window.innerWidth, H = window.innerHeight;
      // ───── ① + ②
      const u = prog(mv) * (U1 + UD * N);
      const a = clamp(u / U1);
      rail.style.transform = `scaleX(${sm(a / 0.08).toFixed(4)})`;
      const lift = sm((a - 0.86) / 0.1); // 레일이 천장으로
      const ry = 50 - 43 * lift;
      rail.style.top = `${ry}vh`;
      rail.style.opacity = (1 - sm((clamp((u - U1) / UD) - 0.2) / 0.25)).toFixed(3); // 첫 문이 열리면 레일 선은 물러남
      const roll = clamp((a - 0.08) / 0.72);
      const wx = 0.04 + 0.92 * roll;
      const R = 30;
      wheel.style.opacity = (sm((a - 0.02) / 0.06) * (1 - sm((a - 0.9) / 0.08))).toFixed(3);
      wheel.style.transform = `translate3d(${(wx * W - R).toFixed(1)}px, calc(${ry}vh - ${2 * R + 1}px), 0)`;
      wheelI.style.transform = `rotate(${(((wx * W) / R) * 180) / Math.PI}deg)`;
      const out1 = 1 - sm((a - 0.82) / 0.06);
      title.style.opacity = (sm((a - 0.04) / 0.1) * out1).toFixed(3);
      sysEls.forEach((el, i) => {
        const pos = 0.125 + 0.25 * i;
        const s = sm((wx - pos + 0.05) / 0.07) * out1;
        el.style.opacity = s.toFixed(3);
        el.style.transform = `translateY(${((1 - s) * 18).toFixed(1)}px)`;
      });
      // 문 i: 들어옴(enter) → 열림(o) → 걸어 들어감(w)
      const bOf = (i: number) => clamp((u - U1 - UD * i) / UD);
      const enter = (i: number) => (i === 0 ? sm((a - 0.9) / 0.1) : sm((bOf(i - 1) - 0.8) / 0.2));
      for (let i = 0; i <= N; i++) {
        const e = enter(i);
        const b = i < N ? bOf(i) : 0;
        const o = i < N ? sm((b - 0.12) / 0.4) : 0;
        const w = i < N ? sm((b - 0.8) / 0.2) : 0;
        const g = glass[i];
        const gx = e < 1 ? (1 - e) * 100 : -o * 100;
        g.style.visibility = e > 0 && o < 1 ? "visible" : "hidden";
        g.style.transform = `translate3d(${gx.toFixed(2)}%,0,0)`;
        if (i < N) {
          const room = rooms[i];
          const nextIn = enter(i + 1);
          room.style.visibility = e > 0 && nextIn < 1 ? "visible" : "hidden";
          room.style.clipPath = e < 1 ? `inset(0 0 0 ${((1 - e) * 100).toFixed(2)}%)` : "";
          room.style.transform = `scale(${(1.12 - 0.12 * o + 0.35 * w).toFixed(4)})`;
          caps[i].style.opacity = (sm((b - 0.42) / 0.14) * (1 - sm((b - 0.76) / 0.08))).toFixed(3);
        }
      }
      // ───── ⑤
      const z = prog(zo) * UZ;
      const tw = Math.min(0.19 * W, 300), th = tw * 1.25, gap = Math.min(0.02 * W, 28);
      const x0 = (W - M * tw - (M - 1) * gap) / 2, y0 = (H - th) / 2 - H * 0.02;
      imgs.forEach((el, k) => {
        const s = sm((z - k - 0.45) / 0.55);
        const shown = k === 0 ? z > 0 : z > k - 0.55;
        el.style.visibility = shown ? "visible" : "hidden";
        const x = x0 + k * (tw + gap), y = y0;
        el.style.left = `${(x * s).toFixed(1)}px`;
        el.style.top = `${(y * s).toFixed(1)}px`;
        el.style.width = `${(W + (tw - W) * s).toFixed(1)}px`;
        el.style.height = `${(H + (th - H) * s).toFixed(1)}px`;
        el.style.borderRadius = `${(6 * s).toFixed(1)}px`;
        if (k === 0) el.style.opacity = sm(z / 0.25).toFixed(3); // 검은 문이 닫힌 어둠에서 떠오름(⑤는 ② 끝 화면에 겹쳐 시작)
        verbs[k].style.left = `${x0.toFixed(1)}px`; // 사진 줄 왼쪽 끝에 맞춤
        verbs[k].style.opacity = (sm((z - k + 0.1) / 0.18) * (1 - sm((z - k - 0.42) / 0.1))).toFixed(3);
        tags[k].style.opacity = sm((s - 0.85) / 0.15).toFixed(3); // 작아져 자리에 놓이면 바로 아래 글
      });
      zoLab.style.opacity = sm((z - (M - 1) - 0.6) / 0.3).toFixed(3);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [doors.length, steps.length]);

  return (
    <>
      {/* ① 시스템 → ② 문 — 한 고정 화면 안에서 이어짐 */}
      <section ref={mvRef} className="rl-mv" id="system" data-rl-theme="dark">
        <div className="mv-st">
          {doors.map((d, i) => (
            <figure key={d.name} className="mv-room" style={{ zIndex: 2 + i * 2 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.img} alt="" loading="lazy" />
              <figcaption className="mv-cap">
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(doors.length).padStart(2, "0")}
                </span>
                <b>{d.name}</b>
                <em>{d.lead}</em>
              </figcaption>
            </figure>
          ))}
          {doors.map((d, i) => (
            <div key={d.name} className="mv-glass" style={{ zIndex: 3 + i * 2 }} aria-hidden="true">
              <i className="mv-handle" />
              <p>
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(doors.length).padStart(2, "0")}
                </span>
                {d.kw} 문
              </p>
            </div>
          ))}
          <div className="mv-glass is-close" style={{ zIndex: 3 + doors.length * 2 }} aria-hidden="true" />
          <div className="mv-title">
            <p className="rl-lab">SYSTEM</p>
            <h2>
              처음부터,
              <br />
              하나의 시스템으로.
            </h2>
          </div>
          <i className="mv-rail" aria-hidden="true" />
          <span className="mv-wheel" aria-hidden="true">
            <i />
          </span>
          <ol className="mv-sys-row">
            {sys.map((s, i) => (
              <li key={s.t} className="mv-sys">
                <span>{String(i + 1).padStart(2, "0")} /</span>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ⑤ 우리의 방식 — 클로즈업에서 물러나며 */}
      <section ref={zoRef} className="rl-zo" id="approach" data-rl-theme="dark">
        <div className="zo-st">
          {steps.map((s, k) => (
            <figure key={s.v} className="zo-img" style={{ zIndex: 10 - k }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" loading="lazy" />
              <figcaption className="zo-tag">{s.v}</figcaption>
            </figure>
          ))}
          {steps.map((s) => (
            <p key={s.v} className="zo-verb">
              {s.v}
            </p>
          ))}
          <p className="rl-lab zo-lab">OUR APPROACH — OPK는 문 하나를 이렇게 만듭니다</p>
        </div>
      </section>
    </>
  );
}
