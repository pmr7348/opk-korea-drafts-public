"use client";

import { useEffect, useRef } from "react";
import { band, clamp01 } from "./rand";
import { fpProgress } from "./LFull";

/**
 * 첫 화면 (10-29 오후 2차) — 퍼펙트 슬라이딩 정면 도면. 천장 · 레일 아래 유리문 세 짝이 매달려 있고(롤러 = 점, 앞 문 뒤 롤러 = 로고 초록 점),
 * 스크롤하면 문이 왼쪽으로 겹쳐 열린다. 앞 문이 먼저, 나머지는 조금씩 늦게 따라와 끝에서 천천히 멈춘다(문마다 다른 용수철 = 연동 · 댐퍼).
 * 열린 틈으로 뒤 거실(Room — 창 · 펜던트 조명 · 소파 · 사이드 테이블 · 화분 · 러그 · 액자)이 선으로 그려진다(10-29 PM: 점 사진 대신). 마우스를 좌우로 움직이면 문이 살짝 따라 밀린다. 아래 치수선에 열린 정도 숫자.
 * 좌표는 SVG viewBox 1600×720 기준, 사진 칸은 같은 비율의 HTML 겹(%)으로 맞춘다.
 */
const VW = 1600;
const VH = 720;
const OP = { x: 300, y: 112, w: 1000, h: 520 }; // 문틀 안쪽(열리는 자리)
const PW = 352; // 문짝 폭 (세 짝이 조금씩 겹침)
const CLOSED = [OP.x, OP.x + 324, OP.x + 648];
const OPEN = [OP.x + 8, OP.x + 22, OP.x + 36]; // 왼쪽에 겹쳐 선다
const K = [0.05, 0.065, 0.085]; // 문마다 용수철 세기 — 앞 문(2)이 가장 빠르다
const D = [0.8, 0.78, 0.76];

