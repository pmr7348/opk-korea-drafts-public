"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { GREEN_D, LOGO_D, LOGO_H, LOGO_W, O_HOLE } from "./logo";
import Paren from "./Paren";

/**
 * 첫 화면 + 줌 구간 (motoya 메인 첫 부분) — 한 화면에 고정된 채 스크롤로 이어진다:
 *  H (0 ~ .2)    첫 화면 = 사진 가운데 줄을 크게 당겨 본 상태(왼쪽 큰 한 문장, 앞 사진 끝이 왼쪽에 살짝). 몇 초마다 옆으로 한 장씩 넘어감.
 *                스크롤하면 카메라가 뒤로 빠지며 사진이 작아지고, 사진 사이가 벌어지며 (괄호 말)이 생기고, 위아래 줄이 들어온다.
 *  A (.2 ~ .44)  줄들이 옆으로 흐른다. 이 화면 전체가 로고 「o」 속 구멍 안
 *  B (.44 ~ .84) 더 뒤로 빠지며 구멍 둘레(o) → 로고 전체, 사진들은 o 속으로 작아짐
 *  C (.84 ~ 1)   로고가 조금 더 작아지며 위로, 아래에 한 문장
 * 사진층 = 평면 하나(transform-origin 0 0)에 줄 셋. 카메라(첫 화면 → 갤러리)와 o 줌을 곱해서 transform 한 번으로 놓는다.
 * 로고는 SVG viewBox 를 매 프레임 바꿔 확대(선명), 흰 덮개 mask 에 o 구멍만 뚫어 뒤 사진을 가린다.
 */
type Item = { src: string; kw: string; img?: string };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const N = 30; // 줄마다 칸 수
const START = 11; // 첫 화면에 보이는 가운데 줄 칸

