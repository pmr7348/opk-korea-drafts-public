"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { loadThree } from "./MovingSystem";

/**
 * 도어 3묶음 카드용 3D 도어 — /models/doors-v2/*.glb (블렌더 8종, 프레임·레일 두껍게 다시 만든 버전)
 * slug 가 바뀌면 그 도어 모델로 크로스페이드, open(0~1)에 따라 도어 종류별로 열림.
 * 이전 얇은 버전: /models/doors/ + Door3D.v1.tsx.bak
 */
const MODEL_DIR = "/models/doors-v2";
const FILES: Record<string, string> = {
  "perfect-sliding": "01_perfect_sliding", "2-doors": "02_two_link_sliding", synchro: "03_bi_parting_sliding",
  "hanger-hidden": "04_hanger_hidden", pocket: "05_pocket", folding: "06_folding", pivot: "07_pivot_center", swing: "08_swing",
};
const cache: Record<string, Promise<any>> = {};
const load = (THREE: any, slug: string) =>
  (cache[slug] ||= new Promise((res, rej) => new THREE.GLTFLoader().load(`${MODEL_DIR}/${FILES[slug] ?? FILES["perfect-sliding"]}.glb`, res, undefined, rej)));

// 도어 종류별 열림 동작 (모델 좌표: x 가로, y 세로, z 앞뒤 · 단위 m)
function pose(slug: string, m: any, o: number) {
  const n = (k: string) => m.getObjectByName(k);
  switch (slug) {
    case "perfect-sliding": case "hanger-hidden": n("Leaf").position.x = -0.45 + o * 0.88; break;
    case "2-doors": n("Leaf_2").position.x = -0.45 - o * 0.88; n("Leaf_1").position.x = 0.45 - o * 1.76; break;
    case "synchro": n("Leaf_L").position.x = -0.45 - o * 0.8; n("Leaf_R").position.x = 0.45 + o * 0.8; break;
    case "pocket": n("Leaf").position.x = -o * 0.88; break;
    case "folding": {
      const th = 0.04 + o * 1.3;
      for (let k = 0; k < 4; k++) {
        const L = n(`Leaf_${k + 1}`); if (!L) continue;
        L.position.set(-0.9 + k * 0.45 * Math.cos(th), 0, (k % 2) * 0.45 * Math.sin(th));
        L.rotation.set(0, k % 2 ? th : -th, 0);
      }
      break;
    }
    case "pivot": n("Leaf").rotation.set(0, o * 1.25, 0); break;
    case "swing": n("Leaf").rotation.set(0, -o * 1.35, 0); break;
  }
}

export default function Door3D({ slug, open }: { slug: string; open: number }) {
  const box = useRef<HTMLDivElement>(null);
  const state = useRef({ slug, open });
  state.current.slug = slug; state.current.open = open;

  useEffect(() => {
    const el = box.current!;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = run(el, THREE, state); }).catch(console.error);
    }, { rootMargin: "30% 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, []);

  return <div ref={box} className="absolute inset-0" aria-hidden="true" />;
}