export default function LHero() {
  const sec = useRef<HTMLElement>(null);
  const panels = useRef<(SVGGElement | null)[]>([]);
  const readout = useRef<HTMLSpanElement>(null);
  const dimBar = useRef<SVGLineElement>(null);

  useEffect(() => {
    const el = sec.current!;
    const x = [...CLOSED];
    const v = [0, 0, 0];
    let mx = 0; // -1 ~ 1
    let raf = 0;
    let running = false;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      kick();
    };
    const frame = () => {
      raf = 0;
      if (document.documentElement.classList.contains("pl-lock")) return kick();
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 풀페이지(LFull)면 면의 진행값, 아니면 스크롤
      const p = fpProgress(el) ?? clamp01(-r.top / Math.max(1, r.height - vh));
      const o = band(p, 0.08, 0.78);
      let moving = false;
      for (let i = 0; i < 3; i++) {
        const target = CLOSED[i] + (OPEN[i] - CLOSED[i]) * o - mx * 26 * (i + 1) * (1 - o * 0.7);
        v[i] += (target - x[i]) * K[i];
        v[i] *= D[i];
        x[i] += v[i];
        if (Math.abs(v[i]) > 0.05 || Math.abs(target - x[i]) > 0.3) moving = true;
        panels.current[i]?.setAttribute("transform", `translate(${(x[i] - CLOSED[i]).toFixed(2)} 0)`);
      }
      // 열린 폭 = 문틀 오른쪽 끝 - 앞 문 오른쪽 끝
      const gap = clamp01((OP.x + OP.w - (x[2] + PW)) / (OP.w - (OPEN[2] + PW - OP.x)));
      if (readout.current) readout.current.textContent = String(Math.round(gap * 100)).padStart(3, "0");
      dimBar.current?.setAttribute("x1", String((x[2] + PW).toFixed(1)));
      el.style.setProperty("--o", gap.toFixed(3));
      el.style.setProperty("--p", p.toFixed(3));
      if (moving) kick();
      else running = false;
    };
    const kick = () => {
      running = true;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onScroll = () => kick();
    kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onScroll);
    void running;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={sec} className="lx" aria-label="OPK Korea — 한 번 달면, 더는 신경 쓰지 않는 문">
      <div className="lx-stage">
        <div className="lx-top">
          <p className="l-label">
            <i className="l-dot g" /> OPK Korea — Door systems since 1996
          </p>
          <p className="l-cap lx-fig">Fig. 00 — Perfect Sliding, elevation 1:20</p>
        </div>

        <div className="lx-draw" style={{ aspectRatio: `${VW} / ${VH}` }}>
          <svg viewBox={`0 0 ${VW} ${VH}`} className="lx-svg" aria-hidden="true">
            {/* 문 뒤 공간 — 선으로 그린 거실. 문이 열리는 만큼(--o) 차례로(--s) 그려진다. 문짝(종이색 채움)이 위에 덮여 닫혀 있을 땐 안 보임 */}
            <Room />

            {/* 천장 · 천장 홈 · 레일 */}
            <path className="lx-l" d={`M40 60 H${VW - 40}`} />
            <path className="lx-l" d={`M${OP.x - 60} 60 V84 H${OP.x + OP.w + 60} V60`} />
            <path className="lx-l thin" d={`M${OP.x - 50} 84 H${OP.x + OP.w + 50}`} />
            <path className="lx-l thin" d={`M${OP.x + OP.w + 90} 60 V84 M${OP.x + OP.w + 82} 60 H${OP.x + OP.w + 98} M${OP.x + OP.w + 82} 84 H${OP.x + OP.w + 98}`} />
            <text x={OP.x + OP.w + 108} y="77" className="lx-t">18MM</text>
            {/* 벽 · 문틀 */}
            <path className="lx-l" d={`M${OP.x} 84 V${OP.y + OP.h} M${OP.x + OP.w} 84 V${OP.y + OP.h}`} />
            <path className="lx-hatch" d={`M${OP.x - 40} 84 V${OP.y + OP.h} M${OP.x + OP.w + 40} 84 V${OP.y + OP.h}`} />
            {/* 바닥 — 레일 없음 */}
            <path className="lx-l" d={`M40 ${OP.y + OP.h} H${VW - 40}`} />
            <path className="lx-l dash" d={`M${OP.x + 40} ${OP.y + OP.h + 14} H${OP.x + 420}`} />
            <text x={OP.x + 40} y={OP.y + OP.h + 34} className="lx-t">NO FLOOR RAIL</text>
            {/* 댐퍼 (왼쪽 끝) */}
            <path className="lx-l thin" d={`M${OP.x - 46} 88 H${OP.x - 6} V102 H${OP.x - 46} Z M${OP.x - 42} 95 l5 -4 l5 8 l5 -8 l5 8 l5 -8 l5 4`} />
            <text x={OP.x - 230} y="100" className="lx-t">DAMPER — SOFT STOP</text>
            {/* 문 세 짝 — 뒤(0)부터 앞(2) */}
            {CLOSED.map((cx, i) => (
              <g key={i} ref={(e) => void (panels.current[i] = e)} className={`lx-panel p${i}`}>
                <rect className="lx-door" x={cx} y={OP.y - 16} width={PW} height={OP.h + 10} />
                <rect className="lx-l thin" x={cx + 18} y={OP.y + 2} width={PW - 36} height={OP.h - 34} />
                <path className="lx-l thin glass" d={`M${cx + 60} ${OP.y + 40} L${cx + 170} ${OP.y + 190} M${cx + 96} ${OP.y + 40} L${cx + 190} ${OP.y + 168}`} />
                <path className="lx-l" d={`M${cx + PW - 30} ${OP.y + 210} V${OP.y + 300}`} />
                <path className="lx-l thin" d={`M${cx + 40} ${OP.y - 16} V${OP.y - 34} M${cx + PW - 40} ${OP.y - 16} V${OP.y - 34}`} />
                <circle className="lx-dot" cx={cx + 40} cy={OP.y - 40} r="7" />
                <circle className={`lx-dot${i === 2 ? " g" : ""}`} cx={cx + PW - 40} cy={OP.y - 40} r="7" />
                <text x={cx + 18} y={OP.y + OP.h - 14} className="lx-t">{`PANEL ${String(i + 1).padStart(2, "0")}`}</text>
              </g>
            ))}
            {/* 치수선 — 열린 폭 */}
            <path className="lx-l thin" d={`M${OP.x} ${OP.y + OP.h + 66} V${OP.y + OP.h + 82} M${OP.x + OP.w} ${OP.y + OP.h + 66} V${OP.y + OP.h + 82}`} />
            <line ref={dimBar} className="lx-l open" x1={OP.x + OP.w} y1={OP.y + OP.h + 74} x2={OP.x + OP.w} y2={OP.y + OP.h + 74} />
            <path className="lx-l thin" d={`M${OP.x} ${OP.y + OP.h + 74} H${OP.x + OP.w}`} />
          </svg>
          <p className="lx-read l-cap">
            Open <span ref={readout}>000</span>%
          </p>
        </div>

        <div className="lx-bot">
          <h1 className="lx-h">
            Doors that move
            <br />
            quietly.
          </h1>
          <p className="l-ko lx-ko">
            OPK는 1996년부터 문이 움직이는 방식을 만들어 왔습니다.
            <br />
            롤러 · 댐퍼 · 숨은 레일까지 부품부터 직접 만든 회사가, 이제 한국의 집에 맞는 중문을 만듭니다.
          </p>
          <p className="l-cap lx-hint">( Scroll to open ↓ )</p>
        </div>
      </div>
    </section>
  );
}

