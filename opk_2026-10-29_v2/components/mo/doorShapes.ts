/**
 * 방식별 문 도면 (세미 3D) — 닫힌 모습을 3D 선(x 0 ~ 1 오른쪽, y 0 ~ 1 아래, z 깊이: + = 안쪽, 폭 기준)으로 그리고,
 * 고리 간격(sp px)마다 점으로 찍어 고리들이 앉을 자리를 만든다. 비스듬한 카메라로 투영해 화면에 놓는 건 project().
 * 바닥 · 천장은 깊이가 보이는 판(가는 점선), 문짝은 레일(깊이)마다 다른 z. 10-29 PM: 01 · 02 도 세미 3D(예전 평면 flatRoom 은 안 씀).
 * 움직이는 부분(문짝)은 move 로 「열린 정도 o(0 ~ 1)」에 따라 옮긴다:
 *   dx = 옆으로 밀림 · rot = 세로축(ax)으로 실제 회전(앞쪽으로 열림) · fold = 짝마다 앞뒤로 접히며 왼쪽으로 모임 · clip = 이 x 보다 왼쪽(벽 속)은 숨김
 */
export type P3 = [number, number, number];
type Move = { dx?: number; rot?: number; fold?: { x0: number; w: number }; clip?: number };
// accent = 이 방식의 핵심 부품 — 앉는 고리가 초록 (10-29 PM, 번호마다 레일 · 손잡이 · 축 …)
type Part = { lines: P3[][]; move?: Move; fill?: { x0: number; x1: number; y0: number; y1: number; z: number }; light?: boolean; accent?: boolean };
type Area = { x: number; y: number; w: number; h: number };

const rect = (x0: number, x1: number, z = 0, y0 = 0.05, y1 = 0.97): P3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]];
const plate = (y: number, z0 = -0.12, z1 = 0.2): P3[] => [[0, y, z0], [1, y, z0], [1, y, z1], [0, y, z1], [0, y, z0]];
// 바닥 · 천장 판 (가는 점선)
const room: Part = { lines: [plate(0), plate(1)], light: true };
const floorOnly: Part = { lines: [plate(1)], light: true };
// 바닥 위 호 (문 끝이 지나가는 길)
const floorArc = (ax: number, rr: number, a0: number, a1: number, n = 18): P3[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [ax + rr * Math.cos(a), 1, -rr * Math.sin(a)];
  });
const FOLD = { x0: 0.03, w: 0.94 / 5 };
const handle = (x: number, z = 0): P3[] => [[x, 0.42, z], [x, 0.6, z]];

