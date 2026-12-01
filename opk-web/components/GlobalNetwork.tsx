"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import HeadingReveal from "./HeadingReveal";
import { useEffect, useRef, useState } from "react";
import { loadThree } from "./MovingSystem";
import Link from "next/link";
import { Container } from "./ui";
import { SHOW_DRAFT } from "@/content/draft";

/**
 * 홈 'OPK Global' — 점으로 찍힌 세계 지도가 물결처럼 일렁이고,
 * 독일 법인에서 대표 지역으로 선이 뻗어 나가는 연출 (toss.im 데이터 웨이브 느낌).
 * 육지 마스크: Natural Earth 50m 을 1.5° 격자로 미리 래스터화해 둔 값.
 */
export const MASK = { step: 1.5, lat0: 80, cols: 240, rows: 93, b64: "AAAAAAAAIP//4f///wcAAPADAIIAAKABAAAAAAAAAAAAAABg/Nwf/////wMAgF8AAAAAAAA4AAAAAAAAAAAAAAAHAOEH/v///w8AAAQAAAAAAAA4AAAAAAAAAAAAAAD4470DAP7//wcAAAAAAIADAPD/DwD8AQAAAAAAAOADQAIAAPj//wEAAAAAAHAAAPz/AwAgAAAAAAAAAOD+87MzAPj//wEAAAAAABjAwf///z/AAQAAAYABAAD+A9P/AOD/PwMEAAAFADDgfv///3//nwOAAPj/x878F4zpB9D//wAAANA/AADn/v////////98A/z///8Hx5/hD/D/BwAAAPz/Z/7//f//////////P+T//////7+Bf/D/AQAAAP6/x/8/////////////GP7//////7/wB+AfAH4AAD9/+P//////////////YPD//////4cAG8AfAAgAwJ////////////////9/APz//////wP0CIAPAAAI+M////////////////8fAPyb/////wHwAwAEAAAA+I/7//////////////ACALAD8P///wHwMwAAAAAAsA////////////9/ADwAAIAC4P///wPgPwAAAABwAFf///////////8fAB4AADAAAP7//z/gfwAAAAAgYMP///////////8PAA8AAAAAAP7////5/wMAAADIQOj///////////8HAAcAgAAAAPz////7/wcAAADs+P////////////+/AAMAAAAAAPj////z/wMAAADC/P////////////+/AAEAAAAAAPj/////BwQAAAAA/v////////////+/AAAAAAAAAOD/////Hx4AAADg//////////////8fAAAAAAAAAOD/////HxAAAACA/////f////////8PAAAAAAAAAOD///+/fwAAAACA//5P/vj///////8PAAAAAAAAAOD/////EwAAAACAn/wH/Pz////////DAAAAAAAAAOD/////AQAAAAD8g/ED8Pj//////3+gAAAAAAAAAOD///9/AAAAAAD8Ieb7/fH//////z8AAAAAAAAAAOD///8/AAAAAAD8AGD+//n/////fxJgAAAAAAAAAMD///8/AAAAAAD8AMf8//H/////fzggAAAAAAAAAID///8fAAAAAAAQfgBo/////////zE4AAAAAAAAAAD///8fAAAAAADwfwBB////////fzAPAAAAAAAAAAD8//8HAAAAAAD4fwAA/////////5ADAAAAAAAAAAD8//8DAAAAAAD8/+OB/////////4AAAAAAAAAAAADo//8DAAAAAAD8/+///////////wEAAAAAAAAAAADg/wECAAAAAAD+//////z//////wEAAAAAAAAAAADQfwACAAAAAID///8///n//////wAAAAAAAAAAAACgfwAUAAAAAMD///9//+H/////fwAAAAAAAAAAAAAAfwAAAAAAAMD///9//jPg////fwEAAAAAAAAAAAAAfgACAAAAAOD//////H/A////PwEAAAAAAAAAAAAAfCAAAAAAAOD//////f+A/+P/AgAAAAAAAAABAAAA/DAwAAAAAOD/////+X8A/8N/AgAAAAAAAAAAAAAA+B1AAwAAAOD/////8T8A/oB/AAEAAAAAAAAAAAAA4B8AAAAAAOD/////8x8AfoB/AAMAAAAAAAAAAAAAAPwAAAAAAOD/////4wcAHgD+AAEAAAAAAAAAAAAAAPgAAAAAAOD//////wAAHAD+AQEAAAAAAAAAAAAAAMAAAAAAAOD/////HwAAHAD0AQwAAAAAAAAAAAAAAIDAAwAAAMD/////nwMAGADgAAIAAAAAAAAAAAAAAADBfgAAAID//////wMAOABAAAAAAAAAAAAAAAAAAADw/wEAAID//////wEAIAAEAAwAAAAAAAAAAAAAAADw/wMAAAD+/////wEAIAAIAAgAAAAAAAAAAAAAAADw/x8AAABM8P///wAAAAAZYAAAAAAAAAAAAAAAAADw/z8AAAAAwP//fwAAAAAaMAAAAAAAAAAAAAAAAADw/z8AAAAAgP//PwAAAAAcfAAAAAAAAAAAAAAAAAD4/38AAAAAwP//HwAAAAAcPicAAAAAAAAAAAAAAAD8//8BAAAAwP//DwAAAAAYPgIBAAAAAAAAAAAAAAD8//8HAAAAwP//BwAAAAA4vgE6AAAAAAAAAAAAAAD8//9/AAAAgP//AwAAAABwEAL8AAAAAAAAAAAAAAD8////AAAAAP//AwAAAABgAADwEQAAAAAAAAAAAAD4////AQAAAP7/AwAAAACADwDwAwAAAAAAAAAAAAD4////AQAAAP7/AwAAAAAAIBFABAAAAAAAAAAAAADw////AAAAAP7/AwAAAAAAAAUADAAAAAAAAAAAAADw//9/AAAAAP7/BwAAAAAAAIABAAAAAAAAAAAAAADg//8/AAAAAP7/BwAAAAAAAIDHAAAAAAAAAAAAAADg//8/AAAAAP//BwEAAAAAANDDAAAAAAAAAAAAAACA//8/AAAAAP//xwEAAAAAAPjHAYAAAAAAAAAAAAAA//8/AAAAAP//4QEAAAAAAP7fAQBAAAAAAAAAAAAA/v8/AAAAAP//4AEAAAAAAP7/AwAAAAAAAAAAAAAA/v8fAAAAAP5/4AAAAAAAgP//ByAAAAAAAAAAAAAA/v8fAAAAAP7/4AAAAAAA8P//DwAAAAAAAAAAAAAA/v8DAAAAAPz/4AAAAAAA8P//HwAAAAAAAAAAAAAA/v8AAAAAAPx/YAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPg/AAAAAAAA8P//PwAAAAAAAAAAAAAA/38AAAAAAPgfAAAAAAAA4P//PwAAAAAAAAAAAAAA/z8AAAAAAPAPAAAAAAAA4P//PwAAAAAAAAAAAAAA/x8AAAAAAPAHAAAAAAAA4A/+PwAAAAAAAAAAAAAA/w8AAAAAAPABAAAAAAAA4AD0HwAAAAAAAAAAAAAA/wMAAAAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAADgDwAAAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAACAAgBwAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAIAAAAAAAAAADAHwAAAAAAAAAAAAAAAAAAAAAABgAEAAAAAAAAAABADwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" };

