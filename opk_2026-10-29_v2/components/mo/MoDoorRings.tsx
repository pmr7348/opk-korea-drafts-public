"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RING_D, RINGS, RINGS_VB } from "./rings";
import { ACCENT_LABEL, camOf, doorPoints, movePt, partMove, project } from "./doorShapes";
import { Hi } from "./Paren";

/**
 * 고리 → 문 (10-29 PM, 고리 구간 + 색 카드 구간을 합침) — 230svh 구간, 화면은 고정:
 *  처음: PM 이 준 고리 패턴(373개)을 양쪽 끝에(오른쪽은 좌우 뒤집음), 가운데 = 구간 제목. 화면 절반 넘게 들어오면 틈을 아래로 맞춘 채 바깥부터 커지고 → 제자리 각도로 풀림
 *    (처음 한 번은 구간이 화면에 붙으면 고리가 다 나타날 때까지(1.1초) 스크롤을 잡아 둠)
 *  → 스크롤을 조금 내리면(구간 30%) 01 로 모이고(올리면 다시 패턴), 방식끼리는 큰 화살표(· ←→ 키)로만 한 장씩 (08 다음은 01). 나머지 스크롤은 그대로 머물다 지나감.
 *  초록 고리: 처음 패턴은 가운데 쪽 8개(여덟 가지 방식), 방식마다는 핵심 부품(doorShapes accent — 레일 · 손잡이 · 축 …)에 앉는 고리만, 왼쪽 글에 「초록 = …」.
 *  방식마다: 고리 746개가 용수철로 촤라락 돌며 날아가 오른쪽에 그 방식의 문 도면(doorShapes.ts — 모두 세미 3D, 방식마다 카메라가 돌고 살짝 흔들림)을 그리고,
 *    다 모이면 그 방식대로 문이 열렸다 끝에서 천천히 닫힘(반복). 남는 고리는 작아져 사라짐.
 *    왼쪽(화면 안쪽 · 바 사이 세로 가운데) = 번호 · 괄호 말 · 이름 · 한 줄 · 작은 사진 · 자세히 보기. 「문 방식 전체」는 10-29 PM 뺌.
 *  (스크롤로 넘기던 풀페이지 · 자동 넘김은 10-29 PM 요청으로 뺌 — 다다다 스크롤이 계속 어색해서)
 * 고리는 모두 같은 모양(rings.ts RING_D)을 <use> 로 찍고 transform 만 바꾼다. 구간이 보이는 동안만 매 프레임.
 */
type Door = { slug: string; name: string; lead: string; kw: string; photos: string[] };
// 처음 패턴: x y = 화면 px, a = 각도 · 방식: x y z = 도면 3D 좌표(닫힌 모습), p = 부품 번호(-1 = 남는 고리)
type St = { x: Float32Array; y: Float32Array; z: Float32Array; r: Float32Array; a: Float32Array; p: Int16Array; g: Uint8Array };

