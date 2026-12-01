"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { loadThree } from "@/components/site/three";

/**
 * 11-16: 점 세계 지도 (흰 바탕, 원근) — 같은 저장소 home-polish 브랜치 GlobalNetwork(opk-web/components/GlobalNetwork.tsx)의 지도 부분을 옮김.
 * Natural Earth 50m 육지를 1.5° 격자로 미리 래스터화한 MASK, three.js 점 + 물결, 본사(중산)에서 유럽 · 한국으로 선이 뻗어 나감,
 * 거점마다 세로선 위 이름표. 마우스를 올리면 주변 점이 솟아오르며 연두색으로 출렁임. 화면 밖이면 멈춤 · 「동작 줄이기」면 한 장면.
 */
export const MASK = { step: 1.5, lat0: 80, cols: 240, rows: 93, b64: "AAAAAAAAIP//4f///wcAAPADAIIAAKABAAAAAAAAAAAAAABg/Nwf/////wMAgF8AAAAAAAA4AAAAAAAAAAAAAAAHAOEH/v///w8AAAQAAAAAAAA4AAAAAAAAAAAAAAD4470DAP7//wcAAAAAAIADAPD/DwD8AQAAAAAAAOADQAIAAPj//wEAAAAAAHAAAPz/AwAgAAAAAAAAAOD+87MzAPj//wEAAAAAABjAwf///z/AAQAAAYABAAD+A9P/AOD/PwMEAAAFADDgfv///3//nwOAAPj/x878F4zpB9D//wAAANA/AADn/v////////98A/z///8Hx5/hD/D/BwAAAPz/Z/7//f//////////P+T//////7+Bf/D/AQAAAP6/x/8/////////////GP7//////7/wB+AfAH4AAD9/+P//////////////YPD//////4cAG8AfAAgAwJ////////////////9/APz//////wP0CIAPAAAI+M////////////////8fAPyb/////wHwAwAEAAAA+I/7//////////////ACALAD8P///wHwMwAAAAAAsA////////////9/ADwAAIAC4P///wPgPwAAAABwAFf///////////8fAB4AADAAAP7//z/gfwAAAAAgYMP///////////8PAA8AAAAAAP7////5/wMAAADIQOj///////////8HAAcAgAAAAPz////7/wcAAADs+P////////////+/AAMAAAAAAPj////z/wMAAADC/P////////////+/AAEAAAAAAPj/////BwQAAAAA/v////////////+/AAAAAAAAAOD/////Hx4AAADg//////////////8fAAAAAAAAAOD/////HxAAAACA/////f////////8PAAAAAAAAAOD///+/fwAAAACA//5P/vj///////8PAAAAAAAAAOD/////EwAAAACAn/wH/Pz////////DAAAAAAAAAOD/////AQAAAAD8g/ED8Pj//////3+gAAAAAAAAAOD///9/AAAAAAD8Ieb7/fH//////z8AAAAAAAAAAOD///8/AAAAAAD8AGD+//n/////fxJgAAAAAAAAAMD///8/AAAAAAD8AMf8//H/////fzggAAAAAAAAAID///8fAAAAAAAQfgBo/////////zE4AAAAAAAAAAD///8fAAAAAADwfwBB////////fzAPAAAAAAAAAAD8//8HAAAAAAD4fwAA/////////5ADAAAAAAAAAAD8//8DAAAAAAD8/+OB/////////4AAAAAAAAAAAADo//8DAAAAAAD8/+///////////wEAAAAAAAAAAADg/wECAAAAAAD+//////z//////wEAAAAAAAAAAADQfwACAAAAAID///8///n//////wAAAAAAAAAAAACgfwAUAAAAAMD///9//+H/////fwAAAAAAAAAAAAAAfwAAAAAAAMD///9//jPg////fwEAAAAAAAAAAAAAfgACAAAAAOD//////H/A////PwEAAAAAAAAAAAAAfCAAAAAAAOD//////f+A/+P/AgAAAAAAAAABAAAA/DAwAAAAAOD/////+X8A/8N/AgAAAAAAAAAAAAAA+B1AAwAAAOD/////8T8A/oB/AAEAAAAAAAAAAAAA4B8AAAAAAOD/////8x8AfoB/AAMAAAAAAAAAAAAAAPwAAAAAAOD/////4wcAHgD+AAEAAAAAAAAAAAAAAPgAAAAAAOD//////wAAHAD+AQEAAAAAAAAAAAAAAMAAAAAAAOD/////HwAAHAD0AQwAAAAAAAAAAAAAAIDAAwAAAMD/////nwMAGADgAAIAAAAAAAAAAAAAAADBfgAAAID//////wMAOABAAAAAAAAAAAAAAAAAAADw/wEAAID//////wEAIAAEAAwAAAAAAAAAAAAAAADw/wMAAAD+/////wEAIAAIAAgAAAAAAAAAAAAAAADw/x8AAABM8P///wAAAAAZYAAAAAAAAAAAAAAAAADw/z8AAAAAwP//fwAAAAAaMAAAAAAAAAAAAAAAAADw/z8AAAAAgP//PwAAAAAcfAAAAAAAAAAAAAAAAAD4/38AAAAAwP//HwAAAAAcPicAAAAAAAAAAAAAAAD8//8BAAAAwP//DwAAAAAYPgIBAAAAAAAAAAAAAAD8//8HAAAAwP//BwAAAAA4vgE6AAAAAAAAAAAAAAD8//9/AAAAgP//AwAAAABwEAL8AAAAAAAAAAAAAAD8////AAAAAP//AwAAAABgAADwEQAAAAAAAAAAAAD4////AQAAAP7/AwAAAACADwDwAwAAAAAAAAAAAAD4////AQAAAP7/AwAAAAAAIBFABAAAAAAAAAAAAADw////AAAAAP7/AwAAAAAAAAUADAAAAAAAAAAAAADw//9/AAAAAP7/BwAAAAAAAIABAAAAAAAAAAAAAADg//8/AAAAAP7/BwAAAAAAAIDHAAAAAAAAAAAAAADg//8/AAAAAP//BwEAAAAAANDDAAAAAAAAAAAAAACA//8/AAAAAP//xwEAAAAAAPjHAYAAAAAAAAAAAAAA//8/AAAAAP//4QEAAAAAAP7fAQBAAAAAAAAAAAAA/v8/AAAAAP//4AEAAAAAAP7/AwAAAAAAAAAAAAAA/v8fAAAAAP5/4AAAAAAAgP//ByAAAAAAAAAAAAAA/v8fAAAAAP7/4AAAAAAA8P//DwAAAAAAAAAAAAAA/v8DAAAAAPz/4AAAAAAA8P//HwAAAAAAAAAAAAAA/v8AAAAAAPx/YAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPg/AAAAAAAA8P//PwAAAAAAAAAAAAAA/38AAAAAAPgfAAAAAAAA4P//PwAAAAAAAAAAAAAA/z8AAAAAAPAPAAAAAAAA4P//PwAAAAAAAAAAAAAA/x8AAAAAAPAHAAAAAAAA4A/+PwAAAAAAAAAAAAAA/w8AAAAAAPABAAAAAAAA4AD0HwAAAAAAAAAAAAAA/wMAAAAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAADgDwAAAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAACAAgBwAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAIAAAAAAAAAADAHwAAAAAAAAAAAAAAAAAAAAAABgAEAAAAAAAAAABADwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" };