type Pin = { lat: number; lon: number; label: string; sub: string; h: number; accent?: boolean; dx?: number };
type MapCfg = { origin: { lat: number; lon: number }; pins: Pin[]; dest: number[][] };
const HOME: MapCfg = {
  origin: { lat: 51.2, lon: 10.4 }, // 독일 법인 OPK Europe
  pins: [
    { lat: 37.76, lon: 126.78, label: "OPK 코리아", sub: "파주 쇼룸", h: 14, accent: true },
    { lat: 51.2, lon: 10.4, label: "OPK Europe", sub: "독일 법인", h: 9, accent: true },
  ],
  // 선이 뻗어 나가는 대표 지점 (150개 국가 · 지역 중 일부를 시각적으로 표현)
  dest: [
    [37.76, 126.78], [40.7, -74], [-23.5, -46.6],
    [25.2, 55.3], [1.35, 103.8], [-33.9, 151.2],
  ],
};
/** 회사 > 글로벌 — 확인된 법인만: 본사(중산) → 유럽 법인 · 한국 법인. 주요 판매 지역은 확인 후 dest 에 추가 */
const COMPANY: MapCfg = {
  origin: { lat: 22.5, lon: 113.4 },
  pins: [
    { lat: 22.5, lon: 113.4, label: "OPK 본사", sub: "중국 중산", h: 12, accent: true },
    { lat: 51.2, lon: 10.4, label: "OPK Europe", sub: "독일 법인", h: 9, accent: true },
    { lat: 37.76, lon: 126.78, label: "OPK 코리아", sub: "본사 한국 법인", h: 14, accent: true },
  ],
  dest: [[51.2, 10.4], [37.76, 126.78]],
};