/** 문 뒤 거실 — 선 도면. 문짝이 왼쪽에 겹쳐 서므로 그림은 오른쪽(x 700~1290)에. 선마다 --s 순서로, 열린 정도(--o)를 따라 그려진다 */
function Room() {
  const B = OP.y + OP.h - 42; // 뒷벽 바닥선
  const F = OP.y + OP.h; // 앞 바닥
  const P = ({ d, s, cls = "" }: { d: string; s: number; cls?: string }) => (
    <path d={d} pathLength={1} className={`lx-r ${cls}`} style={{ ["--s" as string]: s }} />
  );
  return (
    <g className="lx-room">
      {/* 뒷벽 바닥선 · 걸레받이 · 바닥 원근선 */}
      <P d={`M${OP.x} ${B} H${OP.x + OP.w}`} s={0.02} />
      <P d={`M${OP.x} ${B - 8} H${OP.x + OP.w}`} s={0.05} cls="thin" />
      <P d={`M${OP.x + OP.w} ${B} L${OP.x + OP.w - 30} ${F} M${OP.x + 420} ${B} L${OP.x + 400} ${F}`} s={0.08} cls="thin" />
      {/* 창 — 바깥 틀 · 가운데 살 · 빛 사선 */}
      <P d="M1050 166 H1262 V436 H1050 Z" s={0.12} />
      <P d="M1062 178 H1250 V424 H1062 Z M1156 178 V424 M1062 300 H1250" s={0.18} cls="thin" />
      
      {/* 벽 액자 */}
      <P d="M760 250 H880 V340 H760 Z M772 262 H868 V328 H772 Z" s={0.22} cls="thin" />
      {/* 펜던트 조명 — 줄 · 갓 (전구는 초록 점) */}
      <P d={`M940 ${OP.y} V262`} s={0.26} cls="thin" />
      <P d="M900 300 Q940 248 980 300 Z" s={0.3} />
      {/* 소파 — 등받이 · 앉는 면 · 팔걸이 · 쿠션 · 다리 */}
      <P d="M792 472 Q792 456 808 456 H1012 Q1028 456 1028 472 V516" s={0.36} />
      <P d="M792 516 H1028 V556 H792 Z" s={0.4} />
      <P d="M766 492 Q766 482 776 482 H792 V556 H766 Z M1028 482 H1044 Q1054 482 1054 492 V556 H1028 Z" s={0.44} />
      <P d="M910 456 V516" s={0.48} />
      <P d={`M784 556 V${B} M1036 556 V${B}`} s={0.5} />
      {/* 사이드 테이블 · 컵 */}
      <P d={`M1086 520 H1146 M1116 520 V${B} M1096 ${B} H1136`} s={0.54} />
      <P d="M1104 520 V506 Q1116 496 1128 506 V520" s={0.56} cls="thin" />
      {/* 화분 · 식물 */}
      <P d={`M1196 ${B} L1188 506 H1240 L1232 ${B} Z`} s={0.6} />
      <P d="M1214 506 Q1206 440 1180 404 M1214 506 Q1220 430 1250 392 M1214 506 Q1196 470 1166 460 M1214 506 Q1236 470 1266 470" s={0.64} cls="thin" />
      {/* 러그 */}
      <P d={`M752 ${B + 10} H1100 L1124 ${F - 6} H728 Z`} s={0.7} cls="thin" />
      <circle cx="940" cy="292" r="5" className="lx-bulb" />
    </g>
  );
}