type Pin = { lat: number; lon: number; label: string; sub: string; h: number; accent?: boolean; dx?: number; mdx?: number };
type MapCfg = { origin: { lat: number; lon: number }; pins: Pin[]; dest: number[][] };

const CFG: MapCfg = {
  origin: { lat: 22.5, lon: 113.4 },
  pins: [
    { lat: 22.5, lon: 113.4, label: "OPK 본사", sub: "중국 광둥 중산", h: 12, accent: true, mdx: -34 },
    { lat: 51.2, lon: 10.4, label: "OPK Europe", sub: "독일 트로이스도르프", h: 9, accent: true },
    { lat: 37.76, lon: 126.78, label: "OPK 코리아", sub: "한국 공급", h: 14, accent: true, mdx: 30 },
  ],
  dest: [[51.2, 10.4], [37.76, 126.78]],
};

const CENTER_LON = 60, SX = 0.5, SZ = 0.55, LAT_C = 15;
const wrap = (lon: number) => ((lon - CENTER_LON + 540) % 360) - 180;
const toX = (lon: number) => wrap(lon) * SX;
const toZ = (lat: number) => -(lat - LAT_C) * SZ;
const wave = (x: number, z: number, t: number) => 1.1 * Math.sin(x * 0.075 + t * 0.55) * Math.cos(z * 0.11 + t * 0.35) + 0.5 * Math.sin((x + z) * 0.05 - t * 0.4);