export const SHAPES: Record<string, Part[]> = {
  // 세 짝(레일 셋 · 깊이 셋) — 열면 왼쪽으로 겹쳐 모임 · 초록 = 천장 레일(천장 판)
  "perfect-sliding": [
    { lines: [plate(1)], light: true },
    { lines: [plate(0)], accent: true },
    { lines: [rect(0.04, 0.36, 0.1)] },
    { lines: [rect(0.34, 0.66, 0.03)], move: { dx: -0.22 } },
    { lines: [rect(0.64, 0.96, -0.04)], move: { dx: -0.44 } },
  ],
  // 두 짝 — 앞 짝(앞 레일)이 뒤 짝 앞으로 지나감 · 초록 = 앞 짝 손잡이
  "two-panel-sliding": [
    room,
    { lines: [rect(0.06, 0.52, 0.08)] },
    { lines: [rect(0.48, 0.94, -0.02, 0.08, 0.97)], move: { dx: -0.36 } },
    { lines: [handle(0.54, -0.02)], move: { dx: -0.36 }, accent: true },
  ],
  // 가운데에서 양쪽으로 · 초록 = 가운데 두 손잡이
  "bi-parting-sliding": [
    room,
    { lines: [rect(0.02, 0.5, 0)], move: { dx: -0.3 } },
    { lines: [rect(0.5, 0.98, 0)], move: { dx: 0.3 } },
    { lines: [handle(0.46)], move: { dx: -0.3 }, accent: true },
    { lines: [handle(0.54)], move: { dx: 0.3 }, accent: true },
  ],
  // 두께 있는 벽(앞면 빗금) 속으로 들어감 · 초록 = 문이 들어가는 벽 속 자리
  pocket: [
    room,
    { lines: [], fill: { x0: 0, x1: 0.4, y0: 0.03, y1: 0.97, z: -0.05 } },
    {
      lines: [
        [[0.42, 0, -0.05], [0.42, 1, -0.05]],
        [[0.42, 0, 0.05], [0.42, 1, 0.05]],
        [[0.42, 0, -0.05], [0.42, 0, 0.05]],
      ],
      accent: true,
    },
    { lines: [rect(0.42, 0.96, 0)], move: { dx: -0.46, clip: 0.43 } },
  ],
  // 천장에 매달림 (걸이까지 같이 밀림), 바닥 레일 없음 · 초록 = 천장 걸이
  "hidden-hanger": [
    room,
    { lines: [[[0, 0.035, 0], [1, 0.035, 0]]] },
    { lines: [rect(0.06, 0.48, 0, 0.09, 0.92)], move: { dx: 0.44 } },
    { lines: [[[0.12, 0.035, 0], [0.12, 0.09, 0]], [[0.42, 0.035, 0], [0.42, 0.09, 0]]], move: { dx: 0.44 }, accent: true },
  ],
  // 다섯 짝 — 앞뒤로 접히며 왼쪽으로 · 초록 = 접히는 경첩 선
  folding: [
    room,
    {
      lines: [[[0.03, 0.05, 0], [0.97, 0.05, 0]], [[0.03, 0.97, 0], [0.97, 0.97, 0]], ...[0, 2, 4, 5].map((i): P3[] => [[0.03 + FOLD.w * i, 0.05, 0], [0.03 + FOLD.w * i, 0.97, 0]])],
      move: { fold: FOLD },
    },
    { lines: [1, 3].map((i): P3[] => [[0.03 + FOLD.w * i, 0.05, 0], [0.03 + FOLD.w * i, 0.97, 0]]), move: { fold: FOLD }, accent: true },
  ],
  // 문 가운데 축으로 돎 (바닥에 도는 길) · 초록 = 회전 축
  pivot: [
    floorOnly,
    { lines: [rect(0.14, 0.86, 0, 0, 1)] },
    { lines: [floorArc(0.38, 0.46, 0, 1.2), floorArc(0.38, 0.22, Math.PI, Math.PI + 1.2)], light: true },
    { lines: [rect(0.16, 0.84, 0, 0.03, 0.97)], move: { rot: 0.38 } },
    { lines: [[[0.38, -0.08, 0], [0.38, 1, 0]]], accent: true },
  ],
  // 경첩(왼쪽)으로 열림, 바닥에 닫히는 길 · 초록 = 경첩 쪽 세로선
  swing: [
    floorOnly,
    { lines: [rect(0.14, 0.86, 0, 0, 1)] },
    { lines: [floorArc(0.15, 0.69, 0, 1.2)], light: true },
    { lines: [[[0.16, 0.03, 0], [0.84, 0.03, 0], [0.84, 0.97, 0], [0.16, 0.97, 0]]], move: { rot: 0.15 } },
    { lines: [[[0.16, 0.03, 0], [0.16, 0.97, 0]]], move: { rot: 0.15 }, accent: true },
  ],
};

/** 초록 부분 이름 (왼쪽 글에 「초록 = …」) */
export const ACCENT_LABEL: Record<string, string> = {
  "perfect-sliding": "문이 달리는 길",
  "two-panel-sliding": "앞 짝 손잡이",
  "bi-parting-sliding": "가운데 두 손잡이",
  pocket: "문이 들어가는 벽 속 자리",
  "hidden-hanger": "문을 매단 자리",
  folding: "문이 접히는 마디",
  pivot: "문이 도는 중심",
  swing: "문이 열리는 쪽",
};


/** 방식마다 보는 각도 (도) — yaw: 좌우로 돌려 봄, pitch: 위에서 내려다봄.
 *  10-29 PM: 처음엔 01 · 02 정면 평면이었다가 다시 세미 3D 로(PM: 쓰는 게 더 예쁨) */
export type Cam = { yaw: number; pitch: number };
export const CAMERA: Record<string, Cam> = {
  "perfect-sliding": { yaw: 24, pitch: 12 },
  "two-panel-sliding": { yaw: -24, pitch: 14 },
  pocket: { yaw: 30, pitch: 14 },
  pivot: { yaw: -30, pitch: 18 },
  swing: { yaw: -30, pitch: 18 },
  folding: { yaw: -26, pitch: 14 },
};
const CAM0: Cam = { yaw: -20, pitch: 12 };
export const camOf = (slug: string): Cam => CAMERA[slug] ?? CAM0;

