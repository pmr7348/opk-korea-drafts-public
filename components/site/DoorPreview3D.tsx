"use client";

import { useEffect, useRef, useState } from "react";
import { options } from "@/content/site";
import DoorPreview from "./DoorPreview";

/**
 * 맞춤 옵션 3D 미리보기 — 11-25 다시 만듦(사용자: 「퀄리티가 낮아 직관성이 떨어져」)
 * three 0.169(사이트 설치본, Calc3D 와 같음)를 쓸 때만 불러옴(import()).
 * - 공간: 벽 개구부 · 오크 마루 · 걸레받이 · 천장 레일, 문 그림자가 바닥에 짐
 * - 유리 너머에 거실 사진(/media/space/living.webp) — 유리마다 실제처럼 다르게 보임:
 *   투명 = 또렷이, 샤틴 = 흐릿하게(투과 + 거칠기), 브론즈 = 갈색으로 물듦(감쇠색), 플루트 = 세로 물결(노멀 맵), 아트글라스 = 무늬
 * - 프레임: 모서리 굴린 가는 알루미늄 단면, 금속 색(실버 · 차콜 · 블랙 · 브라운)은 금속감, 밝은 도장 색은 무광
 * - 손잡이: 일자 = 받침 있는 둥근 바(앞뒤), 매립 = 프레임 안 홈 / 간살: 유리 앞뒤
 * 끌어서 돌려 보기(±35°), 「열어 보기」로 앞 짝이 뒤 짝 쪽으로 밀림. 움직일 때만 그림(배터리).
 * WebGL 이 없거나 불러오지 못하면 원래 도식(DoorPreview).
 */
type Props = { frame: string; glass: string; handle: string; pattern: string; smart: string[] };
type T3 = typeof import("three");

const swatch = (name: string) => options[0].items.find((i) => i.name === name)?.swatch ?? "#1b1c1e";
const PAINT = new Set(["밀크 화이트", "아이보리", "라이트 그레이", "샌드 베이지"]);

// 치수(m): 개구부 폭 1.8 · 높이 2.3, 문짝 2장(겹침 4cm), 프로파일 보이는 폭 2.8cm · 깊이 3.5cm
const OW = 1.8, OH = 2.3, LW = 0.92, F = 0.028, D = 0.035, RAIL_B = 0.05, RAIL_T = 0.036, LANE = 0.05;

