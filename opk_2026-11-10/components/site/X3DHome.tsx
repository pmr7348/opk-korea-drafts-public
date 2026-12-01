"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { loadThree } from "./three";

/**
 * 3D + 스크롤 장면 (프로토타입)
 * 스크롤하면: 닫힌 3연동 유리 중문 → 세 짝이 한쪽으로 겹쳐 열림 → 카메라가 문을 지나 거실로 → 돌아서 천장 속 레일을 올려다봄
 * 문짝(leaf)과 가구(furniture)는 「OPK 무빙 시스템」의 Blender 모델, 공간(room.glb)은 _assets/opk-room.blend에서 내보낸 모델.
 * Three.js r128 (무빙 시스템과 같은 버전)을 CDN에서 불러온다.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const STEPS = [
  // 15 #1~#4: 이 페이지에서 무엇을 하는지 · 해요체 · 실제로 열리는 폭(약 2/3)
  { at: 0.0, eyebrow: "OPK", title: "세 짝 유리문을\n열어 보세요", desc: "퍼펙트 슬라이딩 도어예요. 아래로 내리면 문이 열리고 거실까지 들어가요." },
  { at: 0.18, eyebrow: "Perfect Sliding", title: "한 짝만 밀면\n세 짝이 함께 열려요", desc: "나머지 두 짝은 따라와 한쪽으로 겹쳐요. 끝에서는 속도를 줄여 천천히 멈춰요." },
  { at: 0.48, eyebrow: "Space", title: "열어 두면\n현관과 거실이 이어져요", desc: "문짝이 모인 쪽을 빼고 입구의 약 2/3가 열려요. 닫으면 다시 두 공간으로 나뉘어요." },
  { at: 0.76, eyebrow: "Hidden", title: "천장 안에 레일을 숨길 수 있어요", desc: "천장 안에 넣으면 위 레일과 바퀴가 보이지 않아요. 바닥에는 문짝을 잡아 주는 낮은 레일이 있어요." /* 11-19 15 #5 (가) PH-074 */ },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