const CENTER_LON = 60, SX = 0.5, SZ = 0.55, LAT_C = 15;
const wrap = (lon: number) => ((lon - CENTER_LON + 540) % 360) - 180;
const toX = (lon: number) => wrap(lon) * SX;
const toZ = (lat: number) => -(lat - LAT_C) * SZ;
const wave = (x: number, z: number, t: number) => 1.1 * Math.sin(x * 0.075 + t * 0.55) * Math.cos(z * 0.11 + t * 0.35) + 0.5 * Math.sin((x + z) * 0.05 - t * 0.4);

/** 회사 수치 — 출처 미확인 가데이터(content/draft.ts). 출처가 확인되면 SHOW_DRAFT와 무관하게 false로 + 출처 줄 추가 */
const STATS_CHECKING: boolean = !SHOW_DRAFT;
const STATS = [["1996", "OPK 설립"], ["150", "개 국가·지역"], ["70,000", "㎡ 생산 면적"], ["1,000+", "특허"]] as const;
const TITLE_WITH_YEAR = ["1996년부터,", "세계의 문을 움직여 온 OPK"];

function fmt(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}. ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export default function GlobalNetwork({ variant = "home", eyebrow = "OPK Global", title = STATS_CHECKING ? ["세계의 문을", "움직여 온 OPK"] : TITLE_WITH_YEAR, children }: {
  variant?: "home" | "company"; eyebrow?: string; title?: string[]; children?: React.ReactNode;
}) {
  const cfg = variant === "company" ? COMPANY : HOME;
  const boxRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState("");

  useEffect(() => {
    setNow(fmt(new Date()));
    const id = setInterval(() => setNow(fmt(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const box = boxRef.current!;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = run(box, THREE, cfg); }).catch(console.error);
    }, { rootMargin: "50% 0px" });
    io.observe(box);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, [cfg]);

  return (
    <section className="relative overflow-hidden bg-paper-2 pt-24 md:pt-32">
      <Container className="flood-invert relative z-[2] text-center">
        <p className="eyebrow text-mountain">{eyebrow}</p>
        <HeadingReveal className="mt-5 text-[34px] font-semibold leading-[1.22] tracking-[-0.035em] md:text-[52px]" lines={title} />
      </Container>

      {/* 점 지도 */}
      <div ref={boxRef} className="relative z-[2] mt-12 h-[380px] md:mt-20 md:h-[560px]">
        <canvas className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-4 hidden items-center justify-between px-[clamp(20px,8vw,160px)] text-[12px] text-[#a3abb5] md:flex">
          <span className="tabular-nums">{now || " "}</span>
          <span className="flex items-center gap-4">OPK Global Network <span className="h-px w-20 bg-[#c9ced5]" /> <span className="tabular-nums">{variant === "home" ? (STATS_CHECKING ? "" : "150 countries · regions") : "HQ · Europe · Korea"}</span></span>
          <span>{variant === "home" ? "Europe | Korea" : "Zhongshan | Germany | Korea"}</span>
        </div>
        <div className="gn-labels pointer-events-none absolute inset-0" aria-hidden="true">
          {cfg.pins.map((p) => (
            <div key={p.label} className="gn-label absolute left-0 top-0 whitespace-nowrap opacity-0 transition-opacity duration-700" style={{ willChange: "transform" }}>
              <div className={`-translate-x-1/2 -translate-y-full pb-2 text-center text-[12px] leading-tight ${p.accent ? "text-[#191f28]" : "text-[#8b95a1]"}`}>
                <span className="block font-semibold">{p.label}</span>
                <span className="block text-[11px] text-[#8b95a1]">{p.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 하단: 설명 + 숫자 (회사 > 글로벌은 페이지가 직접 채움) */}
      {children ?? <Container className="flood-invert relative z-[2] grid gap-12 pb-24 pt-6 md:pb-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h3 className="text-[24px] font-semibold leading-[1.4] tracking-[-0.03em] md:text-[28px]">자체 생산·R&amp;D 기지와<br />독일 법인 OPK Europe</h3>
          <p className="mt-4 max-w-sm text-[17px] leading-[1.75] text-graphite">두 축을 기반으로 세계 여러 국가·지역에 슬라이딩 하드웨어를 공급합니다.</p>
          <div className="mt-8"><Link href="/company/global" className="flood-btn inline-flex h-14 items-center rounded-[14px] bg-[#191f28]/[0.07] px-7 text-[17px] font-semibold text-[#191f28] transition-colors hover:bg-[#191f28]/[0.12]">OPK 글로벌</Link></div>
        </div>
        {!STATS_CHECKING && <dl className="grid grid-cols-2 gap-y-10 lg:col-span-8 lg:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} className="border-l border-line pl-5 md:pl-6">
              <dt className="text-[15px] text-graphite">{l}</dt>
              <dd className="num mt-3 text-[34px] font-semibold leading-none tracking-[-0.03em] text-ink md:text-[42px]">{n}</dd>
            </div>
          ))}
        </dl>}
      </Container>}
    </section>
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
  const uni = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uPulse: { value: new THREE.Vector3(toX(ORIGIN.lon), 0, toZ(ORIGIN.lat)) } };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: uni,
    vertexShader: `
      uniform float uTime; uniform float uPx; uniform vec3 uPulse;
      attribute float land; varying float vA; varying float vL; varying float vP;
      float wave(float x, float z, float t){ return 1.1*sin(x*0.075+t*0.55)*cos(z*0.11+t*0.35) + 0.5*sin((x+z)*0.05-t*0.4); }
      void main(){
        vec3 p = position; p.y = wave(p.x, p.z, uTime);
        // 기지에서 퍼져 나가는 잔물결
        float d = distance(p.xz, uPulse.xz); float ring = fract(uTime*0.12) * 110.0;
        vP = smoothstep(6.0, 0.0, abs(d - ring)) * (1.0 - ring/110.0);
        p.y += vP * 0.8;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float s = land > 0.5 ? 2.4 : 1.5;
        gl_PointSize = s * uPx * (120.0 / -mv.z) * (1.0 + vP * 0.6);
        float side = 1.0 - smoothstep(62.0, 90.0, abs(p.x));
        float far = smoothstep(-48.0, -24.0, p.z);
        vA = side * far; vL = land;
      }`,
    fragmentShader: `
      varying float vA; varying float vL; varying float vP;
      void main(){
        vec2 c = gl_PointCoord - 0.5; if (dot(c,c) > 0.25) discard;
        vec3 ocean = vec3(0.78,0.80,0.83), ground = vec3(0.47,0.52,0.58), accent = vec3(0.0,0.42,0.29);
        vec3 col = mix(ocean, ground, vL); col = mix(col, accent, vP * vL * 0.9);
        float a = (vL > 0.5 ? 0.85 : 0.45) * vA;
        gl_FragColor = vec4(col, a);
      }`,
  });
  scene.add(new THREE.Points(g, mat));

  // ---- 핀 (세로선 + 머리) ----
  const ground = (lat: number, lon: number, t: number) => { const x = toX(lon), z = toZ(lat); return new THREE.Vector3(x, wave(x, z, t), z); };
  const pinObjs = PINS.map((p) => {
    const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, p.h, 0)]);
    const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: p.accent ? 0x191f28 : 0x8b95a1, transparent: true, opacity: 0.55 }));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: p.accent ? 0x00523c : 0x8b95a1 }));
    head.position.y = p.h; line.add(head); scene.add(line);
    return { p, line };
  });

  // ---- 뻗어 나가는 선 ----
  const SEG = 64;
  const arcs = DEST.map(([lat, lon], i) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((SEG + 1) * 3), 3));
    const accent = i === 0;
    const m = new THREE.LineBasicMaterial({ color: accent ? 0x00523c : 0x6b7684, transparent: true, opacity: 0 });
    const line = new THREE.Line(geo, m); scene.add(line);
    const head = new THREE.Mesh(new THREE.SphereGeometry(accent ? 0.34 : 0.26, 12, 10), new THREE.MeshBasicMaterial({ color: accent ? 0x00523c : 0x4e5968, transparent: true, opacity: 0 }));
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
    camera.fov = w / h < 1.6 ? 40 : 26; // 좁은 화면은 넓게
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize); resize();

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  const onMove = (e: PointerEvent) => { const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5; };
  box.addEventListener("pointermove", onMove);
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }, { threshold: 0 });
  vis.observe(box);

  const tmp = new THREE.Vector3();
  const t0 = performance.now();
  function frame() {
    raf = 0;
    if (!alive || !visible) return;
    const t = reduce ? 4 : (performance.now() - t0) / 1000;
    uni.uTime.value = t;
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
      el.style.transform = `translate(${((tmp.x + 1) / 2 * w + (p.dx ?? 0)).toFixed(1)}px, ${((1 - tmp.y) / 2 * h - 6).toFixed(1)}px)`;
      el.style.opacity = tmp.z < 1 ? "1" : "0";
    });

    renderer.render(scene, camera);
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false; cancelAnimationFrame(raf); vis.disconnect();
    window.removeEventListener("resize", resize); box.removeEventListener("pointermove", onMove);
    scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    renderer.dispose();
  };
}
