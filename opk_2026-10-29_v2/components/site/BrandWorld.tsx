"use client";

import { useEffect, useRef, useState } from "react";
import { loadThree } from "./three";
import { createFrameSequence } from "./frameSequence";
import { createBrandParts } from "./brandParts";
/** 01~04장 배경: true = Blender 실사 렌더 프레임(seq), false = 이전 실시간 3D 방 (v2에서 이전 버전으로 되돌림) */
const USE_SEQ = false;
/** 창밖 도시 파노라마를 돌리는 각도 (라디안) — 창 정면에 고층 건물이 오도록 */
/** 창밖 풍경 — 가로수 거리(Poly Haven urban_street_01). 숲: forest.webp, 도시: city.webp */
const OUTSIDE_IMG = "/models/opk/street.webp";
/** true = 창밖을 사진 대신 3D로 (하늘 그라데이션 + 잔디 · 보도 · 차도 + 가로수 public/models/opk/street_tree.glb) */
const OUTSIDE_MODEL = true;
/** 무빙 시스템 다음 「왜 이렇게 부드럽지?」 질문 구간의 3D 부품 (brandParts) — v2에서 뺌, 그 아래는 밝은 배경만 */
const PARTS_3D = false;
const CITY_ROT = (-3 * Math.PI) / 4; // 거리: 가로수 길이 창 정면 (도시는 Math.PI / 2)
/** 벽 · 천장 밀크베이지 (선형 RGB 배율 — 노란 기를 뺀 구운 빛에 곱한다) */
const WALL_LIN: [number, number, number] = [1.72, 1.7, 1.64]; // 스튜디오처럼 거의 흰 벽 (아주 살짝 따뜻하게)
const CEIL_LIN: [number, number, number] = [1.85, 1.84, 1.8];
const SOFFIT_GAIN = 1.5;