export default function X3DHome() {
  const wrap = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const progRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    (async () => {
      let THREE: any;
      try {
        THREE = await loadThree();
      } catch {
        setStatus("error");
        return;
      }
      if (disposed || !canvas.current) return;

      const renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.92;
      renderer.physicallyCorrectLights = true;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#d6d0c6");
      scene.fog = new THREE.Fog("#d6d0c6", 10, 24);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 60);

      // 빛 — 거실 쪽 창으로 들어오는 따뜻한 해 + 전체 은은한 빛
      scene.add(new THREE.HemisphereLight(0xfff8ee, 0xb8ab98, 0.75)); // 바닥 쪽을 조금 어둡게 해서 위아래 명암을 만든다
      const sun = new THREE.DirectionalLight(0xffe9cc, 3.2);
      sun.position.set(-4, 6, -7);
      sun.target.position.set(0, 0, 0);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.bias = -0.0005;
      Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.5, far: 25 });
      scene.add(sun, sun.target);
      const fill = new THREE.PointLight(0xffd9a8, 6, 8, 2);
      fill.position.set(0.5, 2.1, -2.5);
      scene.add(fill);

      const M = (c: string, o: any = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), roughness: 0.9, metalness: 0, ...o });

      // ── 공간 (m 단위) — 앞쪽 현관 / 벽과 개구부 / 뒤쪽 거실. 치수는 room.glb(원본 _assets/opk-room.blend)와 맞춘다
      const OPEN_W = 2.5; // 개구부 폭 (문 3짝)
      const OPEN_H = 2.25;

      // ── Blender 모델 불러오기
      const loader = new THREE.GLTFLoader();
      const load = (u: string) => new Promise<any>((res, rej) => loader.load(u, (g: any) => res(g.scene), undefined, rej));
      const [leafSrc, furniture, room] = await Promise.all([
        load("/models/opk/leaf.gltf.json"),
        load("/models/opk/furniture.gltf.json"),
        load("/models/opk/room.glb"),
      ]);
      if (disposed) return;

      // 공간: 벽·천장은 그림자를 받기만 한다 (천장이 해를 가리지 않도록). 창 밖 빛은 조명과 상관없이 밝게, 다운라이트 자리에는 아래로만 비추는 스포트 (점광원은 천장에 얼룩이 생김)
      const winLight = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff6e8") });
      const winGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.08, envMapIntensity: 1.2 });
      const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff1dc") });
      room.traverse((o: any) => {
        if (!o.isMesh) return;
        o.receiveShadow = true;
        if (o.name.startsWith("WinLight")) o.material = winLight;
        else if (o.name.startsWith("Glass_Window")) o.material = winGlass;
        else if (o.name.startsWith("DL_Lamp")) {
          o.material = lamp;
          const sl = new THREE.SpotLight(0xffe2bd, 6, 5, 0.75, 0.9, 2);
          sl.position.copy(o.position);
          sl.target.position.set(o.position.x, 0, o.position.z);
          scene.add(sl, sl.target);
        }
      });
      scene.add(room);

      // 문짝 재질 정리 — 프레임은 블랙 아노다이징, 유리는 은은한 브론즈 투명
      const glass = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#c9c3b6").convertSRGBToLinear(),
        roughness: 0.08,
        metalness: 0,
        transparent: true,
        opacity: 0.22,
        envMapIntensity: 1.4,
        side: THREE.DoubleSide,
      });
      const frame = M("#1c1d1f", { metalness: 0.65, roughness: 0.32, envMapIntensity: 1 });
      leafSrc.traverse((o: any) => {
        if (!o.isMesh) return;
        o.castShadow = true;
        o.receiveShadow = true;
        o.material = /Glass/i.test(o.name) ? glass : frame;
      });
      const LW = 0.82; // 문짝 폭 (모델 기준)
      const leaves: any[] = [];
      for (let i = 0; i < 3; i++) {
        const l = leafSrc.clone(true);
        l.position.set(-OPEN_W / 2 + i * ((OPEN_W - LW) / 2), OPEN_H, 0.12 + (i - 1) * 0.05); // 세 줄 레일에 한 짝씩
        scene.add(l);
        leaves.push(l);
      }
      furniture.traverse((o: any) => {
        if (o.isMesh) o.castShadow = o.receiveShadow = true;
      });
      furniture.position.set(0.3, 0, -4.8);
      scene.add(furniture);

      // ── 카메라 경로 (스크롤 진행률 p: 0 → 1)
      const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
      // 카메라 키프레임 — 위치 + 바라보는 방향(yaw: 좌우 회전, pitch: 위아래). 마지막에 뒤돌아 천장 레일을 올려다본다
      const keys = [
        { pos: V(0.7, 1.5, 6.2), yaw: 0.08, pitch: -0.05 },
        { pos: V(0.25, 1.45, 3.2), yaw: 0, pitch: -0.06 },
        { pos: V(0.25, 1.45, -0.9), yaw: -0.05, pitch: -0.2 },
        // 먼저 눈높이에서 뒤돌고(문이 보이게), 그다음에 레일을 올려다본다 — 회전과 고개 들기를 동시에 하면 천장만 보임
        { pos: V(0.3, 1.4, -1.8), yaw: Math.PI - 0.12, pitch: 0.02 },
        { pos: V(0.35, 1.2, -2.3), yaw: Math.PI - 0.12, pitch: 0.38 }, // 문 윗부분 + 레일 + 개구부가 함께 보이는 높이
      ];
      const tmpP = V(0, 0, 0);
      const dir = V(0, 0, 0);
      let target = 0;
      let cur = 0;
      const resize = () => {
        const w = canvas.current!.clientWidth;
        const h = canvas.current!.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < h ? 52 : 38; // 세로 화면은 더 넓게
        camera.updateProjectionMatrix();
      };
      const onScroll = () => {
        const el = wrap.current!;
        const total = el.offsetHeight - window.innerHeight;
        const top = el.getBoundingClientRect().top + window.scrollY;
        target = clamp((window.scrollY - top) / total);
      };

      let last = performance.now();
      const frameFn = () => {
        const now = performance.now();
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        cur += (target - cur) * (1 - Math.exp(-dt * 7)); // 화면 주사율과 상관없이 같은 속도로 따라감
        const p = cur;
        // 문 열림: 0.12 ~ 0.42 — 세 짝이 왼쪽 첫 짝 자리로 겹친다
        const o = seg(p, 0.12, 0.42);
        leaves.forEach((l, i) => {
          const x0 = -OPEN_W / 2 + i * ((OPEN_W - LW) / 2);
          l.position.x = x0 + (-OPEN_W / 2 - 0.02 * i - x0) * o;
        });
        // 카메라: 0~0.12 정면, 0.12~0.45 다가감, 0.45~0.72 통과, 0.72~0.88 뒤돌기, 0.88~1 레일을 올려다봄
        const k =
          p < 0.45 ? seg(p, 0.05, 0.45) : p < 0.72 ? 1 + seg(p, 0.45, 0.72) : p < 0.88 ? 2 + seg(p, 0.72, 0.88) : 3 + seg(p, 0.88, 0.98);
        const i = Math.min(keys.length - 2, Math.floor(k));
        const f = k - i;
        const A = keys[i];
        const B = keys[i + 1];
        tmpP.copy(A.pos).lerp(B.pos, f);
        const yaw = A.yaw + (B.yaw - A.yaw) * f;
        const pitch = A.pitch + (B.pitch - A.pitch) * f;
        dir.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
        camera.position.copy(tmpP);
        camera.lookAt(tmpP.x + dir.x, tmpP.y + dir.y, tmpP.z + dir.z);
        fill.intensity = 4 + 6 * o;
        renderer.render(scene, camera);
        // 문구 단계 · 진행 막대
        let s = 0;
        STEPS.forEach((st, n) => p >= st.at && (s = n));
        setStep((prev) => (prev === s ? prev : s));
        if (progRef.current) progRef.current.style.transform = `scaleX(${p})`;
        raf = requestAnimationFrame(frameFn);
      };

      resize();
      onScroll();
      cur = target;
      window.addEventListener("resize", resize);
      window.addEventListener("scroll", onScroll, { passive: true });
      setStatus("ready");
      raf = requestAnimationFrame(frameFn);

      cleanup = () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("scroll", onScroll);
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  const st = STEPS[step];

  return (
    <section ref={wrap} className="x3d" aria-label="퍼펙트 슬라이딩 도어 3D 장면">
      <div className="x3d-stage">
        <canvas ref={canvas} className="x3d-canvas" role="img" aria-label="3짝 유리 중문이 한쪽으로 겹쳐 열리고, 문을 지나 거실로 들어간 뒤 천장을 올려다보는 장면" />
        {status !== "ready" && (
          <div className="x3d-loading" role="status">
            {status === "loading" ? "3D 장면을 불러오는 중…" : "3D 장면을 불러오지 못했습니다. 잠시 뒤 페이지를 다시 열어 주세요. 퍼펙트 슬라이딩 도어의 사진과 설명은 아래 버튼에서 볼 수 있습니다."}
          </div>
        )}
        <div className="x3d-copy" key={step}>
          <p className="x3d-eyebrow" aria-hidden="true">{st.eyebrow}</p>
          <h1 className="x3d-title">
            {st.title.split("\n").map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </h1>
          <p className="x3d-desc">{st.desc}</p>
          {(step === STEPS.length - 1 || status === "error") && (
            <div className="x3d-acts">
              {/* 15 #6 #7: 방금 본 문으로 가는 길 · 오류일 때도 바로 보여 줌 */}
              <Link href="/doors/perfect-sliding" className="btn btn-dark">
                퍼펙트 슬라이딩 자세히
              </Link>
              <Link href="/doors" className="btn btn-line">
                8가지 방식 보기
              </Link>
            </div>
          )}
        </div>
        <div className="x3d-prog" aria-hidden="true">
          <span ref={progRef} />
        </div>
        <p className="x3d-note">3D로 만든 연출 장면이에요. 실제 문 색과 공간은 다를 수 있어요.</p>
      </div>
    </section>
  );
}
