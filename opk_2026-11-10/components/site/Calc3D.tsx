"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 11-17: 치수 계산기 실시간 3D — 입력(폭 · 높이 · 유리 두께 · 조합)이 바뀌면 벽 · 개구부 · 레일 · 문짝을 다시 만들고,
 * open 이 바뀌면 문짝이 레일을 따라 움직인다. three.js 는 이 구간이 화면에 들어올 때만 불러온다(동적 import).
 * 단위: 입력 mm → 장면 m. 마우스로 끌어 살짝 돌려 볼 수 있음(확대 · 이동은 막음, 페이지 스크롤 방해 없음).
 */
export type Calc3DR = { n: number; type: string; panel: number; left: number; right: number; rail?: number }; // rail = 결과 칸과 같은 레일 길이(mm). 없으면 예전 식
type T3 = typeof import("three");

export default function Calc3D({ W, H, t, r, open }: { W: number; H: number; t: number; r: Calc3DR; open: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ build: (W: number, H: number, t: number, r: Calc3DR) => void; setOpen: (o: boolean) => void } | null>(null);
  const [ready, setReady] = useState(false);
  const props = useRef({ W, H, t, r, open });
  props.current = { W, H, t, r, open };

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dispose = () => {};
    let started = false;
    const start = async () => {
      if (started) return;
      started = true;
      const THREE: T3 = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 80);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.minPolarAngle = Math.PI * 0.32;
      controls.maxPolarAngle = Math.PI * 0.52;
      controls.minAzimuthAngle = -0.75;
      controls.maxAzimuthAngle = 0.75;

      scene.add(new THREE.HemisphereLight(0xffffff, 0xe8e2d6, 0.9));
      const sun = new THREE.DirectionalLight(0xffffff, 1.6);
      sun.position.set(-3, 6, 5);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.radius = 6;
      sun.shadow.bias = -0.0004;
      scene.add(sun);

      // 원목 바닥 결 (캔버스로 그린 판재)
      const wood = (() => {
        const c = document.createElement("canvas");
        c.width = 512; c.height = 512;
        const g = c.getContext("2d")!;
        for (let i = 0; i < 8; i++) {
          const l = 74 + ((i * 37) % 9);
          g.fillStyle = `hsl(33 38% ${l}%)`;
          g.fillRect(0, i * 64, 512, 64);
          g.fillStyle = "rgba(120,85,50,.10)";
          for (let k = 0; k < 14; k++) g.fillRect(0, i * 64 + ((k * 23 + i * 11) % 60), 512, 1);
          g.fillStyle = "rgba(90,65,40,.35)";
          g.fillRect(0, i * 64, 512, 1.5);
          g.fillRect(((i * 197) % 512), i * 64, 1.5, 64);
        }
        const t = new THREE.CanvasTexture(c);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      })();
      const label = (text: string, bg: string, fg: string) => {
        const c = document.createElement("canvas");
        const g = c.getContext("2d")!;
        g.font = "700 44px Pretendard, sans-serif";
        const tw = g.measureText(text).width;
        c.width = Math.ceil(tw + 56); c.height = 76;
        g.font = "700 44px Pretendard, sans-serif";
        g.fillStyle = bg;
        g.beginPath(); g.roundRect(0, 0, c.width, c.height, 38); g.fill();
        g.fillStyle = fg; g.textBaseline = "middle"; g.fillText(text, 28, 40);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
        sp.renderOrder = 10;
        sp.userData.ratio = c.width / c.height;
        return sp;
      };
      const M = {
        wall: new THREE.MeshStandardMaterial({ color: 0xece8e1, roughness: 0.95 }),
        far: new THREE.MeshStandardMaterial({ color: 0xd6d0c4, roughness: 0.95 }),
        floor: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.62 }),
        base: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }),
        cut: new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.95 }),
        dim: new THREE.MeshBasicMaterial({ color: 0x6b7068 }),
        dimG: new THREE.MeshBasicMaterial({ color: 0x4a8a1a }),
        win: new THREE.MeshBasicMaterial({ color: 0xfffdf7 }),
        trim: new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.6 }),
        alu: new THREE.MeshStandardMaterial({ color: 0x1c1e1b, roughness: 0.35, metalness: 0.75 }),
        glass: new THREE.MeshPhysicalMaterial({ color: 0xbfd8cf, roughness: 0.03, metalness: 0, transmission: 0.55, thickness: 0.01, ior: 1.5, transparent: true, opacity: 0.62, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6 }),
        edge: new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }),
        green: new THREE.MeshStandardMaterial({ color: 0x6eb92b, roughness: 0.5 }),
        park: new THREE.MeshBasicMaterial({ color: 0x6eb92b, transparent: true, opacity: 0.22, depthWrite: false }),
        parkLine: new THREE.LineDashedMaterial({ color: 0x6eb92b, dashSize: 0.06, gapSize: 0.04 }),
      };
      const sys = new THREE.Group();
      scene.add(sys);
      let leaves: { g: import("three").Group; closed: number; opened: number }[] = [];
      let isOpen = props.current.open;

      const box = (w: number, h: number, d: number, m: import("three").Material, x: number, y: number, z: number, parent: import("three").Object3D, shadow = true) => {
        const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
        o.position.set(x, y, z);
        o.castShadow = shadow;
        o.receiveShadow = true;
        parent.add(o);
        return o;
      };

      const build = (Wmm: number, Hmm: number, tmm: number, rr: Calc3DR) => {
        // 지난 모델 정리
        sys.traverse((o) => {
          const m = o as import("three").Mesh;
          if (m.geometry) m.geometry.dispose();
          if ((o as import("three").Sprite).isSprite) {
            const sm = (o as import("three").Sprite).material;
            sm.map?.dispose();
            sm.dispose();
          }
        });
        sys.clear();
        const w = Wmm / 1000, h = Hmm / 1000, P = rr.panel / 1000, L = rr.left / 1000, R = rr.right / 1000;
        const total = L + w + R;
        const ox = -w / 2 - (R - L) / 2; // 개구부 왼쪽 x
        const roomH = h + 0.42, span = Math.max(total + 2.4, 5);
        // 벽 · 머리벽 · 바닥 · 너머 방
        const T = 0.14;
        wood.repeat.set(span / 1.2, 6 / 1.2);
        box(span, 0.02, 6, M.floor, 0, -0.01, 0.6, sys, false);
        box((span - w) / 2 + 0.5, roomH, T, M.wall, ox - ((span - w) / 2 + 0.5) / 2, roomH / 2, -T / 2, sys);
        box((span - w) / 2 + 0.5, roomH, T, M.wall, ox + w + ((span - w) / 2 + 0.5) / 2, roomH / 2, -T / 2, sys);
        box(w, roomH - h, T, M.wall, ox + w / 2, h + (roomH - h) / 2, -T / 2, sys);
        box(w + 2, roomH, 0.05, M.far, ox + w / 2, roomH / 2, -2.6, sys, false);
        box(w + 2, 0.02, 2.6, M.floor, ox + w / 2, -0.008, -1.3, sys, false);
        box(Math.min(1.6, w * 0.6), h * 0.55, 0.01, M.win, ox + w * 0.62, h * 0.55, -2.57, sys, false);
        // 걸레받이 · 벽 두께(개구부 안쪽 면)
        const bw = (span - w) / 2 + 0.5;
        box(bw, 0.07, 0.012, M.base, ox - bw / 2, 0.035, 0.006, sys);
        box(bw, 0.07, 0.012, M.base, ox + w + bw / 2, 0.035, 0.006, sys);
        box(0.004, h, T, M.cut, ox + 0.002, h / 2, -T / 2, sys, false);
        box(0.004, h, T, M.cut, ox + w - 0.002, h / 2, -T / 2, sys, false);
        // 문틀 몰딩
        box(0.03, h, T + 0.02, M.trim, ox - 0.015, h / 2, -T / 2, sys);
        box(0.03, h, T + 0.02, M.trim, ox + w + 0.015, h / 2, -T / 2, sys);
        // 문짝이 모이는 벽 자리 (연한 초록)
        const park = (x0: number, pw: number) => {
          box(pw, 0.004, 0.32, M.park, x0 + pw / 2, 0.003, 0.17, sys, false);
          const pts = [new THREE.Vector3(x0, 0.01, 0.003), new THREE.Vector3(x0, h, 0.003), new THREE.Vector3(x0 + pw, h, 0.003), new THREE.Vector3(x0 + pw, 0.01, 0.003)];
          const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), M.parkLine);
          ln.computeLineDistances();
          sys.add(ln);
        };
        if (L > 0) park(ox - L, L);
        if (R > 0) park(ox + w, R);
        // 상부 레일
        const tracks = rr.type === "stack" ? rr.n : rr.type === "bi" ? 2 : 1;
        const railD = 0.04 + tracks * 0.045;
        box(total + 0.1, 0.045, railD, M.alu, ox - L + total / 2, h + 0.03, railD / 2, sys);
        // 문짝
        const fr = 0.032, ph = h - 0.02, gt = Math.max(0.006, tmm / 1000);
        const closedL = rr.type === "bi" ? [0, w - P] : rr.type === "single" ? [0] : Array.from({ length: rr.n }, (_, i) => (rr.n === 1 ? 0 : ((w - P) * i) / (rr.n - 1)));
        const openedL = rr.type === "bi" ? [-P, w] : rr.type === "single" ? [w] : closedL.map((_, i) => w + i * 0.004);
        leaves = closedL.map((cl, i) => {
          const g = new THREE.Group();
          const z = rr.type === "bi" ? 0.06 + i * 0.045 : 0.06 + (tracks - 1 - i) * 0.045;
          box(fr, ph, 0.04, M.alu, -P / 2 + fr / 2, ph / 2 + 0.008, 0, g);
          box(fr, ph, 0.04, M.alu, P / 2 - fr / 2, ph / 2 + 0.008, 0, g);
          box(P, fr, 0.04, M.alu, 0, ph - fr / 2 + 0.008, 0, g);
          box(P, fr * 1.4, 0.04, M.alu, 0, (fr * 1.4) / 2 + 0.008, 0, g);
          const gl = box(P - fr * 2, ph - fr * 2.4, gt, M.glass, 0, ph / 2 + 0.008 + fr * 0.2, 0, g, false);
          gl.renderOrder = 2;
          gl.add(new THREE.LineSegments(new THREE.EdgesGeometry(gl.geometry), M.edge));
          // 유리 위 대각선 반사
          const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.02, ph * 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }));
          sh.position.set(-P * 0.18, ph * 0.62, gt / 2 + 0.002);
          sh.rotation.z = -0.5;
          g.add(sh);
          const hx = rr.type === "bi" && i === 1 ? -P / 2 + fr + 0.05 : rr.type === "bi" ? P / 2 - fr - 0.05 : -P / 2 + fr + 0.05;
          box(0.018, Math.min(0.9, ph * 0.38), 0.025, M.alu, hx, ph * 0.48, 0.04, g);
          // 롤러 행거 · 하부 가이드
          for (const p of P < 0.7 ? [0] : [-P * 0.28, P * 0.28]) box(0.08, 0.03, 0.03, M.alu, p, h + 0.0, 0, g);
          box(0.06, 0.008, 0.05, M.green, 0, 0.004, 0, g);
          const cx = ox + cl + P / 2;
          g.position.set(isOpen ? ox + openedL[i] + P / 2 : cx, 0, z);
          sys.add(g);
          return { g, closed: cx, opened: ox + openedL[i] + P / 2 };
        });
        const fmt = (v: number) => Math.round(v).toLocaleString();
        const line = (x0: number, y0: number, z0: number, x1: number, y1: number, m = M.dim) => {
          const len = Math.hypot(x1 - x0, y1 - y0);
          const b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.008, 0.008), m);
          b.position.set((x0 + x1) / 2, (y0 + y1) / 2, z0);
          b.rotation.z = Math.atan2(y1 - y0, x1 - x0);
          sys.add(b);
        };
        const tick = (x: number, y: number, z: number, m = M.dim, vert = true) => {
          const b = new THREE.Mesh(new THREE.BoxGeometry(vert ? 0.008 : 0.08, vert ? 0.08 : 0.008, 0.008), m);
          b.position.set(x, y, z);
          sys.add(b);
        };
        const tag = (text: string, x: number, y: number, z: number, green = false) => {
          const sp = label(text, green ? "#6eb92b" : "#ffffff", green ? "#ffffff" : "#151715");
          const hgt = Math.max(0.17, S0 * 0.06);
          sp.scale.set(hgt * sp.userData.ratio, hgt, 1);
          sp.position.set(x, y, z);
          sys.add(sp);
        };
        const S0 = Math.max(total, h * 1.2);
        const rl = ox - L, rr2 = ox - L + total + 0.1;
        const yR = h + 0.22, zR = railD + 0.05;
        line(rl, yR, zR, rr2, yR, M.dimG); tick(rl, yR, zR, M.dimG); tick(rr2, yR, zR, M.dimG);
        tag(`레일 ${fmt(rr.rail ?? rr.left + Wmm + rr.right + 100)}`, (rl + rr2) / 2, yR + 0.1, zR, true);
        const zF = 0.62;
        line(ox, 0.012, zF, ox + w, 0.012, M.dim); tick(ox, 0.04, zF); tick(ox + w, 0.04, zF);
        tag(`폭 ${fmt(Wmm)}`, ox + w / 2, 0.16, zF);
        // 높이 치수 — 문짝이 모이는 왼쪽 자리(양개)보다 더 바깥 · 벽 앞
        const xH = ox - L - 0.28;
        line(xH, 0, 0.3, xH, h, M.dim); tick(xH, 0, 0.3, M.dim, false); tick(xH, h, 0.3, M.dim, false);
        tag(`높이 ${fmt(Hmm)}`, xH - 0.02, h / 2, 0.3);
        // 카메라 — 전체가 들어오게
        const S = Math.max(total, h * 1.2);
        const dist = S * 1.9 + 1.6;
        camera.position.set(dist * 0.34, h * 0.7 + 0.35, dist * 0.95);
        controls.target.set(-(L - R) * 0.0, h * 0.52, 0.1);
        controls.update();
        sun.shadow.camera.left = -S;
        sun.shadow.camera.right = S;
        sun.shadow.camera.top = S;
        sun.shadow.camera.bottom = -S;
        sun.shadow.camera.updateProjectionMatrix();
      };

      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(1, height);
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      let visible = true;
      const vio = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      vio.observe(el);
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        for (const lf of leaves) {
          const target = isOpen ? lf.opened : lf.closed;
          lf.g.position.x += (target - lf.g.position.x) * 0.08;
        }
        controls.update();
        renderer.render(scene, camera);
      };
      loop();

      api.current = {
        build,
        setOpen: (o: boolean) => {
          isOpen = o;
        },
      };
      const p0 = props.current;
      build(p0.W, p0.H, p0.t, p0.r);
      setReady(true);

      dispose = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        vio.disconnect();
        controls.dispose();
        renderer.dispose();
        pmrem.dispose();
        el.removeChild(renderer.domElement);
      };
    };
    // 화면 가까이 오면 불러오기
    const lazy = new IntersectionObserver(([e]) => e.isIntersecting && start(), { rootMargin: "300px" });
    lazy.observe(el);
    return () => {
      lazy.disconnect();
      dispose();
    };
  }, []);

  useEffect(() => {
    api.current?.build(W, H, t, r);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, H, t, r.n, r.type, r.panel, r.left, r.right, r.rail, ready]);
  useEffect(() => {
    api.current?.setOpen(open);
  }, [open, ready]);

  return (
    <div ref={host} className="sy-3d" aria-label={`3D 모델 — 개구부 ${W} × ${H}mm, 문짝 ${r.n}짝`}>
      {!ready && <span className="sy-3d-load">3D 모델 불러오는 중…</span>}
      <span className="sy-3d-hint">끌어서 돌려 보기</span>
    </div>
  );
}