function run(box: HTMLElement, THREE: any, state: { current: { slug: string; open: number } }) {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 h-full w-full";
  box.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe6e3, 0.5));
  // 옆에서 들어오는 빛 — 프레임 옆면·레일 모서리에 명암을 줘서 두께가 읽히게
  const side = new THREE.DirectionalLight(0xffffff, 0.9);
  side.position.set(5, 2.5, 1); scene.add(side);
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(1.2, 5, 4); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6;
  Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 3, bottom: -1, near: 0.5, far: 12 });
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.ShadowMaterial({ opacity: 0.12 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // 모델 인스턴스: { slug, root, mats, fade(0~1), cur(open) }
  type Inst = { slug: string; out: boolean; root: any; mats: any[]; fade: number; cur: number; center: any; size: number };
  const live: Inst[] = [];
  let want = "";
  async function show(slug: string) {
    want = slug;
    const gltf = await load(THREE, slug);
    if (want !== slug || !alive) return;
    const root = gltf.scene.clone(true);
    const mats: any[] = [];
    root.traverse((o: any) => {
      if (!o.isMesh) return;
      o.material = o.material.clone(); o.castShadow = true;
      const glass = o.material.transparent;
      // 유리 색은 모델(v2) 값 그대로 — 반사를 줄여서 배경과 섞이지 않게 / 프레임은 진한 색이 유지되도록
      if (glass) o.material.envMapIntensity = 0.7;
      else if (o.material.name === "Frame_Dark") o.material.envMapIntensity = 0.35;
      // 벽·천장·문틀도 밝은 배경에 묻히지 않게 반사를 낮춤
      else if (o.material.name === "Wall_Paint" || o.material.name === "Pocket_Wall_Paint") o.material.envMapIntensity = 0.3;
      else if (o.material.name === "Rail_Cap") o.material.envMapIntensity = 0.45;
      o.material.transparent = true; o.material.depthWrite = !glass;
      o.material.userData.base = glass ? 0.8 : 1; o.material.opacity = 0;
      mats.push(o.material);
    });
    const hinges = root.getObjectByName("Hinges"); if (slug === "folding" && hinges) hinges.visible = false;
    pose(slug, root, 0);
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root);
    const center = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    scene.add(root);
    live.forEach((l) => (l.out = true));
    live.push({ slug, out: false, root, mats, fade: 0, cur: 0, center, size: Math.max(sz.x * 0.95, sz.y) });
  }

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const look = new THREE.Vector3(0, 1.22, 0), camPos = new THREE.Vector3(1, 1.6, 6);
  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(box); resize();

  let mx = 0, tmx = 0;
  const card = box.closest(".group") || box;
  const onMove = (e: PointerEvent) => { const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; };
  const onLeave = () => { tmx = 0; };
  card.addEventListener("pointermove", onMove as any); card.addEventListener("pointerleave", onLeave);

  let raf = 0, alive = true, visible = true, shown = "";
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
  vis.observe(box);
  const t0 = performance.now();
  function frame() {
    raf = 0; if (!alive || !visible) return;
    const t = (performance.now() - t0) / 1000, s = state.current;
    if (s.slug !== shown) { shown = s.slug; show(s.slug); }
    for (let i = live.length - 1; i >= 0; i--) {
      const l = live[i], on = !l.out;
      l.fade += ((on ? 1 : 0) - l.fade) * (on ? 0.14 : 0.2);
      l.cur += ((on ? s.open : l.cur) - l.cur) * 0.12;
      pose(l.slug, l.root, l.cur);
      l.mats.forEach((m) => (m.opacity = m.userData.base * l.fade));
      if (!on && l.fade < 0.01) { scene.remove(l.root); l.root.traverse((o: any) => o.geometry?.dispose?.()); l.mats.forEach((m) => m.dispose()); live.splice(i, 1); }
    }
    const top = live.filter((l) => !l.out).pop();
    if (top) {
      look.lerp(new THREE.Vector3(top.center.x + 0.05, 1.22, 0), 0.08);
      // 정면보다 비스듬히(3/4 시점) — 문 두께와 레일 옆면이 보이도록
      const dist = 2.4 + top.size * 1.4;
      camPos.lerp(new THREE.Vector3(top.center.x + 2.6, 2.15, dist), 0.08);
    }
    mx += (tmx - mx) * 0.06;
    camera.position.set(camPos.x + Math.sin(t * 0.3) * 0.15 + mx * 1.4, camPos.y, camPos.z);
    camera.lookAt(look);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false; cancelAnimationFrame(raf); vis.disconnect(); ro.disconnect();
    card.removeEventListener("pointermove", onMove as any); card.removeEventListener("pointerleave", onLeave);
    scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    pmrem.dispose(); renderer.dispose(); canvas.remove();
  };
}