/**
 * 브랜드 페이지 전체 뒤에 깔리는 하나의 3D 공간 (dappled.com.au처럼 끊기지 않고 걸어 들어가는 장면).
 * 화면에 고정된 캔버스 위로 글과 카드가 지나가고, 카메라는 페이지의 [data-cam="이름"] 섹션을 지날 때마다 그 이름의 자리로 옮겨 간다.
 * 현관 → 문1이 열림 → 거실 → 오른쪽 벽 문2 앞 → 문2가 열림 → 스튜디오 벽의 「opk」 → o가 입자로 흩어져 바퀴로 모임 → (무빙 시스템)
 * → 돌아오면 o 자리에 진짜 바퀴가 돈다 → 뒤로 물러나면 문2가 끝에서 천천히 닫힘 → 창가 → 창밖 빛으로. 카메라는 뒤돌지 않는다.
 * 공간은 room.glb(원본 _assets/opk-room.blend), 문짝 · 가구 · 바퀴는 「OPK 무빙 시스템」 모델, 로고는 무빙 시스템 로고(SVG)를 그대로 입체로.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
type Key = { pos: [number, number, number]; look: [number, number, number]; exposure: number; warm: number };

// 섹션 이름 → 카메라 자리 (m, three 좌표: 문1 벽 z=0, 현관 z>0, 거실 z<0, 창은 z=-7, 문2는 오른쪽 벽 x=5.5 · z=-3.5, 스튜디오 x 5.65~12)
const KEYS: Record<string, Key> = {
  hero: { pos: [0.7, 1.5, 6.2], look: [0.15, 1.35, 0], exposure: 0.92, warm: 0 },
  story: { pos: [0.35, 1.45, 3.4], look: [0, 1.3, 0], exposure: 0.92, warm: 0 },
  why: { pos: [0.25, 1.45, 0.9], look: [0, 1.3, -6], exposure: 0.95, warm: 0.1 },
  vision: { pos: [0.4, 1.5, -2.4], look: [0.3, 1.25, -7], exposure: 0.92, warm: 0.2 },
  door2: { pos: [2.1, 1.5, -3.5], look: [6, 1.35, -3.5], exposure: 0.92, warm: 0.25 }, // 오른쪽으로 돌아 닫힌 문2 앞
  system: { pos: [8.0, 1.45, -3.5], look: [12, 1.45, -3.5], exposure: 0.95, warm: 0.1 }, // 스튜디오, 「opk」 정면
  smooth: { pos: [8.5, 1.4, -4.3], look: [12, 1.45, -3.2], exposure: 0.95, warm: 0.2 }, // o 자리에 바퀴가 도는 로고를 비스듬히
  care: { pos: [2.9, 1.45, -3.5], look: [6.5, 1.35, -3.5], exposure: 0.9, warm: 0.7 }, // 뒷걸음으로 거실로 — 눈앞에서 문2가 천천히 닫힌다
  company: { pos: [0.6, 1.55, -5.3], look: [0.2, 1.35, -8], exposure: 1.25, warm: 0.4 }, // 왼쪽 창가로
  closing: { pos: [0.1, 1.5, -6.5], look: [0, 1.3, -8], exposure: 1.9, warm: 0.2 },
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4); // 소프트 클로징: 빨리 움직이다 끝에서 천천히

export default function BrandWorld() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const seqCanvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    (async () => {
      let THREE: any;
      try {
        THREE = await loadThree();
      } catch {
        return; // 3D 없이도 페이지는 그대로 읽힌다 (배경색만)
      }
      if (disposed || !canvas.current) return;

      const renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.physicallyCorrectLights = true;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const BG = new THREE.Color("#d6d0c6");
      scene.background = BG.clone();
      scene.fog = new THREE.Fog("#d6d0c6", 10, 24);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 60);

      scene.add(new THREE.HemisphereLight(0xfff8ee, 0xb8ab98, 0.75));
      const SUN_DAY = new THREE.Color(0xffe9cc);
      const SUN_GOLD = new THREE.Color(0xffb36b); // 늦은 오후 — 문2가 닫힐 때
      const sun = new THREE.DirectionalLight(0xffe9cc, 3.2);
      sun.position.set(-4, 6, -7);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.bias = -0.0005;
      Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.5, far: 25 });
      scene.add(sun, sun.target);
      const fill = new THREE.PointLight(0xffd9a8, 6, 8, 2);
      fill.position.set(0.5, 2.1, -2.5);
      scene.add(fill);
      // 스튜디오 로고 벽을 비추는 빛
      const wash = new THREE.SpotLight(0xfff4e6, 22, 8, 0.6, 0.8, 2);
      wash.position.set(9.2, 2.35, -3.5);
      wash.target.position.set(12, 1.35, -3.5);
      scene.add(wash, wash.target);

      const loader = new THREE.GLTFLoader();
      const load = (u: string) => new Promise<any>((res, rej) => loader.load(u, (g: any) => res(g.scene), undefined, rej));
      let leafSrc: any, furniture: any, room: any, wheel: any;
      try {
        [leafSrc, furniture, room, wheel] = await Promise.all([
          load("/models/opk/leaf.gltf.json"),
          load("/models/opk/furniture.gltf.json"),
          load("/models/opk/room.glb"),
          load("/models/opk/moving/wheel.gltf.json"), // o가 바뀌어 될 바퀴 — 무빙 시스템 첫 장면의 그 바퀴
        ]);
      } catch {
        return;
      }
      if (disposed) return;

      // ── 공간 — 벽·천장은 그림자를 받기만, 창밖은 밝게, 다운라이트는 아래로만
      const winLight = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff6e8") });
      const winGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.08, envMapIntensity: 1.2 });
      const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff1dc") });
      // 실사 재질 + 구운 빛: 바닥 · 벽 · 천장 · 스튜디오는 Poly Haven 스캔 재질(오크 마루 · 회벽)에
      // Blender Cycles로 구운 빛 지도(햇빛 · 다운라이트 · 벽에 튕긴 빛 · 모서리 음영)를 곱해서 그린다. 실시간 조명은 받지 않는다
      const texLoader = new THREE.TextureLoader();
      const tex = (url: string, srgb: boolean, rep = 0) => {
        const t = texLoader.load(url);
        if (srgb) t.encoding = THREE.sRGBEncoding;
        t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        if (rep) {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.repeat.set(1 / rep, 1 / rep); // UV는 m 단위 — rep m마다 한 장
        } else t.flipY = false; // 빛 지도는 glTF UV 방향 그대로
        return t;
      };
      // 예전 오크 마루: tex("/models/opk/tex/oak.jpg", true, 1.7) — v2에서 화이트 대리석으로 바꿈
      const PLASTER = tex("/models/opk/tex/plaster.jpg", true, 3);
      const MARBLE = tex("/models/opk/tex/marble-white.jpg", true, 2.4); // 화이트 대리석 1200각 타일 2×2 (_assets/scripts/make_marble.js)
      const LM_GAIN = 7.2; // 빛 지도는 (빛/6)^(1/2.2)로 저장(Blender 굽기 스크립트의 SCALE) — three에서 sRGB로 풀고 6을 다시 곱한다
      // 빛 지도는 불러온 뒤에만 입힌다 (파일이 없으면 재질 색 그대로 — 검게 나오지 않게)
      const lmUse = (name: string, mat: any) =>
        texLoader.load(`/models/opk/lm/${name}.jpg`, (t: any) => {
          t.encoding = THREE.sRGBEncoding;
          t.flipY = false;
          mat.lightMap = t;
          mat.needsUpdate = true;
        });
      // 벽 · 천장(neutral): 구운 빛 지도의 노란 기를 빼고(밝기만 남김) 재질 색으로 밀크베이지를 직접 준다
      // lin: 선형 RGB 배율(1 넘게 가능, 브라우저에서 눈으로 맞춘 값)
      const SURF: Record<string, { map?: any; color: string; lin?: [number, number, number]; neutral?: boolean }> = {
        Floor_Laminate: { map: MARBLE, color: "#f2f2f2" },
        Wall_Milk: { map: PLASTER, color: "#eef0f2", lin: WALL_LIN, neutral: true },
        Wall_Greige: { map: PLASTER, color: "#dcdcda", lin: WALL_LIN, neutral: true },
        Ceiling: { map: PLASTER, color: "#eef1f5", lin: CEIL_LIN, neutral: true },
        Studio_Paper: { color: "#f4f5f6" },
        Studio_Floor: { map: PLASTER, color: "#dedcd7" },
      };
      const BAKED = ["Floor", "Walls", "Wall_Opening", "Ceiling", "Studio", "Soffit"];
      room.traverse((o: any) => {
        if (!o.isMesh) return;
        o.receiveShadow = true;
        const owner = BAKED.find((n) => o.name === n || o.name.startsWith(n + "_") || o.parent?.name === n);
        const surf = SURF[o.material?.name];
        if (owner && surf && o.geometry.attributes.uv2) { // 빛 지도 UV(LM)가 있는 새 room.glb일 때만
          const col = surf.lin ? new THREE.Color().setRGB(...surf.lin) : new THREE.Color(surf.color).convertSRGBToLinear();
          o.material = new THREE.MeshBasicMaterial({ map: surf.map ?? null, color: col, lightMapIntensity: LM_GAIN });
          lmUse(owner, o.material);
          if (surf.neutral)
            o.material.onBeforeCompile = (sh: any) => {
              sh.fragmentShader = sh.fragmentShader.replace(
                "lightMapTexelToLinear( lightMapTexel ).rgb",
                "mix( vec3( dot( lightMapTexelToLinear( lightMapTexel ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), lightMapTexelToLinear( lightMapTexel ).rgb, 0.12 )",
              );
            };
          if (owner === "Soffit") o.material.color.multiplyScalar(SOFFIT_GAIN); // 문 위 박스는 구운 빛이 어두워서 따로 더 밝게
          return;
        }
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

      // ── 거실 창밖 도시 — 실사 렌더에 쓴 파노라마(_assets/hdri/canary_wharf, 하늘~건물 아랫단만 잘라 public/models/opk/city.webp)를
      //    방을 감싸는 큰 구 안쪽에 붙인다. 창(z≈-7.1) 너머의 흰 빛판(WinLight)은 숨긴다.
      const CITY_TH = Math.PI * 0.625; // 잘라 낸 높이 (위 62.5%)
      const CITY_R = 34; // 카메라 far(60) 안에 다 들어오게
      const cityTex = new THREE.TextureLoader().load(OUTSIDE_IMG);
      cityTex.encoding = THREE.sRGBEncoding;
      cityTex.anisotropy = 4;
      const city = new THREE.Mesh(
        new THREE.SphereGeometry(CITY_R, 96, 32, 0, Math.PI * 2, 0, CITY_TH),
        new THREE.MeshBasicMaterial({ map: cityTex, side: THREE.DoubleSide, fog: false, toneMapped: false, color: new THREE.Color(0.92, 0.92, 0.92) }),
      );
      city.scale.x = -1; // 안에서 볼 때 좌우가 뒤집히지 않게
      city.position.set(0, -7, -4); // 지평선을 낮춰 창에 가로수 · 하늘이 들어오고 주차된 차는 창 아래로
      city.rotation.y = CITY_ROT;
      // 잘라 낸 아래쪽 구멍은 먼 바닥처럼 회색 원판으로 막는다
      const cityFloor = new THREE.Mesh(
        new THREE.CircleGeometry(CITY_R * Math.sin(CITY_TH) + 0.5, 64),
        new THREE.MeshBasicMaterial({ color: new THREE.Color("#4a5a3a"), fog: false, toneMapped: false }),
      );
      cityFloor.rotation.x = -Math.PI / 2;
      cityFloor.position.y = CITY_R * Math.cos(CITY_TH);
      city.add(cityFloor);
      if (OUTSIDE_MODEL) {
        // 3D 창밖: 하늘은 위 → 아래로 옅어지는 그라데이션, 바닥은 잔디 + 보도, 길을 따라 가로수 두 줄
        const sky = document.createElement("canvas");
        sky.width = 4;
        sky.height = 256;
        const g = sky.getContext("2d")!;
        const grad = g.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0, "#a9c6e4");
        grad.addColorStop(0.55, "#d6e3ee");
        grad.addColorStop(0.8, "#eef1f2");
        grad.addColorStop(1, "#eef1f2");
        g.fillStyle = grad;
        g.fillRect(0, 0, 4, 256);
        const skyTex = new THREE.CanvasTexture(sky);
        skyTex.encoding = THREE.sRGBEncoding;
        city.material.map = skyTex;
        city.material.color.setRGB(1, 1, 1);
        city.rotation.y = 0;
        city.position.set(0, 0, -4);
        cityFloor.visible = false;
        const outside = new THREE.Group();
        const flat = (w: number, d: number, color: string, x: number, z: number, y = 0) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: new THREE.Color(color).convertSRGBToLinear(), fog: false }));
          m.rotation.x = -Math.PI / 2;
          m.position.set(x, y, z);
          m.receiveShadow = true;
          outside.add(m);
          return m;
        };
        const GY = -4.2; // 바깥 지면 — 거실을 2층쯤으로 두어 창에 가로수 잎이 가득 들어오게
        flat(70, 30, "#9db27e", 0, -25, GY - 0.02); // 잔디
        flat(70, 6, "#d9d6cf", 0, -11.5, GY); // 보도 (창 앞)
        flat(70, 5.5, "#6f7275", 0, -17.2, GY - 0.01); // 차도
        flat(70, 3.2, "#d9d6cf", 0, -21.5, GY); // 건너편 보도
        scene.add(outside);
        // 창틀(x ±2.2, y 0.3~2.2, z≈-7.13)과 벽 개구부 사이 틈 — 예전엔 흰 빛판(WinLight)이 가렸다. 창 둘레만 벽색 띠로 막는다
        const rim = new THREE.MeshBasicMaterial({ color: new THREE.Color("#f3f2ef").convertSRGBToLinear(), fog: false });
        for (const [w, h, x, y] of [[6.6, 1.2, 0, 2.8], [6.6, 1.0, 0, -0.2], [1.1, 2.0, -2.75, 1.25], [1.1, 2.0, 2.75, 1.25]]) {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), rim);
          m.position.set(x, y, -7.17);
          scene.add(m);
        }
        // 창 유리 — 거의 투명하면 유리가 없어 보여서, 옅은 푸른 회색 + 사선으로 비친 빛줄기를 그린 판을 창 자리에 하나 더 댄다
        const gc = document.createElement("canvas");
        gc.width = 1024;
        gc.height = 448;
        const gx = gc.getContext("2d")!;
        const base = gx.createLinearGradient(0, 0, 0, gc.height);
        base.addColorStop(0, "rgba(214,228,236,0.22)");
        base.addColorStop(1, "rgba(232,238,242,0.12)");
        gx.fillStyle = base;
        gx.fillRect(0, 0, gc.width, gc.height);
        // 비친 빛줄기: 넓고 옅은 띠 + 가는 띠 (창 세 칸에 걸쳐 사선)
        for (const [x, w, a] of [[170, 150, 0.2], [360, 36, 0.26], [610, 190, 0.14], [840, 28, 0.22]]) {
          const s = gx.createLinearGradient(x - w, 0, x + w, 0);
          s.addColorStop(0, "rgba(255,255,255,0)");
          s.addColorStop(0.5, `rgba(255,255,255,${a})`);
          s.addColorStop(1, "rgba(255,255,255,0)");
          gx.save();
          gx.transform(1, 0, -0.55, 1, 120, 0); // 사선으로 기울임
          gx.fillStyle = s;
          gx.fillRect(x - w, 0, w * 2, gc.height);
          gx.restore();
        }
        const glassTex = new THREE.CanvasTexture(gc);
        glassTex.encoding = THREE.sRGBEncoding;
        const pane = new THREE.Mesh(
          new THREE.PlaneGeometry(4.4, 1.9),
          new THREE.MeshBasicMaterial({ map: glassTex, transparent: true, depthWrite: false, fog: false, toneMapped: false }),
        );
        pane.position.set(0, 1.25, -7.12);
        pane.renderOrder = 2;
        scene.add(pane);
        loader.load("/models/opk/street_tree.glb", (gl: any) => {
          const src = gl.scene;
          src.traverse((o: any) => {
            if (!o.isMesh) return;
            o.castShadow = true;
            o.material.fog = false;
            if (o.material.map) o.material.map.anisotropy = 4;
            // 잎은 반투명(BLEND) 대신 잘라내기(alphaTest)로 — 커튼 · 유리와 앞뒤 순서가 꼬이지 않게
            if (/leaves/i.test(o.material.name)) Object.assign(o.material, { alphaTest: 0.4, transparent: false, depthWrite: true, side: THREE.DoubleSide });
          });
          // 가로수: 창 앞 보도 한 줄, 건너편 보도 한 줄 — 간격 6m, 크기 · 방향을 조금씩 다르게
          // 수관이 반지름 3.6m쯤이라 창(z -7.1)에서 6m 넘게 떨어뜨려야 잎이 벽을 뚫고 방 안에 들어오지 않는다
          const rows = [{ z: -13.4, off: 0 }, { z: -21.3, off: 3 }];
          let k = 0;
          for (const r of rows)
            for (let x = -24 + r.off; x <= 24; x += 6) {
              const t = src.clone(true);
              const s = 1.55 + Math.sin(k * 12.9) * 0.15;
              t.scale.setScalar(s);
              t.rotation.y = k * 1.7;
              t.position.set(x + Math.sin(k * 7.3) * 0.4, GY, r.z);
              outside.add(t);
              k++;
            }
        });
      }
      scene.add(city);
      room.traverse((o: any) => {
        if (o.isMesh && o.name.startsWith("WinLight")) o.visible = false;
      });

      // ── 문 — 문1(현관↔거실, z=0 벽)과 문2(거실↔스튜디오, x=5.5 벽). 둘 다 3연동, 세 짝이 왼쪽 첫 짝 자리로 겹친다
      const OPEN_W = 2.5;
      const OPEN_H = 2.25;
      const LW = 0.82;
      const glass = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#c9c3b6").convertSRGBToLinear(), roughness: 0.08, transparent: true, opacity: 0.22, envMapIntensity: 1.4, side: THREE.DoubleSide });
      const frame = new THREE.MeshStandardMaterial({ color: new THREE.Color("#1c1d1f").convertSRGBToLinear(), metalness: 0.65, roughness: 0.32 });
      leafSrc.traverse((o: any) => {
        if (!o.isMesh) return;
        o.castShadow = o.receiveShadow = true;
        o.material = /Glass/i.test(o.name) ? glass : frame;
      });
      const step = (OPEN_W - LW) / 2;
      const door1: any[] = [];
      const door2: any[] = [];
      for (let i = 0; i < 3; i++) {
        const a = leafSrc.clone(true);
        a.position.set(-OPEN_W / 2 + i * step, OPEN_H, 0.12 + (i - 1) * 0.05);
        scene.add(a);
        door1.push(a);
        // 문2: 문짝 폭 방향이 +z가 되게 돌리고, 거실 쪽(x<5.5)에 매단다. 거실에서 보면 왼쪽(-z)으로 열린다
        const b = leafSrc.clone(true);
        b.rotation.y = -Math.PI / 2;
        b.position.set(5.5 - 0.12 - (i - 1) * 0.05, OPEN_H, -3.5 - OPEN_W / 2 + i * step);
        scene.add(b);
        door2.push(b);
      }
      const slide = (leaves: any[], axis: "x" | "z", start: number, o: number) =>
        leaves.forEach((l, i) => {
          const p0 = start + i * step;
          l.position[axis] = p0 + (start - 0.02 * i - p0) * o;
        });

      furniture.traverse((o: any) => {
        if (o.isMesh) o.castShadow = o.receiveShadow = true;
      });
      furniture.position.set(0.3, 0, -4.8);
      scene.add(furniture);

      // ── 스튜디오 벽의 「opk」 — 무빙 시스템 로고(SVG, 1420×1000)를 그대로 입체로. 폭 2.4m, o는 따로 두어 입자로 바꾼다
      const LS = 2.4 / 1420;
      const P = (u: number, v: number) => new THREE.Vector2((u - 710) * LS, (500 - v) * LS);
      const ring = (cx: number, cy: number, R: number, r: number) => {
        const s = new THREE.Shape();
        const c = P(cx, cy);
        s.absarc(c.x, c.y, R * LS, 0, Math.PI * 2, false);
        const h = new THREE.Path();
        h.absarc(c.x, c.y, r * LS, 0, Math.PI * 2, true);
        s.holes.push(h);
        return s;
      };
      // 양 끝이 둥근 막대 (SVG rect rx = 폭/2)
      const pill = (x: number, y: number, w: number, h: number) => {
        const s = new THREE.Shape();
        const top = P(x, y), bot = P(x + w, y + h);
        const rr = (w / 2) * LS;
        const cx = (top.x + bot.x) / 2;
        s.absarc(cx, top.y - rr, rr, 0, Math.PI, false);
        s.absarc(cx, bot.y + rr, rr, Math.PI, Math.PI * 2, false);
        return s;
      };
      const kc = P(1180, 575);
      const kArc = new THREE.Shape();
      kArc.absarc(kc.x, kc.y, 195 * LS, Math.PI / 2, Math.PI * 1.5, false);
      kArc.absarc(kc.x, kc.y, 100 * LS, Math.PI * 1.5, Math.PI / 2, true);
      const gc = P(1182, 575);
      const kDot = new THREE.Shape();
      kDot.absarc(gc.x, gc.y, 110 * LS, Math.PI / 2, -Math.PI / 2, true);
      const ink = new THREE.MeshStandardMaterial({ color: new THREE.Color("#16181b").convertSRGBToLinear(), roughness: 0.45, metalness: 0.1, fog: false });
      const oInk = ink.clone(); // o만 따로 흐려지게
      oInk.transparent = true;
      const signal = new THREE.MeshStandardMaterial({ color: new THREE.Color("#7ab648").convertSRGBToLinear(), roughness: 0.5, fog: false });
      const ext = (shapes: any, m: any) => new THREE.Mesh(new THREE.ExtrudeGeometry(shapes, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.004, bevelSegments: 2, curveSegments: 48 }), m);
      const logo = new THREE.Group();
      const oMesh = ext(ring(275, 575, 195, 100), oInk);
      logo.add(oMesh, ext([ring(690, 575, 195, 99), pill(500, 575, 92, 345)], ink), ext([pill(918, 218, 94, 560), kArc], ink), ext(kDot, signal));
      logo.children.forEach((m: any) => (m.castShadow = true));
      // ® — 무빙 시스템 로고처럼 (원 r=54, 선 7, 글자 R)
      {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const g = c.getContext("2d")!;
        g.strokeStyle = g.fillStyle = "#16181b";
        g.lineWidth = (7 / 108) * 256;
        g.beginPath();
        g.arc(128, 128, 128 - g.lineWidth / 2 - 2, 0, Math.PI * 2);
        g.stroke();
        g.font = `500 ${(72 / 108) * 256}px Pretendard, "Pretendard Variable", sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "alphabetic";
        g.fillText("R", 128, 128 + (26 / 108) * 256);
        const size = 115 * LS;
        const reg = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, fog: false, toneMapped: false }));
        const rc = P(1250, 260);
        reg.position.set(rc.x, rc.y, 0.002);
        logo.add(reg);
      }
      logo.rotation.y = -Math.PI / 2; // 글자 앞면이 거실 쪽(-x)을 보고, 왼쪽에서 오른쪽(+z)으로 읽힌다
      logo.position.set(11.95, 1.45, -3.5);
      scene.add(logo);
      logo.updateMatrixWorld(true);
      const oCenter = new THREE.Vector3(P(275, 575).x, P(275, 575).y, 0.03).applyMatrix4(logo.matrixWorld);
      const O_D = 390 * LS; // o의 바깥 지름 — 바퀴도 이 크기로

      // o 자리에 들어갈 진짜 바퀴 (무빙 시스템이 끝난 뒤 계속 돈다) — 타이어는 OPK 초록, 나머지는 금속
      const STEEL_M = new THREE.MeshStandardMaterial({ color: new THREE.Color("#c4c8cd").convertSRGBToLinear(), metalness: 0.85, roughness: 0.28, fog: false });
      const TIRE_M = new THREE.MeshStandardMaterial({ color: new THREE.Color("#7ab648").convertSRGBToLinear(), roughness: 0.55, fog: false });
      wheel.traverse((o: any) => o.isMesh && (o.material = /Tire/i.test(o.name) ? TIRE_M : STEEL_M));
      wheel.updateMatrixWorld(true);
      const wBox = new THREE.Box3().setFromObject(wheel);
      const wCenter = wBox.getCenter(new THREE.Vector3());
      const wScale = O_D / Math.max(...wBox.getSize(new THREE.Vector3()).toArray());
      wheel.position.copy(wCenter).multiplyScalar(-wScale);
      wheel.scale.setScalar(wScale);
      const wheelPivot = new THREE.Group(); // 바퀴 축(z)이 거실 쪽(-x)을 보게
      const wheelSpin = new THREE.Group();
      wheelSpin.add(wheel);
      wheelPivot.add(wheelSpin);
      wheelPivot.position.copy(oCenter).add(new THREE.Vector3(-0.04, 0, 0));
      wheelPivot.rotation.y = -Math.PI / 2;
      wheelPivot.visible = false;
      scene.add(wheelPivot);

      // ── 입자 전환: o가 점으로 흩어졌다가 바퀴 모양으로 모인다. 그동안 방은 무빙 시스템 바탕색으로 녹아들고(로고 p·k는 남음),
      //    무빙 시스템이 같은 바탕색으로 올라와 「opk」 로고 + 바퀴로 이어받는다.
      const PN = 7000;
      const PAPER = new THREE.Color("#f4f5f6"); // moving-system.css의 --paper
      const FOG0 = scene.fog.color.clone();
      // 메시 표면에서 넓이에 비례해 점을 고른다 (위치는 base 기준 좌표)
      const sampleSurface = (meshes: any[], base: any, colorOf: (m: any) => any) => {
        const tris: { a: any; b: any; c: any; col: any }[] = [];
        const areas: number[] = [];
        const inv = new THREE.Matrix4().copy(base.matrixWorld).invert();
        let total = 0;
        for (const m of meshes) {
          const g = m.geometry;
          const pos = g.attributes.position;
          const mat = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
          const col = colorOf(m);
          const n = g.index ? g.index.count : pos.count;
          for (let i = 0; i < n; i += 3) {
            const ia = g.index ? g.index.getX(i) : i, ib = g.index ? g.index.getX(i + 1) : i + 1, ic = g.index ? g.index.getX(i + 2) : i + 2;
            const a = new THREE.Vector3().fromBufferAttribute(pos, ia).applyMatrix4(mat);
            const b = new THREE.Vector3().fromBufferAttribute(pos, ib).applyMatrix4(mat);
            const c = new THREE.Vector3().fromBufferAttribute(pos, ic).applyMatrix4(mat);
            total += new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).length() / 2;
            tris.push({ a, b, c, col });
            areas.push(total);
          }
        }
        const out = new Float32Array(PN * 3);
        const cols = new Float32Array(PN * 3);
        for (let i = 0; i < PN; i++) {
          const r = Math.random() * total;
          let lo = 0, hi = areas.length - 1;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (areas[mid] < r) lo = mid + 1;
            else hi = mid;
          }
          const t = tris[lo];
          let u = Math.random(), v = Math.random();
          if (u + v > 1) (u = 1 - u), (v = 1 - v);
          out[i * 3] = t.a.x + (t.b.x - t.a.x) * u + (t.c.x - t.a.x) * v;
          out[i * 3 + 1] = t.a.y + (t.b.y - t.a.y) * u + (t.c.y - t.a.y) * v;
          out[i * 3 + 2] = t.a.z + (t.b.z - t.a.z) * u + (t.c.z - t.a.z) * v;
          cols[i * 3] = t.col.r;
          cols[i * 3 + 1] = t.col.g;
          cols[i * 3 + 2] = t.col.b;
        }
        return { pos: out, col: cols };
      };
      const meshesOf = (root: any) => {
        const list: any[] = [];
        root.traverse((o: any) => o.isMesh && list.push(o));
        return list;
      };
      // 출발: o (월드 좌표), 도착: 바퀴 (바퀴 회전축 기준 좌표 — 돌아가는 바퀴를 따라간다)
      const oS = sampleSurface([oMesh], scene, () => ink.color);
      wheelPivot.updateMatrixWorld(true);
      const HUB_C = new THREE.Color("#8e939a").convertSRGBToLinear();
      const wheelS = sampleSurface(meshesOf(wheel), wheelSpin, (m) => (/Tire/i.test(m.name) ? TIRE_M.color : HUB_C));
      const pDelay = new Float32Array(PN);
      const pSwirl = new Float32Array(PN * 3);
      for (let i = 0; i < PN; i++) {
        pDelay[i] = Math.random();
        const th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 2 - 1);
        pSwirl[i * 3] = -Math.abs(Math.sin(ph) * Math.cos(th)) * 0.8; // 벽에서 앞(거실 쪽)으로 부풀어 오른다
        pSwirl[i * 3 + 1] = Math.cos(ph);
        pSwirl[i * 3 + 2] = Math.sin(ph) * Math.sin(th);
      }
      const pPos = new Float32Array(PN * 3);
      const pCol = new Float32Array(PN * 3);
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
      const dot = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 32;
        const g = c.getContext("2d")!;
        const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
        grd.addColorStop(0, "rgba(255,255,255,1)");
        grd.addColorStop(0.55, "rgba(255,255,255,.9)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 32, 32);
        return new THREE.CanvasTexture(c);
      })();
      const pMat = new THREE.PointsMaterial({ size: 0.012, map: dot, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false, sizeAttenuation: true });
      const particles = new THREE.Points(pGeo, pMat);
      particles.frustumCulled = false;
      particles.visible = false;
      scene.add(particles);
      const vB = new THREE.Vector3();

      // ── 카메라: 페이지 섹션 위치에 맞춰 키 사이를 오간다
      const V = (a: [number, number, number]) => new THREE.Vector3(...a);
      const keyOf = (name: string) => KEYS[name] ?? KEYS.hero;
      let anchors: { name: string; el: HTMLElement }[] = [];
      const collect = () => {
        anchors = [...document.querySelectorAll<HTMLElement>("[data-cam]")].map((el) => ({ name: el.dataset.cam!, el }));
      };
      collect();
      // 섹션 이름 → 위치 · 시선 · 노출을 실수 k로: k=2.3이면 3번째와 4번째 키 사이 30%
      const scrollK = () => {
        if (!anchors.length) return 0;
        const s = window.scrollY + window.innerHeight * 0.5;
        const ys = anchors.map((a, i) => (i === 0 ? 0 : a.el.getBoundingClientRect().top + window.scrollY));
        if (s <= ys[0]) return 0;
        for (let i = 0; i < ys.length - 1; i++) {
          if (s < ys[i + 1]) return i + smooth(clamp((s - ys[i]) / (ys[i + 1] - ys[i])));
        }
        return ys.length - 1;
      };
      const at = (k: number) => {
        const i = Math.min(anchors.length - 1, Math.floor(k));
        const j = Math.min(anchors.length - 1, i + 1);
        return { A: keyOf(anchors[i]?.name), B: keyOf(anchors[j]?.name), f: k - i };
      };
      const idx = (name: string) => anchors.findIndex((a) => a.name === name);

      // 무빙 시스템이 다시 그려지면 요소가 바뀌므로 매번 새로 찾는다 (옛 요소는 위치가 0이라 "이미 지나감"으로 오인)
      const $ms = () => document.querySelector<HTMLElement>(".ms .track"); // 무빙 시스템이 화면을 다 덮는 동안은 그리지 않는다
      const $msStage = () => document.querySelector<HTMLElement>(".ms .stage");
      const sysEl = document.querySelector<HTMLElement>("[data-cam=\"system\"]"); // 스튜디오에 들어선 자리
      let q = 0; // 입자 전환 진행률 0→1 (스튜디오 구간 위쪽이 화면 가운데 → 무빙 시스템이 화면에 고정되는 순간)
      const morphTarget = () => {
        const ms = $ms();
        if (!sysEl || !ms) return 0;
        const vh = window.innerHeight;
        const start = sysEl.getBoundingClientRect().top + window.scrollY - vh * 0.5;
        const end = ms.getBoundingClientRect().top + window.scrollY;
        return clamp((window.scrollY - start) / Math.max(1, end - start));
      };

      // 넘겨주는 순간의 카메라: 벽 로고가 무빙 시스템 로고(.logo: 폭 min(76vw, 620px), 가운데에서 위로 8%)와
      // 화면 위치 · 크기가 똑같아 보이는 자리. 정면으로, 로고 앞면에서 d만큼 떨어져서
      const LOGO_W = 2.4, LOGO_FRONT = 11.95 - 0.041;
      const handCam = new THREE.Vector3();
      const handLook = new THREE.Vector3();
      const handoffCamera = () => {
        const W = window.innerWidth, H = window.innerHeight;
        const lw = Math.min(0.76 * W, 620);
        const d = (LOGO_W * H) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * lw);
        const up = 0.08 * LOGO_W * (1000 / 1420); // 로고 상자 높이의 8%만큼 화면 가운데보다 위
        handCam.set(LOGO_FRONT - d, 1.45 - up, -3.5);
        handLook.set(LOGO_FRONT, 1.45 - up, -3.5);
      };
      const tmpP = new THREE.Vector3();
      const tmpL = new THREE.Vector3();
      const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < h ? 54 : 40;
        camera.updateProjectionMatrix();
        parts?.resize(w / h);
        collect();
      };

      // ── 01~04장(현관 → 스튜디오 로고 앞)은 Blender Cycles로 렌더한 프레임(public/models/opk/seq, 원본 _assets/opk-render.blend)을
      //    스크롤에 맞춰 넘겨 보여 준다. 카메라 경로 · 문 열림은 위 KEYS와 같다(hero=0 … system=5를 301장에 고르게).
      //    로고 앞에 닿으면 입자 전환이 시작되며 아래 실시간 3D로 넘어간다.
      // 무빙 시스템 다음부터는 방 대신 같은 흰 스튜디오의 OPK 부품 (brandParts.ts) — 무빙 시스템이 화면을 덮고 있을 때 바뀌어 이음매가 안 보인다
      // 장 위치: 부드럽지(0) · 네 가지 부품 카드(1) · 책임(2) · 뿌리(3) · 초대(4)
      let parts: Awaited<ReturnType<typeof createBrandParts>> | null = null;
      if (PARTS_3D) createBrandParts(THREE, renderer).then((p) => {
        parts = p;
        p.resize(window.innerWidth / window.innerHeight);
      });
      const partAnchors = () =>
        [".bsteps", "[data-cam=\"smooth\"] .parts", "#care", "#company", "#invite"].map((sel, n) => {
          const el = document.querySelector<HTMLElement>(sel);
          if (!el) return 0;
          const r = el.getBoundingClientRect();
          return (n === 0 ? r.bottom - window.innerHeight * 0.4 : r.top) + window.scrollY; // 질문 네 개가 끝난 자리가 0장
        });
      // 「왜 부드럽지」 네 질문 진행 (BrandSteps와 같은 계산) — 그 구간 밖이면 -1 또는 4
      const stepsQ = () => {
        const el = document.querySelector<HTMLElement>(".bsteps");
        if (!el) return -1;
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.3) return -1;
        return clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1) * 4;
      };
      const partS = () => {
        const ys = partAnchors();
        const y = window.scrollY + window.innerHeight * 0.6;
        if (y <= ys[0]) return 0;
        for (let i = 0; i < ys.length - 1; i++) if (y < ys[i + 1]) return i + clamp((y - ys[i]) / Math.max(1, ys[i + 1] - ys[i]));
        return 4;
      };
      let fk = 0;
      const SEQ_N = 301;
      // 스크롤이 멈추는 자리(장 시작 · 문이 열리는 중간)는 4K 정지 이미지로 바꿔 보여 준다 (_assets/render_stills_4k.py)
      const STILLS = [0, 60, 90, 120, 180, 240, 270, 300].map((f) => ({ frame: f, url: `/models/opk/seq4k/k_${String(f).padStart(4, "0")}.webp` }));
      const seq = USE_SEQ && seqCanvas.current ? createFrameSequence(seqCanvas.current, SEQ_N, (i) => `/models/opk/seq/f_${String(i).padStart(4, "0")}.webp`, STILLS) : null;
      let cur = scrollK();
      let spinA = 0;
      const INK_C = ink.color.clone();
      const SIG_C = signal.color.clone();
      let last = performance.now();
      const frameFn = () => {
        raf = requestAnimationFrame(frameFn);
        const now = performance.now();
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        const t = now / 1000;
        let passed = false; // 무빙 시스템을 다 지나 내려왔는지
        const ms = $ms(), msStage = $msStage();
        if (ms) {
          const r = ms.getBoundingClientRect();
          // 무빙 시스템은 화면에 고정되기 전까지 투명 — 밀려 올라오는 대신, 고정되는 순간 같은 그림으로 바뀐다
          if (msStage) msStage.style.opacity = r.top <= 0 ? "1" : "0";
          if (r.top <= 0 && r.bottom >= window.innerHeight) return;
          passed = r.bottom < window.innerHeight;
        }
        if (passed) {
          if (seqCanvas.current) seqCanvas.current.style.opacity = "0";
          fk += (partS() - fk) * (1 - Math.exp(-dt * 3));
          mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 3));
          mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 3));
          // 「왜 부드럽지」 네 질문이 끝나면 3D는 흐려지며 사라지고, 그 아래는 밝은 배경만
          const bs = document.querySelector<HTMLElement>(".bsteps")?.getBoundingClientRect();
          const gone = !PARTS_3D ? 1 : bs ? clamp((window.innerHeight - bs.bottom) / (window.innerHeight * 0.5), 0, 1) : 0;
          renderer.domElement.style.opacity = String(1 - gone);
          if (renderer.domElement.parentElement) renderer.domElement.parentElement.style.background = PARTS_3D ? "#f4f5f6" : "#ffffff"; // 3D 부품을 뺀 v2는 카카오뱅크식 이야기와 같은 흰 바탕
          if (parts && gone < 1) parts.render(fk, t, mouse.sx, mouse.sy, stepsQ());
          return;
        }
        renderer.domElement.style.opacity = "1";
        if (renderer.domElement.parentElement) renderer.domElement.parentElement.style.background = "";
        q = passed ? 0 : q +(morphTarget() - q) * (1 - Math.exp(-dt * 6));
        cur += (scrollK() - cur) * (1 - Math.exp(-dt * 4)); // 스크롤보다 조금 늦게, 걷듯이 따라감
        const { A, B, f } = at(cur);
        tmpP.copy(V(A.pos)).lerp(V(B.pos), f);
        tmpL.copy(V(A.look)).lerp(V(B.look), f);
        // 마우스를 따라 시선이 살짝
        mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 3));
        mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 3));
        // 입자 전환 후반에는 무빙 시스템 로고와 겹쳐지는 자리로 정면 이동 (마우스 흔들림도 멈춘다)
        const align = smooth(clamp((q - 0.4) / 0.45));
        tmpL.x += mouse.sx * 0.3 * (1 - align);
        tmpL.y -= mouse.sy * 0.18 * (1 - align);
        if (align > 0) {
          handoffCamera();
          tmpP.lerp(handCam, align);
          tmpL.lerp(handLook, align);
        }
        camera.position.copy(tmpP);
        camera.lookAt(tmpL);

        // 문1: story → why 사이에 열리고 계속 열려 있다
        // 문2: door2 → system 사이에 열리고, smooth → care 사이에 끝에서 천천히 닫힌다
        const o1 = smooth(clamp(cur - idx("story")));
        const iD2 = idx("door2"), iSm = idx("smooth");
        const o2 = smooth(clamp(cur - iD2)) * (iSm >= 0 ? 1 - easeOut(clamp(cur - iSm)) : 1);
        slide(door1, "x", -OPEN_W / 2, o1);
        slide(door2, "z", -3.5 - OPEN_W / 2, o2);

        // 빛 — 노출과 해 색을 섹션마다
        const exposure = A.exposure + (B.exposure - A.exposure) * f;
        const warm = A.warm + (B.warm - A.warm) * f;
        renderer.toneMappingExposure = exposure;
        sun.color.copy(SUN_DAY).lerp(SUN_GOLD, warm);
        sun.intensity = 3.2 + warm * 1.2;
        fill.intensity = 4 + 6 * o1;

        // ── o → 입자 → 바퀴
        const appear = smooth(clamp(q / 0.12)); // o 위에 입자가 돋아남
        const oFade = smooth(clamp((q - 0.06) / 0.12)); // o는 입자에 자리를 내줌
        const m = clamp((q - 0.16) / 0.5); // 흩어졌다 모이는 정도
        const paperT = smooth(clamp((q - 0.55) / 0.3)); // 방이 바탕색으로 녹아듦
        const solid = smooth(clamp((q - 0.78) / 0.14)); // 모인 입자가 진짜 바퀴가 된다 (무빙 시스템의 그 바퀴)
        // 바퀴는 돌다가 넘겨주는 순간엔 멈춘다 — 무빙 시스템 첫 화면의 바퀴도 멈춰 있다
        spinA += dt * 0.9 * (passed ? 1 : 1 - solid);
        wheelSpin.rotation.z = passed ? -spinA : -spinA * (1 - solid);
        wheelPivot.updateMatrixWorld(true);
        if (q < 0.002) {
          particles.visible = false;
        } else {
          particles.visible = true;
          pMat.opacity = appear * (1 - solid);
          pMat.size = 0.016 + (0.009 - 0.016) * m;
          for (let i = 0; i < PN; i++) {
            const e = smooth(clamp((m - pDelay[i] * 0.35) / 0.65));
            const sw = Math.sin(Math.PI * e) * 0.45; // 날아가는 동안만 크게 소용돌이
            const j = i * 3;
            vB.set(wheelS.pos[j], wheelS.pos[j + 1], wheelS.pos[j + 2]).applyMatrix4(wheelSpin.matrixWorld);
            const wob = Math.sin(t * 1.4 + pDelay[i] * 20) * 0.006 * (1 - e);
            pPos[j] = oS.pos[j] + (vB.x - oS.pos[j]) * e + pSwirl[j] * sw;
            pPos[j + 1] = oS.pos[j + 1] + (vB.y - oS.pos[j + 1]) * e + pSwirl[j + 1] * sw + wob;
            pPos[j + 2] = oS.pos[j + 2] + (vB.z - oS.pos[j + 2]) * e + pSwirl[j + 2] * sw;
            pCol[j] = oS.col[j] + (wheelS.col[j] - oS.col[j]) * e;
            pCol[j + 1] = oS.col[j + 1] + (wheelS.col[j + 1] - oS.col[j + 1]) * e;
            pCol[j + 2] = oS.col[j + 2] + (wheelS.col[j + 2] - oS.col[j + 2]) * e;
          }
          pGeo.attributes.position.needsUpdate = true;
          pGeo.attributes.color.needsUpdate = true;
        }
        // 무빙 시스템을 본 뒤에는 o 자리에 진짜 바퀴가 들어가 있다
        oInk.opacity = 1 - oFade;
        // 로고는 바탕색으로 녹아드는 동안 무빙 시스템의 납작한 로고처럼 (빛 대신 제 색으로)
        ink.emissive.copy(INK_C).multiplyScalar(paperT);
        ink.color.copy(INK_C).multiplyScalar(1 - paperT);
        signal.emissive.copy(SIG_C).multiplyScalar(paperT);
        signal.color.copy(SIG_C).multiplyScalar(1 - paperT);
        oMesh.visible = !passed && oFade < 0.999;
        wheelPivot.visible = passed || solid > 0.01;
        // 방을 안개로 덮어 바탕색으로 (로고 · 입자는 안개를 받지 않아 남는다)
        scene.fog.color.copy(FOG0).lerp(PAPER, paperT);
        scene.background.copy(BG).lerp(PAPER, paperT);
        scene.fog.near = 10 + (0.05 - 10) * paperT;
        scene.fog.far = 24 + (0.6 - 24) * paperT;

        // 렌더 프레임 — 덮고 있는 동안은 실시간 3D를 그리지 않는다
        const iSys = idx("system");
        const seqA = passed || iSys < 0 ? 0 : 1 - smooth(clamp(q / 0.1));
        let covered = false;
        if (seq && seqCanvas.current) {
          const drawn = seqA > 0 && seq.draw(cur / iSys, mouse.sx * 0.5, mouse.sy * 0.5);
          seqCanvas.current.style.opacity = drawn ? String(seqA) : "0";
          covered = drawn && seqA >= 0.999;
        }
        if (!covered) renderer.render(scene, camera);
      };

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      setReady(true);
      raf = requestAnimationFrame(frameFn);

      cleanup = () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        seq?.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  return (
    <div className={`bw-world${ready ? " is-ready" : ""}${USE_SEQ ? " is-real" : ""}`} aria-hidden="true">
      <canvas ref={canvas} />
      <canvas ref={seqCanvas} className="bw-seq" />
    </div>
  );
}