export default function GlobalMap({ className }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = boxRef.current!;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = run(box, THREE, CFG); }).catch(console.error);
    }, { rootMargin: "50% 0px" });
    io.observe(box);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, []);
  return (
    <div ref={boxRef} className={`gmap${className ? " " + className : ""}`}>
      <canvas className="gmap-cv" aria-hidden="true" />
      <div className="gmap-labels" aria-hidden="true">
        {CFG.pins.map((p) => (
          <div key={p.label} className="gn-label">
            <div className="gmap-tag">
              <b>{p.label}</b>
              <span>{p.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function run(box: HTMLElement, THREE: any, { origin: ORIGIN, pins: PINS, dest: DEST }: MapCfg): () => void {
  const canvas = box.querySelector("canvas") as HTMLCanvasElement;
  const labels = [...box.querySelectorAll<HTMLElement>(".gn-label")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alive = true, raf = 0, visible = true;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 1000);
  const camBase = new THREE.Vector3(0, 40, 118);
  const look = new THREE.Vector3(0, -3, -6);

  // ---- 점 (육지 진하게, 바다 성기고 옅게) ----
  const bin = atob(MASK.b64);
  const isLand = (i: number) => (bin.charCodeAt(i >> 3) >> (i & 7)) & 1;
  const pos: number[] = [], land: number[] = [];
  for (let r = 0; r < MASK.rows; r++) {
    const lat = MASK.lat0 - r * MASK.step;
    for (let c = 0; c < MASK.cols; c++) {
      const lon = -180 + c * MASK.step + MASK.step / 2;
      const L = isLand(r * MASK.cols + c);
      if (!L && (r % 2 || c % 2)) continue;
      pos.push(toX(lon), 0, toZ(lat)); land.push(L);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("land", new THREE.Float32BufferAttribute(land, 1));
  const uni = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uPulse: { value: new THREE.Vector3(toX(ORIGIN.lon), 0, toZ(ORIGIN.lat)) }, uMouse: { value: new THREE.Vector3(0, 0, 0) }, uMStr: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: uni,
    vertexShader: `
      uniform float uTime; uniform float uPx; uniform vec3 uPulse; uniform vec3 uMouse; uniform float uMStr;
      attribute float land; varying float vA; varying float vL; varying float vP; varying float vM;
      float wave(float x, float z, float t){ return 1.1*sin(x*0.075+t*0.55)*cos(z*0.11+t*0.35) + 0.5*sin((x+z)*0.05-t*0.4); }
      void main(){
        vec3 p = position; p.y = wave(p.x, p.z, uTime);
        // 기지에서 퍼져 나가는 잔물결
        float d = distance(p.xz, uPulse.xz); float ring = fract(uTime*0.12) * 110.0;
        vP = smoothstep(6.0, 0.0, abs(d - ring)) * (1.0 - ring/110.0);
        p.y += vP * 0.8;
        // 마우스 주변: 점들이 솟아오르고 동심원 물결이 퍼지며 연두색으로 출렁임
        float dm = distance(p.xz, uMouse.xz);
        float bump = exp(-dm*dm/90.0);
        float rip = sin(dm*0.42 - uTime*5.0) * exp(-dm/16.0);
        vM = clamp(bump + max(rip, 0.0)*0.7, 0.0, 1.0) * uMStr;
        p.y += (bump*3.2 + rip*1.4) * uMStr;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float s = land > 0.5 ? 2.4 : 1.5;
        gl_PointSize = s * uPx * (120.0 / -mv.z) * (1.0 + vP * 0.6 + vM * 0.9);
        float side = 1.0 - smoothstep(62.0, 90.0, abs(p.x));
        float far = smoothstep(-48.0, -24.0, p.z);
        vA = side * far; vL = land;
      }`,
    fragmentShader: `
      varying float vA; varying float vL; varying float vP; varying float vM;
      void main(){
        vec2 c = gl_PointCoord - 0.5; if (dot(c,c) > 0.25) discard;
        vec3 ocean = vec3(0.78,0.80,0.83), ground = vec3(0.47,0.52,0.58), accent = vec3(0.48,0.71,0.28);
        vec3 col = mix(ocean, ground, vL); col = mix(col, accent, max(vP * vL * 0.9, vM));
        float a = max((vL > 0.5 ? 0.85 : 0.45), vM) * vA;
        gl_FragColor = vec4(col, a);
      }`,
  });
  scene.add(new THREE.Points(g, mat));

  // ---- 핀 (세로선 + 머리) ----
  const ground = (lat: number, lon: number, t: number) => { const x = toX(lon), z = toZ(lat); return new THREE.Vector3(x, wave(x, z, t), z); };
  const pinObjs = PINS.map((p) => {
    const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, p.h, 0)]);
    const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: p.accent ? 0x191f28 : 0x8b95a1, transparent: true, opacity: 0.55 }));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: p.accent ? 0x7ab648 : 0x8b95a1 }));
    head.position.y = p.h; line.add(head); scene.add(line);
    return { p, line };
  });

  // ---- 뻗어 나가는 선 ----
  const SEG = 64;
  const arcs = DEST.map(([lat, lon], i) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((SEG + 1) * 3), 3));
    const accent = i === 0;
    const m = new THREE.LineBasicMaterial({ color: accent ? 0x7ab648 : 0x6b7684, transparent: true, opacity: 0 });
    const line = new THREE.Line(geo, m); scene.add(line);
    const head = new THREE.Mesh(new THREE.SphereGeometry(accent ? 0.34 : 0.26, 12, 10), new THREE.MeshBasicMaterial({ color: accent ? 0x7ab648 : 0x4e5968, transparent: true, opacity: 0 }));
    scene.add(head);
    // 간격을 넓혀 동시에 보이는 연결선을 2~3개로 제한
    return { lat, lon, line, geo, m, head, offset: i * 1.5, accent };
  });
  const CYCLE = DEST.length * 1.5, LIFE = 3.2;
  const A = new THREE.Vector3(), B = new THREE.Vector3(), M = new THREE.Vector3(), P = new THREE.Vector3();
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // 좁은 화면은 넓게. 넓은 화면은 지도 전체 폭(가로 화각)이 화면 폭에 들어오도록 세로 화각을 맞춤
    const a = w / h, FIT = 3.0;   // 가로세로비 3.0 에서 세로 화각 26° 일 때의 가로 화각을 기준으로
    camera.fov = a < 1.6 ? 40 : a >= FIT ? 26 : (2 * Math.atan(Math.tan((13 * Math.PI) / 180) * FIT / a) * 180) / Math.PI;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize); resize();

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  // 마우스가 가리키는 바닥(y=0) 위치 → 셰이더 uMouse
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
  const mTarget = new THREE.Vector3(); let mOn = 0;
  const onMove = (e: PointerEvent) => {
    const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5;
    const cr = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - cr.left) / cr.width) * 2 - 1, -((e.clientY - cr.top) / cr.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) { mTarget.copy(hit); mOn = 1; } else mOn = 0;
  };
  const onLeave = () => { mOn = 0; };
  box.addEventListener("pointermove", onMove); box.addEventListener("pointerleave", onLeave);
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }, { threshold: 0 });
  vis.observe(box);

  const tmp = new THREE.Vector3();
  const t0 = performance.now();
  function frame() {
    raf = 0;
    if (!alive || !visible) return;
    const t = reduce ? 4 : (performance.now() - t0) / 1000;
    uni.uTime.value = t;
    uni.uMouse.value.lerp(mTarget, 0.12);
    uni.uMStr.value += (mOn - uni.uMStr.value) * 0.06;
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    camera.position.set(camBase.x + mx * 10, camBase.y - my * 5, camBase.z);
    camera.lookAt(look);

    A.copy(ground(ORIGIN.lat, ORIGIN.lon, t));
    arcs.forEach((a, i) => {
      const k = (((t - a.offset) % CYCLE) + CYCLE) % CYCLE; // 0..CYCLE
      const life = reduce ? (i < 2 ? 1.2 : LIFE + 1) : k;
      if (life > LIFE) { a.m.opacity = 0; a.head.material.opacity = 0; return; }
      B.copy(ground(a.lat, a.lon, t));
      const dist = A.distanceTo(B);
      M.copy(A).add(B).multiplyScalar(0.5); M.y += 2.5 + dist * 0.2;
      const draw = ease(Math.min(1, life / 1.5));
      const arr = a.geo.attributes.position.array as Float32Array;
      const n = Math.max(2, Math.round(draw * SEG));
      for (let s = 0; s <= SEG; s++) {
        const u = (s / SEG) * draw, iu = 1 - u;
        P.set(iu * iu * A.x + 2 * iu * u * M.x + u * u * B.x, iu * iu * A.y + 2 * iu * u * M.y + u * u * B.y, iu * iu * A.z + 2 * iu * u * M.z + u * u * B.z);
        arr[s * 3] = P.x; arr[s * 3 + 1] = P.y; arr[s * 3 + 2] = P.z;
        if (s === SEG) a.head.position.copy(P);
      }
      a.geo.attributes.position.needsUpdate = true; a.geo.setDrawRange(0, n + 1);
      const fade = 1 - Math.max(0, (life - 2.2) / (LIFE - 2.2));
      a.m.opacity = (a.accent ? 0.85 : 0.5) * fade;
      a.head.material.opacity = (life < 1.6 ? 1 : fade) * (a.accent ? 1 : 0.8);
    });

    const w = box.clientWidth, h = box.clientHeight;
    pinObjs.forEach(({ p, line }, i) => {
      line.position.copy(ground(p.lat, p.lon, t));
      tmp.copy(line.position); tmp.y += p.h; tmp.project(camera);
      const el = labels[i];
      el.style.transform = `translate(${((tmp.x + 1) / 2 * w + (p.dx ?? 0) + (w < 600 ? p.mdx ?? 0 : 0)).toFixed(1)}px, ${((1 - tmp.y) / 2 * h - 6).toFixed(1)}px)`;
      el.style.opacity = tmp.z < 1 ? "1" : "0";
    });

    renderer.render(scene, camera);
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false; cancelAnimationFrame(raf); vis.disconnect();
    window.removeEventListener("resize", resize); box.removeEventListener("pointermove", onMove); box.removeEventListener("pointerleave", onLeave);
    scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    renderer.dispose();
  };
}