/** 열린 정도 o 에 따라 점 하나를 옮김 — 숨겨야 하면 null */
export function movePt(m: Move | undefined, x: number, y: number, z: number, o: number): P3 | null {
  if (!m || o <= 0) return [x, y, z];
  let nx = x;
  let nz = z;
  if (m.dx) nx = x + m.dx * o;
  if (m.rot !== undefined) {
    const th = o * 1.2; // 최대 약 69°, 앞쪽(-z)으로 열림
    const d = x - m.rot;
    nx = m.rot + d * Math.cos(th);
    nz = z - d * Math.sin(th);
  }
  if (m.fold) {
    // 짝 번호 · 짝 안 위치 → 꼭짓점마다 접힌 자리(앞뒤 지그재그)
    const t = Math.max(0, Math.min(5, (x - m.fold.x0) / m.fold.w));
    const i = Math.min(4, Math.floor(t));
    const fr = t - i;
    const phi = o * 1.15;
    const vx = (k: number) => m.fold!.x0 + k * m.fold!.w * Math.cos(phi);
    const vz = (k: number) => (k % 2 ? -m.fold!.w * Math.sin(phi) : 0);
    nx = vx(i) + (vx(i + 1) - vx(i)) * fr;
    nz = z + vz(i) + (vz(i + 1) - vz(i)) * fr;
  }
  if (m.clip !== undefined && nx < m.clip) return null;
  return [nx, y, nz];
}

/** 3D → 화면 px (cam = 지금 카메라 각도, 바뀔 때 부드럽게 도는 건 MoDoorRings). 반환 [x, y, 원근 배율] */
export function project(cam: Cam, p: P3, a: Area): [number, number, number] {
  const asp = a.w / a.h;
  const X = (p[0] - 0.5) * asp;
  const Y = p[1] - 0.5;
  const Z = (p[2] - 0.04) * asp;
  const ya = (cam.yaw * Math.PI) / 180;
  const pa = (cam.pitch * Math.PI) / 180;
  const x1 = X * Math.cos(ya) + Z * Math.sin(ya);
  const z1 = -X * Math.sin(ya) + Z * Math.cos(ya);
  const y2 = Y * Math.cos(pa) - z1 * Math.sin(pa);
  const z2 = Y * Math.sin(pa) + z1 * Math.cos(pa);
  const s = 3.4 / (3.4 + z2);
  const k = a.h * 0.9;
  return [a.x + a.w / 2 + x1 * s * k, a.y + a.h / 2 + y2 * s * k, s];
}

export type DoorPt = { nx: number; ny: number; nz: number; part: number; acc?: boolean };

/** 한 방식의 고리 자리들 (닫힌 모습 3D 좌표 + 부품 번호) — sp = 고리 사이 간격(px) */
export function doorPoints(slug: string, a: Area, sp: number): DoorPt[] {
  const parts = SHAPES[slug] ?? [];
  const out: DoorPt[] = [];
  parts.forEach((p, pi) => {
    const s = p.light ? sp * 1.9 : sp;
    p.lines.forEach((l) => {
      for (let i = 0; i < l.length - 1; i++) {
        const [x0, y0, z0] = l[i];
        const [x1, y1, z1] = l[i + 1];
        const n = Math.max(1, Math.round(Math.hypot((x1 - x0) * a.w, (y1 - y0) * a.h, (z1 - z0) * a.w) / s));
        for (let k = i === 0 ? 0 : 1; k <= n; k++) out.push({ nx: x0 + ((x1 - x0) * k) / n, ny: y0 + ((y1 - y0) * k) / n, nz: z0 + ((z1 - z0) * k) / n, part: pi, acc: p.accent });
      }
    });
    if (p.fill) {
      const { x0, x1, y0, y1, z } = p.fill;
      const g = sp * 2.1;
      for (let y = y0 * a.h; y <= y1 * a.h; y += g)
        for (let x = x0 * a.w + ((Math.round(y / g) % 2) * g) / 2; x <= x1 * a.w; x += g) out.push({ nx: x / a.w, ny: y / a.h, nz: z, part: pi });
    }
  });
  return out;
}

/** 부품의 움직임 */
export const partMove = (slug: string, part: number) => SHAPES[slug]?.[part]?.move;