const N0 = RINGS.length;
const P = N0 * 2; // 왼쪽 패턴 + 뒤집은 오른쪽 패턴
const hash = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const DELAY = Array.from({ length: P }, (_, j) => hash(j, 1));
const SWIRL = Array.from({ length: P }, (_, j) => (hash(j, 2) - 0.5) * 2);
const SPIN = Array.from({ length: P }, (_, j) => (hash(j, 3) < 0.5 ? -1 : 1));
// 고리 → 도면 점 짝짓기를 섞음 (양쪽 패턴에서 고루 날아오게)
const PERM = (() => {
  const a = Array.from({ length: P }, (_, j) => j);
  for (let j = P - 1; j > 0; j--) {
    const k = Math.floor(hash(j, 4) * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
})();
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const backOut = (t: number) => (t <= 0 ? 0 : 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2));
const clamp = (v: number) => Math.min(1, Math.max(0, v));

const mk = (): St => ({ x: new Float32Array(P), y: new Float32Array(P), z: new Float32Array(P), r: new Float32Array(P), a: new Float32Array(P), p: new Int16Array(P), g: new Uint8Array(P) });
// 처음 패턴에서 초록인 고리 8개 (= 여덟 가지 방식) — 가운데 쪽 흩어진 고리에서 왼쪽 4 · 오른쪽 4
const GREEN0 = (() => {
  const inner = RINGS.map((rg, j) => [j, rg[0] / RINGS_VB.w] as const).filter(([, xr]) => xr > 0.5 && xr < 0.88);
  const pick = (k: number) => inner.map(([j]) => j).sort((a, b) => hash(a, 6 + k) - hash(b, 6 + k)).slice(0, 4);
  return new Set([...pick(0), ...pick(1).map((j) => j + N0)]);
})();

export default function MoDoorRings({ doors }: { doors: Door[] }) {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(-1);
  const [lit, setLit] = useState(false); // 레터박스 — 패턴 → 방식으로 고리가 출발하는 그 순간 켬 (글보다 먼저)
  const go = useRef<(d: number) => void>(() => {});
  const jump = useRef<(k: number) => void>(() => {});
  const N = doors.length;

  useEffect(() => {
    const el = root.current!;
    const uses = Array.from(el.querySelectorAll<SVGUseElement>(".mdr-svg use"));
    const svg = el.querySelector<SVGSVGElement>(".mdr-svg")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0;
    let base = mk(); // 처음 패턴 (각도 = 원래 틈 방향)
    let states: St[] = [];
    let area = { x: 0, y: 0, w: 1, h: 1 };
    let t0 = still ? -1e9 : 0;
    let loop = 0;
    let cur = -2;
    let holdK = -1; // 여닫기 중인 방식 번호
    let tHold = 0; // 다 모인 시각
    let step = -1; // 지금 장 (-1 = 처음 패턴, 0 ~ N-1 = 방식)
    let chosen = 0; // 화살표로 고른 방식 (패턴에서 스크롤로 내려오면 이 방식으로 모임)
    // 처음 한 번: 위에서 내려와 구간이 화면에 붙으면, 고리 등장(커짐 → 풀림)이 다 나올 때까지 스크롤을 잡아 둠
    const ENTER = 1.1; // 고리가 다 나타나 모이는 시간(초) — 각도가 풀리는 건 잡지 않음 (10-29 PM: 너무 오래 잡지 말 것)
    let lock = false;
    let lockDone = false;
    let lockY = 0;

    const layout = () => {
      W = el.clientWidth;
      H = window.innerHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const mob = W <= 900;
      base = mk();
      // 10-29 PM: PC 는 위아래 꽉(위 둥근 모서리에 살짝 잘려도 됨) · 예전(0.9H)보다 크게 · 안쪽 끝이 예전보다 폭 3% 바깥에 오도록 좌우로 밀어냄(바깥 빽빽한 쪽은 조금 잘림)
      const f = mob ? (W * 0.74) / RINGS_VB.w : (H * 1.06) / RINGS_VB.h;
      const top0 = mob ? 70 : -H * 0.03;
      const top1 = mob ? H - RINGS_VB.h * f - 12 : top0;
      // 10-29 PM 2차: 좌우로 더 밀고(폭 3% → 7%) 가운데는 폭 20% 이상 비움, 고리 자체는 조금 작게(ringK) — 자리(위아래 꽉)는 그대로
      const push = mob ? 0 : Math.max(RINGS_VB.w * (f - (H * 0.9) / RINGS_VB.h) + W * 0.07, RINGS_VB.w * f - W * 0.4);
      const ringK = mob ? 1 : 0.82;
      for (let j = 0; j < P; j++) {
        const [cx, cy, rr, g] = RINGS[j % N0];
        const m = j >= N0;
        base.x[j] = m ? W - cx * f + push : cx * f - push;
        base.y[j] = (m ? top1 : top0) + cy * f;
        base.r[j] = rr * f * ringK;
        base.a[j] = (m ? 180 - g : g) - 90; // 틈이 아래(90°)인 기본 고리를 원래 방향으로
      }
      // 방식마다 도면 자리 — 닫힌 모습 기준, 칸 안 0 ~ 1 좌표 + 부품 번호
      area = mob ? { x: 48, y: 110, w: W - 96, h: H * 0.26 } : { x: W * 0.52, y: H * 0.29, w: W * 0.34, h: H * 0.42 }; // 10-29 PM: 두 번 줄임
      const sp = Math.min(16, Math.max(mob ? 7 : 9, area.w / 58));
      states = doors.map((d, k) => {
        const s = mk();
        let pts = doorPoints(d.slug, area, sp);
        if (pts.length > P) pts = Array.from({ length: P }, (_, i) => pts[Math.floor((i * pts.length) / P)]);
        for (let j = 0; j < P; j++) {
          const t = PERM[j];
          if (t < pts.length) {
            s.x[j] = pts[t].nx;
            s.y[j] = pts[t].ny;
            s.z[j] = pts[t].nz;
            s.p[j] = pts[t].part;
            s.g[j] = pts[t].acc ? 1 : 0;
            s.r[j] = sp * 0.42;
          } else {
            // 남는 고리는 도면 둘레 아무 데로 가며 작아져 사라짐
            s.x[j] = hash(j, 5 + k);
            s.y[j] = hash(j, 9 + k);
            s.p[j] = -1;
            s.r[j] = 0;
          }
        }
        return s;
      });
    };

    // 다 모인 뒤 열림 정도: .4초 쉬고 → 1.4초 열림 → .8초 멈춤 → 1.6초 천천히 닫힘(끝에서 느려짐 = 댐퍼)
    const OPEN_CYCLE = 4.6;
    const openAt = (s: number) => {
      const c = s % (OPEN_CYCLE + 0.8);
      if (c < 0.4) return 0;
      if (c < 1.8) return easeIO((c - 0.4) / 1.4);
      if (c < 2.6) return 1;
      if (c < 4.2) return Math.pow(1 - (c - 2.6) / 1.6, 3);
      return 0;
    };
    // 방식 k 의 j 번째 고리 → 화면 자리 (열림 o 반영). 벽 속으로 들어가 숨으면 null
    // 반환 [x, y, 원근 배율] — 가까운 고리는 조금 크게
    // 카메라: 방식마다 목표 각도(camOf)로 부드럽게 돈다 — 방식이 바뀔 때 도면 전체가 돌아감
    const cam = { yaw: 0, pitch: 0 };
    const view = { yaw: 0, pitch: 0 };
    const at = (k: number, j: number, o: number): [number, number, number] | null => {
      const s = states[k];
      if (s.p[j] < 0) return [area.x + s.x[j] * area.w, area.y + s.y[j] * area.h, 1];
      const m = movePt(partMove(doors[k].slug, s.p[j]), s.x[j], s.y[j], s.z[j], o);
      return m ? project(view, m, area) : null;
    };

    // 고리 움직임 = 용수철: 고리는 매 프레임 지금 장(step)의 자리 쪽으로 끌려간다. 연달아 눌러도 멈칫 없이 가장 최근 목표로.
    // 고리마다 세기가 달라 차례로 따라붙음(촤라락).
    let tgt = -1; // 지금 보여 줄 것 (-1 = 처음 패턴)
    let tTr = -1e9; // 목표가 바뀐 시각
    let last = 0;
    let first = true;
    const isG: boolean[] = new Array(P).fill(false);
    const curX = new Float32Array(P), curY = new Float32Array(P), curR = new Float32Array(P), curA = new Float32Array(P);
    const velX = new Float32Array(P), velY = new Float32Array(P), spinAcc = new Float32Array(P);
    const K = DELAY.map((d) => 90 + (1 - d) * 110); // 용수철 세기 (ω ≈ 9.5 ~ 14) — 10-29 PM: 반 박자 늦다 → 더 세게

    const draw = (now: number) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > H) {
        last = 0;
        return false;
      }
      if (!t0 && r.top < H * 0.5) t0 = now; // 구간이 화면 절반 넘게 들어오면 등장 시작
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const t = t0 ? (now - t0) / 1000 : -1;
      if (!lockDone && !still) {
        if (lock) {
          // 잡혀 있는 동안은 들어오던 스크롤이 지나쳐도 구간 맨 위로 되돌림 — 등장이 끝나면 풂
          if (t >= ENTER) {
            lock = false;
            lockDone = true;
            window.__lenis?.start();
          } else if (Math.abs(window.scrollY - lockY) > 1) window.scrollTo(0, lockY);
        } else if (r.top <= 0 && r.top > -H * 0.25 && step < 0) {
          lock = true; // 위에서 내려와 막 붙은 순간
          lockY = window.scrollY + r.top;
          // Lenis 가 있으면 관성을 끊고 멈춤(안 그러면 Lenis 가 계속 끌고 감)
          const ln = window.__lenis;
          if (ln) {
            ln.scrollTo(lockY, { immediate: true, force: true });
            ln.stop();
          } else window.scrollTo(0, lockY);
        } else if (r.top < -H * 0.25) lockDone = true; // 아래에서 올라왔거나 이미 지나 있음 → 잡지 않음
      }
      // 패턴 ↔ 방식은 스크롤로: 화면에 고정된 채 조금 내리면 고른 방식(처음엔 01)으로 모이고, 올리면 패턴으로. 방식끼리는 화살표로만
      // 패턴 → 방식: 화면에 붙은 뒤 화면 높이 .39 만큼 내리면 (구간 끝 한 화면은 노티스가 덮는 몫)
      step = -r.top < H * 0.39 ? -1 : chosen;
      // 노티스가 덮는 동안(마지막 한 화면) 문 화면은 살짝 작아지고 어두워짐
      el.style.setProperty("--cv", clamp((-r.top - (r.height - 2 * H)) / H).toFixed(3));
      const target = step;
      const changed = target !== tgt;
      if (changed) {
        // 방식이 바뀌는 순간 여닫기도 바로 시작 — 고리가 모이는 동안 문도 움직임 (10-29 PM)
        if (target >= 0) {
          holdK = target;
          tHold = now - 400; // openAt 첫 .4초 쉬는 구간 건너뜀
        }
        if ((target >= 0) !== (tgt >= 0)) setLit(target >= 0);
        tgt = target;
        tTr = now;
        if (target < 0) holdK = -1;
      }
      const since = (now - tTr) / 1000;
      const show = since < 0.2 ? cur : tgt; // 글은 고리가 조금 모인 뒤에 바뀜
      if (show !== cur) {
        cur = show;
        setIdx(show);
      }
      const o = holdK >= 0 && !still ? openAt((now - tHold) / 1000) : 0;

      const want = tgt >= 0 ? camOf(doors[tgt].slug) : cam;
      const cg = still ? 1 : 1 - Math.exp(-dt * 2.6);
      cam.yaw += (want.yaw - cam.yaw) * cg;
      cam.pitch += (want.pitch - cam.pitch) * cg;
      // 세미 3D 일 때만 보는 각도가 아주 천천히 ±4° (평면에선 안 흔들림)
      const swing = still ? 0 : 4 * Math.min(1, Math.abs(cam.pitch) / 10) * Math.sin((now / 1000) * 0.55);
      view.yaw = cam.yaw + swing;
      view.pitch = cam.pitch;
      const kick = Math.min(W, H) * 1.6; // 목표가 바뀔 때 옆으로 튕기는 세기(px/s) — 휘어서 날아가게
      for (let j = 0; j < P; j++) {
        // 목표 자리
        let bx: number, by: number, br: number, ba: number;
        if (tgt < 0) {
          // 처음 패턴 (등장: 틈 아래로 맞춘 채 커짐 → 풀림)
          const xr = RINGS[j % N0][0] / RINGS_VB.w;
          const pa = t < 0 ? 0 : clamp((t - xr * 0.62 - DELAY[j] * 0.1) / 0.38); // 10-29 PM: 더 빨리 (약 1.1초)
          const pu = t < 0 ? 0 : clamp((t - 1.0 - xr * 0.35 - DELAY[j] * 0.3) / 0.9);
          bx = base.x[j];
          by = base.y[j];
          br = base.r[j] * backOut(pa);
          ba = base.a[j] * easeIO(pu);
        } else {
          const q = at(tgt, j, o);
          bx = q ? q[0] : curX[j];
          by = q ? q[1] : curY[j];
          br = q ? states[tgt].r[j] * q[2] : 0; // 벽 속으로 들어간 고리 · 남는 고리는 숨김
          ba = 0;
        }
        if (first || still) {
          curX[j] = bx;
          curY[j] = by;
          curR[j] = br;
          curA[j] = ba;
        } else {
          if (changed) {
            // 옆으로 튕김 + 한 바퀴 더 돌 몫
            const dx = bx - curX[j], dy = by - curY[j];
            const len = Math.hypot(dx, dy) || 1;
            velX[j] += (-dy / len) * SWIRL[j] * kick;
            velY[j] += (dx / len) * SWIRL[j] * kick;
            spinAcc[j] += SPIN[j] * 360;
          }
          const k = K[j];
          const c = 2 * Math.sqrt(k) * 0.92; // 거의 임계 감쇠 (살짝 넘쳤다 자리 잡음)
          velX[j] += ((bx - curX[j]) * k - velX[j] * c) * dt;
          velY[j] += ((by - curY[j]) * k - velY[j] * c) * dt;
          curX[j] += velX[j] * dt;
          curY[j] += velY[j] * dt;
          const g = 1 - Math.exp(-dt * Math.sqrt(k) * 0.9);
          curR[j] += (br - curR[j]) * g;
          curA[j] += (ba + spinAcc[j] - curA[j]) * g;
          // 다 돌았으면 쌓인 바퀴 수 정리
          if (Math.abs(ba + spinAcc[j] - curA[j]) < 0.5) {
            curA[j] = ba;
            spinAcc[j] = 0;
          }
        }
        const x = curX[j], y = curY[j], rad = curR[j];
        const green = tgt < 0 ? GREEN0.has(j) : states[tgt].g[j] === 1 && since > 0.15;
        if (green !== isG[j]) {
          isG[j] = green;
          uses[j].classList.toggle("g", green);
        }
        uses[j].setAttribute("transform", rad < 0.05 ? "scale(0)" : `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${curA[j].toFixed(1)}) scale(${rad.toFixed(2)})`);
      }
      first = false;
      return true;
    };

    // 구간이 화면에 보이는 동안만 매 프레임 (등장 · 열림 모션 · 자동 넘김이 시간으로 움직이므로)
    const tick = (now: number) => {
      loop = draw(now) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!loop) loop = requestAnimationFrame(tick);
    };
    // 화살표 · ←→ 키로 한 장씩 (끝에서 처음으로 돎)
    // 위 서브 메뉴에서 바로 그 방식으로
    jump.current = (k: number) => {
      if (step < 0) return;
      chosen = Math.max(0, Math.min(N - 1, k));
      wake();
    };
    go.current = (d: number) => {
      if (step < 0) return;
      chosen = (chosen + d + N) % N;
      wake();
    };
    // 잡혀 있는 동안 휠 · 터치 · 스크롤 키는 막음
    const hold = (e: Event) => {
      if (lock) e.preventDefault();
    };
    const holdKey = (e: KeyboardEvent) => {
      if (lock && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(e.key)) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement | null;
      if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const r = el.getBoundingClientRect();
      if (r.top > H * 0.4 || r.bottom < H * 0.6) return; // 구간이 화면에 거의 다 있을 때만
      go.current(e.key === "ArrowRight" ? 1 : -1);
    };
    const onResize = () => {
      layout();
      wake();
    };
    layout();
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keydown", holdKey);
    window.addEventListener("wheel", hold, { passive: false });
    window.addEventListener("touchmove", hold, { passive: false });
    return () => {
      if (lock) window.__lenis?.start();
      cancelAnimationFrame(loop);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keydown", holdKey);
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
    };
  }, [doors, N]);

  const d = idx >= 0 ? doors[idx] : null;
  return (
    <section ref={root} className="mdr" id="doors" style={{ height: "330svh" }}>
      <div className="mdr-stage">
        <svg className={`mdr-svg${lit ? " lit" : ""}`} aria-hidden="true">
          <defs>
            <path id="mo-ring" d={RING_D} />
          </defs>
          {Array.from({ length: P }, (_, j) => (
            <use key={j} href="#mo-ring" transform="scale(0)" />
          ))}
        </svg>

        {/* 01 로 넘어가면 영화처럼 위아래 검은 바가 들어옴(새 국면). 아래 바 = 좌우 반씩 이전 · 다음 */}
        <div className={`mdr-bar top${lit ? " on" : ""}`} data-tone="dark" aria-hidden="true" />
        {/* 서브 메뉴 — 위 바 바로 아래, 방식 8개. 지금 방식 = 굵은 괄호 + 초록 번호, 앞의 작은 고리는 올리면 돎 */}
        <nav className={`mdr-sub${lit ? " on" : ""}`} aria-label="문 방식">
          {doors.map((m, i) => (
            <button key={m.slug} type="button" className={i === idx ? "on" : ""} aria-current={i === idx ? "true" : undefined} onClick={() => jump.current(i)}>
              <svg viewBox="-1.2 -1.2 2.4 2.4" aria-hidden="true">
                <path d={RING_D} />
              </svg>
              <b aria-hidden="true">(</b>
              <span>
                <em>{String(i + 1).padStart(2, "0")}</em> {m.name.replace(/\s*(도어|Door)$/, "")}
              </span>
              <b aria-hidden="true">)</b>
            </button>
          ))}
        </nav>
        <div className={`mdr-bar bot${lit ? " on" : ""}`} data-tone="dark">
          <button type="button" onClick={() => go.current(-1)} aria-label="이전 방식">
            <svg viewBox="0 0 120 40" aria-hidden="true">
              <path d="M110 20H12M30 4 12 20l18 16" />
            </svg>
          </button>
          <button type="button" onClick={() => go.current(1)} aria-label="다음 방식">
            <svg viewBox="0 0 120 40" aria-hidden="true">
              <path d="M10 20h98M90 4l18 16-18 16" />
            </svg>
          </button>
        </div>

        <div className={`mdr-title${idx < 0 ? " on" : ""}`}>
          <p className="mo-label">Doors</p>
          <h2 className="mo-h2">
            문이 열리는,
            <br />
            {N === 8 ? "여덟" : N} 가지 방식
          </h2>
        </div>

        <div className={`mdr-panel${d ? " on" : ""}`}>
          <p className="mdr-num">
            <span>{String(Math.max(0, idx) + 1).padStart(2, "0")}</span> / {String(N).padStart(2, "0")}
            <i style={{ ["--p" as string]: (Math.max(0, idx) + 1) / N }} />
          </p>
          {d && (
            <div key={d.slug} className="mdr-body">
              <h3>
                {/* 10-29 PM: 첫 줄 = 괄호 말만, 둘째 줄은 늘 같게 */}
                (<span className="mdr-kw"><Hi s={d.kw} /></span>)
                <br />
                문으로, 집이 달라집니다.
              </h3>
              <Link href={`/doors/${d.slug}`} className="mdr-name">
                {d.name}
              </Link>
              <p className="mdr-lead">{d.lead}</p>
              <p className="mdr-acc">
                <i aria-hidden="true" />
                초록 고리: {ACCENT_LABEL[d.slug]}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="mdr-ph" src={d.photos[0]} alt="" />
              <Link href={`/doors/${d.slug}`} className="mo-btn sm">
                <span className="mo-arrow" aria-hidden="true">
                  ›
                </span>
                이 방식 보기
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