export default function MoZoom({ hero, rows, title, line }: { hero: Item[]; rows: Item[][]; title: string[]; line: string }) {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const tab = useRef<HTMLAnchorElement>(null);
  const cap = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current!;
    const pl = plane.current!;
    const lines = Array.from(pl.querySelectorAll<HTMLElement>(".moz-row"));
    const P = hero.length;
    // 첫 화면 슬라이드 — cur(소수)가 tgt(정수)로 1.3초 동안 따라감. P 칸 넘으면 같은 그림 자리로 몰래 되돌림(이음매 없음)
    const sl = { cur: START, from: START, tgt: START, t0: 0 };
    let p = 0;
    let raf = 0;
    let anim = 0;

    let dead = false; // 화면이 사라진 뒤(페이지 이동 · 새로 불러오기) 남은 프레임이 그리지 않게
    const draw = () => {
      raf = 0;
      if (dead || !svg.current || !head.current || !tab.current || !cap.current) return;
      const W = el.clientWidth;
      const H = window.innerHeight;
      const mob = W <= 900;
      const r = el.getBoundingClientRect();
      p = clamp(-r.top / Math.max(1, r.height - H));
      const e0 = clamp(p / 0.2);
      const e = e0 * e0 * (3 - 2 * e0); // 부드러운 시작 · 끝 (cubic 보다 처음 반응이 빠름)
      const pA = clamp((p - 0.2) / 0.24);
      const pB = ease(clamp((p - 0.44) / 0.4));
      const pC = ease(clamp((p - 0.84) / 0.16));

      // 평면 안 칸 크기 (확대 1 기준)
      const w = mob ? W * 0.44 : W * 0.22;
      const h = w / 1.72; // 사진 비율(첫 화면 사진이 위아래로 덜 길게) — home-mo.css .moz-item > img 와 같게
      const g = mob ? W * 0.14 : W * 0.105;
      const S = g + (mob ? W * 0.46 : W * 0.19) * e;
      const pitch = w + S;
      pl.style.setProperty("--w", `${w}px`);
      pl.style.setProperty("--S", `${S}px`);
      pl.style.setProperty("--e", e.toFixed(3));
      const dy = mob ? 0.3 * H : Math.max(0.4 * H, h + 0.12 * H); // 줄 사이 — 위아래 줄은 화면 끝에서 조금 잘려도 됨
      lines.forEach((ln, i) => {
        const k = i === 1 ? sl.cur : START + (i === 0 ? 0.55 : -0.35);
        const drift = pA * W * (i === 1 ? 0.6 : i === 0 ? 0.42 : 0.75);
        ln.style.transform = `translate(${W / 2 - (k * pitch + w / 2) - drift}px, ${H / 2 + (i - 1) * dy - h / 2}px)`;
      });

      // 카메라: 첫 화면 사진 칸(hr)을 가득 채우는 배율 kh → 1
      const hr = mob ? { l: W * 0.16, r: W * 0.96, t: 96, b: 96 + H * 0.46 } : { l: W * 0.335, r: W - 10, t: 116, b: H - Math.max(64, H * 0.075) };
      const kh = Math.min((hr.r - hr.l) / w, (hr.b - hr.t) / h);
      const G = Math.exp(lerp(Math.log(kh), 0, e));
      const Ax = lerp((hr.l + hr.r) / 2, W / 2, e);
      const Ay = lerp((hr.t + hr.b) / 2, H / 2, e);

      // o 줌
      const { cx: CX, cy: CY, r: R } = O_HOLE;
      const s0 = (Math.hypot(W, H) / 2 / R) * 1.04;
      const s1 = Math.min((W * 0.6) / LOGO_W, (H * 0.36) / LOGO_H);
      let s = Math.exp(lerp(Math.log(s0), Math.log(s1), pB));
      s *= 1 - 0.36 * pC;
      const k = clamp((1 / s - 1 / s0) / (1 / s1 - 1 / s0));
      const cx = CX + (LOGO_W / 2 - CX) * k;
      const lift = H * 0.07 * pC;
      const cy = LOGO_H / 2 + lift / s;
      svg.current!.setAttribute("viewBox", `${cx - W / 2 / s} ${cy - H / 2 / s} ${W / s} ${H / s}`);
      const z = s / s0;
      const ox = (CX - cx) * s;
      const oy = (CY - cy) * s;
      // 화면 = C + o + z·(카메라(x) − C), 카메라(x) = A + G·(x − 가운데)
      const tx = W / 2 + ox + z * (Ax - W / 2 - (G * W) / 2);
      const ty = H / 2 + oy + z * (Ay - H / 2 - (G * H) / 2);
      pl.style.transform = `translate(${tx}px, ${ty}px) scale(${z * G})`;
      pl.style.opacity = String(1 - clamp((p - 0.74) / 0.12));
      el.firstElementChild!.classList.add("ready");

      const hd = head.current!;
      hd.style.opacity = String(1 - clamp(e * 2.6));
      hd.style.transform = `translateY(calc(-46% - ${e * 40}px))`;
      if (!mob) {
        // 제목 = 첫 화면에서 왼쪽 앞 사진 끝과 가운데 사진 사이 빈칸, 가운데보다 살짝 왼쪽(36%) (확대 kh 기준으로 잼)
        const curL = (hr.l + hr.r) / 2 - (kh * w) / 2;
        const prevR = curL - kh * g;
        hd.style.left = `${Math.max(prevR + 24, prevR + (curL - prevR - hd.offsetWidth) * 0.36)}px`;
      } else hd.style.left = "";
      tab.current!.classList.toggle("off", p > 0.9);

      const c = cap.current!;
      c.style.opacity = String(pC);
      c.style.transform = `translate(-50%, ${(1 - pC) * 24}px)`;
      c.style.top = `${H / 2 - lift + (LOGO_H / 2) * s + Math.max(18, H * 0.04)}px`;
    };

    const tick = (now: number) => {
      const t = clamp((now - sl.t0) / 1300);
      sl.cur = lerp(sl.from, sl.tgt, ease(t));
      if (t < 1) anim = requestAnimationFrame(tick);
      else {
        anim = 0;
        if (sl.tgt >= START + P) {
          sl.tgt -= P;
          sl.cur = sl.from = sl.tgt;
        }
      }
      draw();
    };
    const id = window.setInterval(() => {
      if (document.hidden || p > 0.01 || anim) return;
      sl.from = sl.cur;
      sl.tgt += 1;
      sl.t0 = performance.now();
      anim = requestAnimationFrame(tick);
    }, 5200);

    const on = () => !raf && (raf = requestAnimationFrame(draw));
    draw();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      dead = true;
      window.clearInterval(id);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(anim);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [hero.length]);

  const all = [rows[0], hero, rows[1]];
  const { cx, cy, r, gap } = O_HOLE;
  return (
    <section ref={root} className="moz" aria-label="OPK">
      <div className="moz-stage">
        <div ref={plane} className="moz-plane" aria-hidden="true">
          {all.map((row, ri) => (
            <div key={ri} className={`moz-row r${ri}`}>
              {Array.from({ length: N }, (_, i) => {
                const it = row[i % row.length];
                return (
                  <div key={i} className="moz-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.src} alt="" />
                    <span className="moz-slot">
                      <Paren img={it.img} className="moz-kw">
                        {it.kw}
                      </Paren>
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <svg ref={svg} className="moz-logo" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="moz-hole" maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
              <rect x="-20000" y="-20000" width="40000" height="40000" fill="#fff" />
              <circle cx={cx} cy={cy} r={r + 0.4} fill="#000" />
              <rect x={gap.x} y={gap.y} width={gap.w} height={gap.h} fill="#000" />
            </mask>
          </defs>
          <rect x="-20000" y="-20000" width="40000" height="40000" fill="#fff" mask="url(#moz-hole)" />
          <path d={LOGO_D} fillRule="evenodd" fill="#111" />
          <path d={GREEN_D} fill="#6cbd45" />
        </svg>
        <h1 ref={head} className="moz-h">
          {title.map((l, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {/* 마지막 마침표만 로고 초록 — 「opk」 끝 초록 반원과 같은 리듬 (10-29 PM) */}
              {i === title.length - 1 && l.endsWith(".") ? (
                <>
                  {l.slice(0, -1)}
                  <em className="moz-dot">.</em>
                </>
              ) : (
                l
              )}
            </span>
          ))}
        </h1>
        <p ref={cap} className="moz-cap">
          {line}
        </p>
      </div>
      <Link ref={tab} href="/showroom" className="mo-tab">
        <span>Showroom</span>
        파주 직영 쇼룸, 오픈 준비 중
      </Link>
    </section>
  );
}