/** 세로 물결 노멀 맵(플루트 유리) — 결 하나 8px, 높이를 cos 로 */
function fluteNormal(THREE: T3) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 4;
  const g = c.getContext("2d")!;
  const img = g.createImageData(64, 4);
  for (let x = 0; x < 64; x++) {
    const s = Math.sin(((x % 16) / 16) * Math.PI * 2) * 0.9; // 기울기(결 하나 16px)
    const nx = s, nz = Math.sqrt(1 - nx * nx);
    for (let y = 0; y < 4; y++) {
      const i = (y * 64 + x) * 4;
      img.data[i] = (nx * 0.5 + 0.5) * 255;
      img.data[i + 1] = 128;
      img.data[i + 2] = (nz * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(11, 1); // 문짝 폭 약 0.86m 에 결 44개 ≈ 2cm 간격(눈에 보이는 굵기)
  return t;
}

/** 아트글라스 무늬(물결 선 + 은은한 색) */
function artMap(THREE: T3) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1024;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 512, 1024);
  grd.addColorStop(0, "#efe7da");
  grd.addColorStop(0.5, "#d9cbb3");
  grd.addColorStop(1, "#f3ede3");
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 1024);
  g.strokeStyle = "rgba(120, 98, 72, .45)";
  g.lineWidth = 3;
  for (let k = 0; k < 9; k++) {
    g.beginPath();
    g.moveTo(-20, 80 + k * 110);
    g.bezierCurveTo(160, 20 + k * 115, 330, 190 + k * 100, 540, 90 + k * 112);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** 오크 마루(널 폭 18cm, 결) */
function oakMap(THREE: T3) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext("2d")!;
  const W = 1024 / 6;
  for (let i = 0; i < 6; i++) {
    const tone = 184 + ((i * 37) % 17) - 8;
    g.fillStyle = `rgb(${tone}, ${tone - 26}, ${tone - 58})`;
    g.fillRect(i * W, 0, W, 1024);
    for (let k = 0; k < 40; k++) {
      g.strokeStyle = `rgba(110, 80, 50, ${0.04 + ((k * 7) % 5) * 0.012})`;
      g.lineWidth = 1 + (k % 3);
      const x = i * W + ((k * 53) % W);
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + 6, 300, x - 6, 700, x + 3, 1024);
      g.stroke();
    }
    g.fillStyle = "rgba(80, 60, 40, .25)";
    g.fillRect(i * W, 0, 2, 1024);
    const cut = ((i * 389) % 900) + 60;
    g.fillRect(i * W, cut, W, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function glassMaterial(THREE: T3, glass: string, maps: { flute: InstanceType<T3["Texture"]>; art: InstanceType<T3["Texture"]> }) {
  const base = { transmission: 1, thickness: 0.008, ior: 1.5, metalness: 0, roughness: 0.02, color: 0xffffff, specularIntensity: 1, envMapIntensity: 1 };
  switch (glass) {
    case "샤틴(불투명) 유리":
      return new THREE.MeshPhysicalMaterial({ ...base, transmission: 0.82, roughness: 0.75, thickness: 0.02, color: 0xffffff, sheen: 0.4, sheenColor: new THREE.Color(0xffffff), sheenRoughness: 0.8 });
    case "브론즈 유리":
      return new THREE.MeshPhysicalMaterial({ ...base, color: 0xd8c3a8, attenuationColor: new THREE.Color(0x7a5a3a), attenuationDistance: 0.012, roughness: 0.04 });
    case "플루트(물결) 유리":
      return new THREE.MeshPhysicalMaterial({ ...base, roughness: 0.08, thickness: 0.012, normalMap: maps.flute, normalScale: new THREE.Vector2(2.2, 2.2), color: 0xf7fbfb });
    case "8mm 아트글라스":
    case "아트글라스":
      return new THREE.MeshPhysicalMaterial({ ...base, transmission: 0.55, roughness: 0.35, map: maps.art });
    default:
      return new THREE.MeshPhysicalMaterial({ ...base, color: 0xf4fbfb });
  }
}

export default function DoorPreview3D(p: Props) {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<{ rebuild: (p: Props) => void; setOpen: (o: boolean) => void } | null>(null);
  const [state, setState] = useState<"load" | "ok" | "fail">("load");
  const [open, setOpen] = useState(false);
  const latest = useRef(p);
  latest.current = p;

  useEffect(() => {
    let alive = true;
    let raf = 0;
    let cleanup = () => {};
    (async () => {
      let THREE: T3, RoomEnvironment: any, RoundedBoxGeometry: any; // eslint-disable-line @typescript-eslint/no-explicit-any
      try {
        const test = document.createElement("canvas");
        if (!(test.getContext("webgl2") || test.getContext("webgl"))) throw new Error("webgl");
        THREE = await import("three");
        ({ RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js"));
        ({ RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js"));
      } catch {
        if (alive) setState("fail");
        return;
      }
      if (!alive || !box.current) return;
      const el = box.current;
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xe4dfd7);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.add(new THREE.HemisphereLight(0xffffff, 0xd9cdb8, 0.55));
      const sun = new THREE.DirectionalLight(0xfff4e6, 1.5);
      sun.position.set(-2.2, 4.2, 3.4);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.radius = 5;
      sun.shadow.bias = -0.0004;
      Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 3, bottom: -1, near: 0.5, far: 12 });
      scene.add(sun);

      let dirty = true;
      const req = () => (dirty = true);

      // ── 방: 벽(개구부) · 두께 · 걸레받이 · 바닥 · 천장 레일 ──
      const plaster = new THREE.MeshStandardMaterial({ color: 0xe4dfd6, roughness: 0.92 });
      const WT = 0.14, WH = 2.9;
      const wall = (w: number, h: number, x: number, y: number) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, WT), plaster);
        m.position.set(x, y, -WT / 2 - 0.06);
        m.receiveShadow = true;
        scene.add(m);
      };
      wall(1.6, WH, -OW / 2 - 0.8, WH / 2);
      wall(1.6, WH, OW / 2 + 0.8, WH / 2);
      wall(OW, WH - OH - 0.07, 0, OH + 0.07 + (WH - OH - 0.07) / 2);
      const skirtM = new THREE.MeshStandardMaterial({ color: 0xf4f1ec, roughness: 0.6 });
      [-1, 1].forEach((s) => {
        const sk = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.012), skirtM);
        sk.position.set(s * (OW / 2 + 0.8), 0.04, -0.054);
        scene.add(sk);
      });
      const oak = oakMap(THREE);
      oak.repeat.set(4, 4);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ map: oak, roughness: 0.55 }));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);
      // 유리 너머 거실 사진(빛을 받지 않는 판, 조금 어둡게)
      const tl = new THREE.TextureLoader();
      const behind = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.25), new THREE.MeshBasicMaterial({ color: 0xd8d4cc }));
      behind.position.set(0, 1.35, -2.4);
      scene.add(behind);
      tl.load("/media/space/living.webp", (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        (behind.material as InstanceType<T3["MeshBasicMaterial"]>).map = t;
        (behind.material as InstanceType<T3["MeshBasicMaterial"]>).color.set(0xcfcac2);
        (behind.material as InstanceType<T3["MeshBasicMaterial"]>).needsUpdate = true;
        req();
      });
      // 개구부 안쪽 바닥(사진 아래 틈 가림)
      const inFloor = new THREE.Mesh(new THREE.PlaneGeometry(OW + 0.4, 2.4), new THREE.MeshStandardMaterial({ map: oak, roughness: 0.55 }));
      inFloor.rotation.x = -Math.PI / 2;
      inFloor.position.set(0, 0.001, -1.25);
      scene.add(inFloor);

      const maps = { flute: fluteNormal(THREE), art: artMap(THREE) };
      const doors = new THREE.Group();
      scene.add(doors);
      const track = new THREE.Group();
      scene.add(track);
      let leafA: InstanceType<T3["Group"]> | null = null, leafB: InstanceType<T3["Group"]> | null = null;
      let openK = 0, openT = 0;

      const rbox = (w: number, h: number, d: number, m: InstanceType<T3["Material"]>, r = 0.003) => {
        const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        return mesh;
      };
      const frameMat = (q: Props) => {
        const paint = PAINT.has(q.frame);
        return new THREE.MeshPhysicalMaterial({ color: new THREE.Color(swatch(q.frame)), metalness: paint ? 0.05 : 0.75, roughness: paint ? 0.45 : 0.32, clearcoat: paint ? 0.25 : 0.1, clearcoatRoughness: 0.4 });
      };
      const buildLeaf = (q: Props, handleSide: number) => {
        const g = new THREE.Group();
        const fm = frameMat(q);
        const add = (m: InstanceType<T3["Mesh"]>, x: number, y: number, z = 0) => {
          m.position.set(x, y, z);
          g.add(m);
          return m;
        };
        // 프레임 — 세로 2 · 아래 · 위, 안쪽 유리 누름대(얇은 턱)
        add(rbox(F, OH - 0.02, D, fm), -LW / 2 + F / 2, OH / 2);
        add(rbox(F, OH - 0.02, D, fm), LW / 2 - F / 2, OH / 2);
        add(rbox(LW, RAIL_B, D, fm), 0, RAIL_B / 2 + 0.008);
        add(rbox(LW, RAIL_T, D, fm), 0, OH - RAIL_T / 2 - 0.01);
        const gw = LW - F * 2, gy0 = RAIL_B + 0.008, gh = OH - 0.01 - RAIL_T - gy0;
        [-1, 1].forEach((s) => {
          add(rbox(gw, 0.006, 0.006, fm, 0.002), 0, gy0 + 0.003, s * (D / 2 - 0.006));
          add(rbox(gw, 0.006, 0.006, fm, 0.002), 0, gy0 + gh - 0.003, s * (D / 2 - 0.006));
        });
        // 유리 8mm
        const glass = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.008), glassMaterial(THREE, q.glass, maps));
        glass.position.set(0, gy0 + gh / 2, 0);
        g.add(glass);
        // 간살 — 유리 앞뒤
        const bar = 0.016;
        const mull = (w: number, h: number, x: number, y: number) => [-1, 1].forEach((s) => add(rbox(w, h, 0.009, fm, 0.002), x, y, s * 0.0085));
        if (q.pattern === "가로 간살 2개" || q.pattern === "격자 간살") [1, 2].forEach((k) => mull(gw, bar, 0, gy0 + (gh * k) / 3));
        if (q.pattern === "세로 간살 3개") [1, 2, 3].forEach((k) => mull(bar, gh, -gw / 2 + (gw * k) / 4, gy0 + gh / 2));
        if (q.pattern === "격자 간살") mull(bar, gh, 0, gy0 + gh / 2);
        // 손잡이
        const hx = handleSide * (LW / 2 - F - 0.045);
        if (q.handle === "일자 손잡이") {
          const hm = new THREE.MeshStandardMaterial({ color: PAINT.has(q.frame) || q.frame === "실버" ? 0x2a2b2d : 0xa7abb0, metalness: 0.9, roughness: 0.22 });
          [-1, 1].forEach((s) => {
            const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.62, 24), hm);
            rod.castShadow = true;
            add(rod, hx, 1.05, s * (D / 2 + 0.045));
            [-0.26, 0.26].forEach((dy) => {
              const st = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.045, 16), hm);
              st.rotation.x = Math.PI / 2;
              add(st, hx, 1.05 + dy, s * (D / 2 + 0.0225));
            });
          });
        } else if (q.handle === "매립 손잡이") {
          const sx = handleSide * (LW / 2 - F / 2);
          const dark = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.7 });
          [-1, 1].forEach((s) => {
            add(rbox(0.016, 0.2, 0.004, dark, 0.0015), sx, 1.05, s * (D / 2 + 0.0005));
            add(rbox(0.02, 0.204, 0.002, new THREE.MeshStandardMaterial({ color: 0x9a9ea3, metalness: 0.9, roughness: 0.3 }), 0.001), sx, 1.05, s * (D / 2 + 0.0025)).scale.set(1, 1, 1);
          });
        }
        return g;
      };
      const disposeGroup = (grp: InstanceType<T3["Group"]>) =>
        grp.children.slice().forEach((c) => {
          grp.remove(c);
          c.traverse((o) => {
            const m = o as InstanceType<T3["Mesh"]>;
            m.geometry?.dispose?.();
            const mat = m.material as InstanceType<T3["Material"]> | undefined;
            mat?.dispose?.();
          });
        });
      const rebuild = (q: Props) => {
        disposeGroup(doors);
        disposeGroup(track);
        // 천장 레일 — 개구부 위, 문틀 색, 두 줄 홈
        const tm = frameMat(q);
        const rail = rbox(OW + 0.06, 0.05, LANE * 2 + 0.03, tm, 0.004);
        rail.position.set(0, OH + 0.045, LANE / 2);
        track.add(rail);
        const groove = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.8 });
        [0, LANE].forEach((z) => {
          const gr = new THREE.Mesh(new THREE.BoxGeometry(OW + 0.04, 0.004, 0.012), groove);
          gr.position.set(0, OH + 0.019, z);
          track.add(gr);
        });
        leafA = buildLeaf(q, 1);
        leafA.position.set(-OW / 4 + 0.01, 0, 0);
        leafB = buildLeaf(q, -1);
        leafB.position.set(OW / 4 - 0.01 - openK * (LW - 0.1), 0, LANE);
        doors.add(leafA, leafB);
        req();
      };

      const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
      let yaw = -0.3, target = -0.3;
      const place = () => {
        const t = Math.tan((camera.fov * Math.PI) / 360);
        const r = Math.max(1.38 / t, 1.14 / (t * camera.aspect)); // 높이 2.76m, 폭 2.28m 가 들어오게(문이 화면을 채우고 바닥이 조금 보임)
        camera.position.set(Math.sin(yaw) * r, 1.35, Math.cos(yaw) * r);
        camera.lookAt(0, 1.2, 0);
      };
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        req();
      };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tick = () => {
        const dy = target - yaw;
        const dk = openT - openK;
        if (Math.abs(dy) > 0.0005 || Math.abs(dk) > 0.0005) {
          yaw += dy * 0.12;
          openK = reduce ? openT : openK + dk * 0.08;
          dirty = true;
        }
        if (dirty) {
          if (leafB) leafB.position.x = OW / 4 - 0.01 - openK * (LW - 0.1);
          place();
          renderer.render(scene, camera);
          dirty = false;
        }
        raf = requestAnimationFrame(tick);
      };
      // 끌어서 돌려 보기(좌우 ±35°)
      let drag: number | null = null, y0 = 0;
      const down = (e: PointerEvent) => {
        drag = e.clientX;
        y0 = target;
        el.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (drag === null) return;
        target = Math.max(-0.62, Math.min(0.62, y0 - (e.clientX - drag) / 220));
      };
      const up = () => (drag = null);
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      const ro = new ResizeObserver(size);
      ro.observe(el);
      size();
      rebuild(latest.current);
      tick();
      api.current = { rebuild, setOpen: (o) => (openT = o ? 1 : 0) };
      setState("ok");
      cleanup = () => {
        ro.disconnect();
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        disposeGroup(doors);
        disposeGroup(track);
        maps.flute.dispose();
        maps.art.dispose();
        oak.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      cleanup();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    api.current?.rebuild(p);
  }, [p.frame, p.glass, p.handle, p.pattern]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    api.current?.setOpen(open);
  }, [open]);

  if (state === "fail") return <DoorPreview {...p} />;
  return (
    <figure className="dp dp3">
      <div ref={box} className="dp3-stage" role="img" aria-label={`${p.frame} 프레임, ${p.glass}, ${p.handle}, ${p.pattern} 문 3D 미리보기. 끌어서 돌려 볼 수 있어요`}>
        {state === "load" && <span className="dp3-load">3D 문을 불러오는 중이에요</span>}
        <button type="button" className="dp3-open" aria-pressed={open} onClick={() => setOpen((o) => !o)} disabled={state !== "ok"}>
          {open ? "닫아 보기" : "열어 보기"}
        </button>
        <span className="dp3-hint" aria-hidden="true">
          끌어서 돌려 보기
        </span>
      </div>
      <figcaption>
        {p.frame} / {p.glass} / {p.handle} / {p.pattern}
        {p.smart.length > 0 && ` / ${p.smart.join(", ")}`}
      </figcaption>
    </figure>
  );
}
