"use client";

import { useEffect, useRef } from "react";
import { LAND_B64, LAND_COLS, LAND_ROWS } from "./land";
import { clamp01, fitCanvas, loopWhenVisible } from "./rand";

/**
 * 점 세계지도 — 지구를 위에서 비스듬히 내려다본 곡면 위에 육지를 1° 점으로, 바다는 성긴 옅은 점으로 찍는다.
 * 독일(OPK Europe)과 파주(OPK 코리아)에 핀을 꽂고, 둘을 잇는 초록 호가 화면에 들어오면 그어진다. 핀 둘레 육지는 초록 점.
 * 마우스를 좌우로 움직이면 지구가 살짝 돈다. 화면에 보일 때만 그린다.
 */
type Pin = { lat: number; lon: number; t: string; s: string };
const PINS: Pin[] = [
  { lat: 51, lon: 10, t: "OPK Europe", s: "독일 법인" },
  { lat: 37.76, lon: 126.78, t: "OPK 코리아", s: "파주 쇼룸 · 오픈 준비 중" },
];
const L0 = 68; // 화면 가운데 경도
const TILT = 0.1; // 정면에 오는 위도 ≈ -TILT (라디안) — 적도 조금 아래를 보고, 위쪽은 북극까지 휘어 넘어간다
const SQ = 0.5; // 세로로 눌러 납작한 띠 모양으로
const D2R = Math.PI / 180;

/** 육지 비트맵 → [위도, 경도] 목록 */
function landPoints() {
  const bin = atob(LAND_B64);
  const out: [number, number][] = [];
  for (let r = 0; r < LAND_ROWS; r++)
    for (let c = 0; c < LAND_COLS; c++) {
      const i = r * LAND_COLS + c;
      if (bin.charCodeAt(i >> 3) & (1 << (i & 7))) out.push([89.5 - r, -179.5 + c]);
    }
  return out;
}

/** dark = 어두운 바탕용(홈 푸터, 10-29 v2): 육지 · 바다 · 핀 선을 밝은 색으로 */
/** grey = 흰 바탕 푸터용(서브페이지, 10-29 PM): 옅은 회색 점 */
export default function LGlobe({ dark = false, grey = false, className = "" }: { dark?: boolean; grey?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const labs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = box.current!;
    const c = cv.current!;
    let { ctx, W, H } = fitCanvas(c);
    const ro = new ResizeObserver(() => ({ ctx, W, H } = fitCanvas(c)));
    ro.observe(el);
    const land = landPoints();
    const near = (la: number, lo: number) => PINS.some((p) => Math.hypot(la - p.lat, (lo - p.lon) * Math.cos(p.lat * D2R)) < 5.5);
    const green = land.map(([la, lo]) => near(la, lo));
    const sea: [number, number][] = [];
    for (let la = -60; la <= 80; la += 3) for (let lo = -180; lo < 180; lo += 3) sea.push([la, lo]);
    let mx = 0;
    let yaw = 0;
    let t0 = -1;
    const onMove = (e: PointerEvent) => (mx = (e.clientX / window.innerWidth - 0.5) * 2);
    window.addEventListener("pointermove", onMove, { passive: true });

    const frame = (now: number) => {
      if (t0 < 0) t0 = now;
      const t = (now - t0) / 1000;
      yaw += (mx * 12 + Math.sin(t * 0.15) * 4 - yaw) * 0.04;
      const R = W * 0.6;
      const thin = R < 700;
      const cx = W / 2;
      const cy = H * 0.3 + R * SQ;
      const ct = Math.cos(TILT);
      const st = Math.sin(TILT);
      // 위도 · 경도 (+ 높이) → 화면 x, y, 앞쪽 정도 z
      const P = (la: number, lo: number, h = 1) => {
        const a = la * D2R;
        const b = (lo - L0 - yaw) * D2R;
        const x = Math.cos(a) * Math.sin(b) * h;
        const y = Math.sin(a) * h;
        const z = Math.cos(a) * Math.cos(b) * h;
        const y2 = y * ct + z * st;
        const z2 = -y * st + z * ct;
        return [cx + x * R, cy - y2 * R * SQ, z2] as const;
      };

      ctx.clearRect(0, 0, W, H);
      // 바다 — 성긴 옅은 점
      ctx.fillStyle = dark ? "rgba(255,255,255,.22)" : grey ? "rgba(21,21,21,.08)" : "rgba(21,21,21,.18)";
      for (const [la, lo] of sea) {
        const [x, y, z] = P(la, lo);
        if (z < 0.05 || y < 0 || y > H) continue;
        const s = 0.8 + z * 0.8;
        ctx.globalAlpha = clamp01(z * 3);
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      // 육지 — 1° 점, 앞쪽일수록 크고 진하게
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass ? "#6cbd45" : dark ? "#d9dbe3" : grey ? "#8e949b" : "#2f3338";
        for (let i = 0; i < land.length; i++) {
          if (green[i] !== !!pass) continue;
          // 상자가 좁으면(지구가 작으면) 바둑판처럼 한 칸씩 건너 점을 반만 — 너무 빽빽해 보여서
          if (thin && (Math.floor(land[i][0]) + Math.floor(land[i][1])) & 1) continue;
          const [x, y, z] = P(land[i][0], land[i][1]);
          if (z < 0.04 || y < -4 || y > H + 4 || x < -4 || x > W + 4) continue;
          const s = thin ? 1.1 + z * 1.6 : 1 + z * 2;
          ctx.globalAlpha = clamp01(z * 2.6) * (pass ? 1 : 0.85);
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;

      // 두 핀을 잇는 초록 호 — 두 땅 점 사이를 화면 위쪽으로 솟았다 내려오는 곡선, 그어지는 정도 = 시간
      const [A, B] = PINS;
      const [ax, ay] = P(A.lat, A.lon);
      const [bx, by] = P(B.lat, B.lon);
      const qx = (ax + bx) / 2;
      const qy = Math.min(ay, by) - Math.abs(bx - ax) * 0.16;
      const draw = clamp01((t - 0.4) / 1.6);
      ctx.strokeStyle = "#6cbd45";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      const N = 80;
      for (let k = 0; k <= N * draw; k++) {
        const u = k / N;
        const x = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * qx + u * u * bx;
        const y = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * qy + u * u * by;
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 핀 — 땅에서 위로 선, 끝에 초록 점. 글자는 HTML
      PINS.forEach((p, i) => {
        const [x, y, z] = P(p.lat, p.lon);
        const up = clamp01((t - 0.2 - i * 0.3) / 0.8);
        const top = y - 70 * up;
        ctx.strokeStyle = dark ? "rgba(255,255,255,.7)" : grey ? "#a3a8ae" : "#3c4046";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, top);
        ctx.stroke();
        ctx.fillStyle = "#6cbd45";
        ctx.beginPath();
        ctx.arc(x, top, 3.6, 0, Math.PI * 2);
        ctx.fill();
        const lab = labs.current[i];
        if (lab) {
          lab.style.transform = `translate3d(${x.toFixed(1)}px, ${(top - 12).toFixed(1)}px, 0) translate(-50%, -100%)`;
          lab.style.opacity = String(up * clamp01(z * 3));
        }
      });
    };
    const stop = loopWhenVisible(el, frame);
    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [dark, grey]);

  return (
    <div ref={box} className={`lglobe${dark ? " dark" : ""} ${className}`} role="img" aria-label="독일 OPK Europe와 파주 OPK 코리아를 잇는 점 세계지도">
      <canvas ref={cv} />
      {PINS.map((p, i) => (
        <div key={p.t} ref={(e) => void (labs.current[i] = e)} className="lglobe-lab">
          <b>{p.t}</b>
          <span>{p.s}</span>
        </div>
      ))}
    </div>
  );
}
