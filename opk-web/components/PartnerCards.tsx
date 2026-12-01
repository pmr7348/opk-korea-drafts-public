"use client";
import HeadingReveal from "./HeadingReveal";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { loadThree } from "./MovingSystem";
import { MASK } from "./GlobalNetwork";
import { AnimatePresence, motion, useInView, useReducedMotion, useMotionValue, useTransform } from "framer-motion";
import { Container } from "./ui";
import WhyStack from "./WhyStack";

/**
 * 홈 'B2B 파트너' — 바로 위 화사한 도어 카드와 대비되는 어두운 톤 카드 섹션 (toss.im 증권 카드 느낌).
 * 위에는 레일을 타고 미끄러져 들어오는 부품 이름표 + 가운데 한 줄 제목.
 */
const EASE = [0.22, 1, 0.36, 1] as const;

// 레일 위 부품 이름표: 롤러처럼 레일을 타고 미끄러져 와서 소프트클로징처럼 천천히 멈춤
const PARTS = ["상부 레일", "롤러", "댐퍼", "행거박스", "힌지"];
const SOFT_CLOSE = [0.12, 0.9, 0.2, 1] as const; // 빠르게 들어와 끝에서 길게 감속

// 드래그되는 이름표: 레일 위에서 좌우로만 끌리고, 놓으면 소프트클로징처럼 스르륵 감속. 끄는 만큼 롤러가 굴러감
function RailItem({ label, rail }: { label: string; rail: React.RefObject<HTMLDivElement | null> }) {
  const x = useMotionValue(0);
  const spin = useTransform(x, (v) => `rotate(${v * 7.6}deg)`); // 롤러 지름 약 15px → 이동거리만큼 회전
  const roller = <motion.span style={{ transform: spin }} className="relative h-[10px] w-[10px] rounded-full border-2 border-[#4e5968] bg-white"><span className="absolute left-1/2 top-0 h-[3px] w-px -translate-x-1/2 bg-[#4e5968]" /></motion.span>;
  return (
    <motion.div drag="x" dragConstraints={rail} dragElastic={0.08} dragMomentum
      dragTransition={{ power: 0.25, timeConstant: 420, bounceStiffness: 260, bounceDamping: 30 }}
      style={{ x, touchAction: "pan-y" }} whileDrag={{ scale: 1.04 }}
      className="cursor-grab active:cursor-grabbing">
      {/* 롤러 두 개 + 행거 */}
      <div className="flex justify-center gap-[10px]">{roller}{roller}</div>
      <div className="mx-auto h-[12px] w-px bg-[#8b95a1]" />
      <div className="whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-1.5 text-[14px] font-medium text-[#333d4b] shadow-[0_6px_16px_-8px_rgba(0,23,51,.25)] transition-shadow hover:shadow-[0_10px_22px_-10px_rgba(0,23,51,.35)] md:text-[15px]">{label}</div>
    </motion.div>
  );
}

function RailParts() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="relative mx-auto h-[92px] w-full max-w-[680px] select-none overflow-hidden" aria-hidden="true">
      {/* 레일 (알루미늄 단면 느낌) */}
      <div className="absolute inset-x-0 top-5 h-[8px] rounded-full bg-gradient-to-b from-[#eef0f2] via-[#d5d9de] to-[#b9bfc6] shadow-[0_1px_0_rgba(255,255,255,.9)_inset,0_2px_6px_-2px_rgba(0,23,51,.18)]">
        <div className="absolute inset-x-3 top-[3px] h-px bg-[#9aa1a9]/60" />
      </div>
      {PARTS.map((t, i) => (
        <motion.div key={t} className="absolute top-[17px] -translate-x-1/2" style={{ left: `${12 + i * 19}%` }}
          initial={reduce ? false : { x: 720, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : undefined}
          transition={{ x: { duration: 2.1, delay: 0.15 + (PARTS.length - 1 - i) * 0.16, ease: SOFT_CLOSE }, opacity: { duration: 0.4, delay: 0.15 + (PARTS.length - 1 - i) * 0.16 } }}>
          <RailItem label={t} rail={ref} />
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- 카드 안 비주얼 ---------- */
// 하드웨어 공급 카드: 실제 부품 사진 (마우스를 올리면 천천히 확대)
function HardwarePhoto() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/card-hardware.jpg" alt="OPK 슬라이딩 도어 레일 · 롤러 · 댐퍼 하드웨어" loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-door)] group-hover:scale-[1.05]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    </>
  );
}

function SupplyVisual() {
  const rows = [["상부 레일", "출고 가능"], ["롤러(호차)", "출고 가능"], ["소프트클로징 댐퍼", "출고 가능"], ["숨김 힌지", "입고 예정"]];
  return (
    <div className="w-[78%] rounded-[22px] border border-white/10 bg-white/[0.06] p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)] backdrop-blur-xl">
      <p className="text-[12px] text-white/40">부품 재고 확인 중…</p>
      <p className="mt-1 text-[17px] font-semibold text-white">Perfect System 하드웨어</p>
      <ul className="mt-4 flex flex-col gap-2">
        {rows.map(([n, s], i) => (
          <motion.li key={n} className="flex items-center justify-between rounded-[12px] bg-white/[0.05] px-3.5 py-2.5 text-[14px] text-white/85"
            initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: EASE }}>
            {n}
            <span className={`flex items-center gap-1.5 text-[12px] ${s === "출고 가능" ? "text-[#8dd4bd]" : "text-[#f2c46d]"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${s === "출고 가능" ? "bg-[#4ca585]" : "bg-[#f2c46d]"}`} />{s}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

// 시공 지원 카드: 점으로 만든 3D 3연동 도어 — 흩어진 점이 모여 도어가 되고(도어 선택), 레일로 다가가 빛나고(하드웨어 매칭),
// 문이 미끄러져 열리고(시공 교육), 바닥에 완료 링이 퍼짐(현장 지원). 지구본 카드와 같은 점 · 민트 톤
const SUPPORT_STEPS = ["도어 선택", "하드웨어 매칭", "시공 교육", "현장 지원"];
const STEP_MS = 3000;

function SupportVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLDivElement | null)[]>([]);
  const stepRef = useRef(0);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 2 : 0);
  stepRef.current = step;
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % SUPPORT_STEPS.length), STEP_MS);
    return () => clearInterval(id);
  }, [inView, reduce]);
  useEffect(() => {
    const el = box.current!;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = runDoor(el, tags.current, stepRef, THREE); }).catch(() => {});
    }, { rootMargin: "30% 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, []);

  const TAGS = [
    { t: "상부 레일", s: "W2400 · 알루미늄", on: step === 1 },
    { t: "롤러 ×6", s: "저소음 베어링", on: step === 1 },
    { t: "Soft-close", s: "도어별로 다름", on: step === 2 },
    { t: "설치 완료", s: "현장 방문 · 사후 점검", on: step === 3 },
  ];
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col px-6 pb-[92px] pt-6 text-white md:px-7">
      <div className="pointer-events-none absolute left-1/2 top-[48%] aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(76,165,133,.14)_0%,rgba(76,165,133,.04)_45%,transparent_68%)]" />
      <div ref={box} className="absolute inset-0" />
      {TAGS.map((g, i) => (
        <div key={g.t} ref={(el) => { tags.current[i] = el; }} className="pointer-events-none absolute left-0 top-0" style={{ willChange: "transform" }}>
          <div className={`-translate-x-1/2 -translate-y-full pb-2 transition-all duration-500 ${g.on ? "opacity-100" : "translate-y-[-80%] opacity-0"}`}>
            <div className="w-max rounded-[12px] border border-white/10 bg-[#0f2a22]/80 px-3 py-2 backdrop-blur-xl">
              <p className="text-[12.5px] font-semibold text-white">{g.t}</p>
              <p className="mt-0.5 text-[11px] text-white/55">{g.s}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="flex-1" />
      <div className="relative mt-4">
        <div className="relative h-[2px] rounded-full bg-white/10">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-[#8dd4bd]" initial={false} animate={{ width: `${((step + 1) / SUPPORT_STEPS.length) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
        </div>
        <div className="mt-3 flex justify-between text-[13px] md:text-[14px]">
          {SUPPORT_STEPS.map((t, i) => <span key={t} className={`transition-colors duration-500 ${i === step ? "font-semibold text-white" : i < step ? "text-white/55" : "text-white/30"}`}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function runDoor(box: HTMLElement, tagEls: (HTMLDivElement | null)[], stepRef: { current: number }, THREE: any): () => void {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 h-full w-full"; canvas.setAttribute("aria-hidden", "true");
  box.appendChild(canvas);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  const uni = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uAsm: { value: 0 }, uRail: { value: 0 } };

  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  // kind: 0 벽 · 1 문틀 · 2 유리 · 3 레일 · 4 바닥 · 5 롤러
  function cloud(pts: number[][], kinds: number[]) {
    const pos = new Float32Array(pts.length * 3), sc = new Float32Array(pts.length * 3), k = new Float32Array(pts.length), sd = new Float32Array(pts.length);
    pts.forEach((p, i) => {
      pos.set(p, i * 3);
      sc.set([p[0] * 1.4 + rnd(-0.9, 0.9), p[1] * 1.2 + rnd(-0.7, 0.9), p[2] + rnd(0.8, 2.4)], i * 3);
      k[i] = kinds[i]; sd[i] = Math.random();
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("scatter", new THREE.BufferAttribute(sc, 3));
    g.setAttribute("kind", new THREE.BufferAttribute(k, 1));
    g.setAttribute("seed", new THREE.BufferAttribute(sd, 1));
    return new THREE.Points(g, mat);
  }
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: uni,
    vertexShader: `uniform float uTime; uniform float uPx; uniform float uAsm; uniform float uRail;
      attribute vec3 scatter; attribute float kind; attribute float seed; varying float vA; varying vec3 vC;
      void main(){
        float a = clamp(uAsm * 1.6 - seed * 0.6, 0.0, 1.0); a = a * a * (3.0 - 2.0 * a);
        vec3 p = mix(scatter, position, a);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float s = kind < .5 ? 1.6 : kind < 1.5 ? 2.2 : kind < 2.5 ? 1.2 : kind < 3.5 ? 2.4 : kind < 4.5 ? 1.2 : 2.6;
        gl_PointSize = s * uPx * (5.0 / -mv.z);
        float tw = 0.75 + 0.25 * sin(uTime * 2.0 + seed * 30.0);
        float base = kind < .5 ? .3 : kind < 1.5 ? .75 : kind < 2.5 ? .28 : kind < 3.5 ? .55 : kind < 4.5 ? .12 : .8;
        vec3 white = vec3(.86,.93,.9), mint = vec3(.45,.9,.68);
        float hi = (kind > 2.5 && kind < 3.5) || kind > 4.5 ? uRail : 0.0;
        vC = mix(kind > 1.5 && kind < 2.5 ? mint * .8 : white, mint, hi);
        vA = (base + hi * .6) * tw * (0.25 + 0.75 * a);
      }`,
    fragmentShader: `varying float vA; varying vec3 vC; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if (d > .5) discard; gl_FragColor = vec4(vC, vA * smoothstep(.5, .1, d)); }`,
  });

  const root = new THREE.Group(); root.position.y = 0.62; scene.add(root); // 아래 단계 표시와 겹치지 않게 위로
  // 벽 (개구부 제외) + 바닥
  const wall: number[][] = [], wk: number[] = [];
  for (let x = -2.4; x <= 2.4; x += 0.075) for (let y = -1.25; y <= 1.9; y += 0.075) {
    if (x > -1.28 && x < 1.28 && y < 1.32) continue;
    wall.push([x, y, 0]); wk.push(0);
  }
  for (let x = -2.4; x <= 2.4; x += 0.1) for (let z = 0.05; z <= 2.2; z += 0.1) { wall.push([x, -1.25, z]); wk.push(4); }
  root.add(cloud(wall, wk));
  // 상부 레일
  const rail: number[][] = [], rk: number[] = [];
  for (let x = -1.32; x <= 1.32; x += 0.022) for (const [y, z] of [[1.25, 0.08], [1.25, 0.36], [1.36, 0.08], [1.36, 0.36], [1.305, 0.36]]) { rail.push([x, y, z]); rk.push(3); }
  root.add(cloud(rail, rk));
  // 문짝 3장 (각자 움직이도록 따로)
  const PW = 0.86, PH = 2.42;
  const panels = [0.14, 0.22, 0.30].map((z, i) => {
    const pts: number[][] = [], k: number[] = [];
    const edge = (x0: number, y0: number, x1: number, y1: number) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.02); for (let j = 0; j <= n; j++) { pts.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n, 0]); k.push(1); } };
    edge(-PW / 2, -1.2, PW / 2, -1.2); edge(-PW / 2, 1.22, PW / 2, 1.22); edge(-PW / 2, -1.2, -PW / 2, 1.22); edge(PW / 2, -1.2, PW / 2, 1.22);
    edge(-PW / 2 + 0.05, -1.15, -PW / 2 + 0.05, 1.17); edge(PW / 2 - 0.05, -1.15, PW / 2 - 0.05, 1.17);
    if (i === 2) edge(PW / 2 - 0.14, -0.2, PW / 2 - 0.14, 0.35);
    for (let x = -PW / 2 + 0.08; x < PW / 2 - 0.06; x += 0.06) for (let y = -1.12; y < 1.14; y += 0.06) { pts.push([x, y, 0]); k.push(2); }
    for (const rx of [-PW / 2 + 0.12, PW / 2 - 0.12]) for (let t = 0; t < 24; t++) { const a = t / 24 * Math.PI * 2; pts.push([rx + Math.cos(a) * 0.05, 1.27 + Math.sin(a) * 0.05, 0.02]); k.push(5); }
    const p = cloud(pts, k); p.position.z = z; root.add(p);
    return p;
  });
  const CLOSED = [-0.78, 0, 0.78], OPEN = [0.74, 0.8, 0.86];
  const px = [...CLOSED];
  // 완료 링 (바닥)
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 96), new THREE.MeshBasicMaterial({ color: 0x8dd4bd, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0, -1.24, 0.9); root.add(ring);
  const ring2 = ring.clone(); ring2.material = ring.material.clone(); root.add(ring2);

  // 단계별 카메라 [위치, 바라보는 곳]
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const CAM = [[V(2.4, 0.9, 8.6), V(0, 0.1, 0)], [V(1.7, 1.9, 4.4), V(0.35, 1.0, 0.2)], [V(-1.3, 0.6, 7.8), V(0.2, 0.05, 0.1)], [V(0.6, 2.9, 8.8), V(0, 0.2, 0.5)]];
  const cp = CAM[0][0].clone(), ct = CAM[0][1].clone();
  camera.position.copy(cp);

  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(box); resize();
  let mx = 0, tmx = 0, my = 0, tmy = 0;
  const card = box.closest("a") || box;
  const onMove = (e: PointerEvent) => { const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5; };
  const onLeave = () => { tmx = 0; tmy = 0; };
  card.addEventListener("pointermove", onMove as any); card.addEventListener("pointerleave", onLeave);
  let visible = true, raf = 0, alive = true, last = -1, stepT = 0;
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
  vis.observe(box);
  const anchors = [() => V(-0.55, 1.42, 0.22), () => V(px[1] + PW / 2 - 0.12, 1.33, 0.22), () => V(px[0] - PW / 2 + 0.1, 0.4, 0.3), () => V(0, -1.2, 0.9)];
  const tmp = new THREE.Vector3(), t0 = performance.now(); let prev = t0;
  function frame() {
    raf = 0; if (!alive || !visible) return;
    const now = performance.now(), dt = Math.min(0.1, (now - prev) / 1000); prev = now;
    const t = (now - t0) / 1000, step = stepRef.current;
    if (step !== last) { if (step === 0 && last !== -1 && !reduce) uni.uAsm.value = 0; last = step; stepT = 0; }
    stepT += dt;
    uni.uTime.value = t;
    uni.uAsm.value = reduce ? 1 : Math.min(1, uni.uAsm.value + dt / 1.1);
    uni.uRail.value += ((step === 1 ? 1 : step === 2 ? 0.35 : 0) - uni.uRail.value) * 0.06;
    // 문: 시공 교육 단계에서 열리고 끝에서 천천히 감속(소프트클로징)
    panels.forEach((p, i) => { const tg = step === 2 ? OPEN[i] : CLOSED[i]; px[i] += (tg - px[i]) * (step === 2 ? 0.035 : 0.05); p.position.x = px[i]; });
    // 완료 링
    const rOn = step === 3 ? 1 : 0;
    [ring, ring2].forEach((r, k) => { const ph = ((stepT * 0.55 + k * 0.5) % 1); r.scale.setScalar(0.3 + ph * 1.5); r.material.opacity = rOn * (1 - ph) * 0.7; });
    // 카메라
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    const [tp, tt] = CAM[step];
    cp.lerp(tp, 0.035); ct.lerp(tt, 0.035);
    const sway = Math.sin(t * 0.25) * 0.25;
    camera.position.set(cp.x + sway + mx * 0.8, cp.y - my * 0.5, cp.z);
    camera.lookAt(ct);
    // 라벨 위치
    const w = box.clientWidth, h = box.clientHeight;
    tagEls.forEach((el, i) => { if (!el) return; tmp.copy(anchors[i]()).add(root.position).project(camera); el.style.transform = `translate(${((tmp.x + 1) / 2 * w).toFixed(1)}px, ${((1 - tmp.y) / 2 * h).toFixed(1)}px)`; });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => {
    alive = false; cancelAnimationFrame(raf); vis.disconnect(); ro.disconnect();
    card.removeEventListener("pointermove", onMove as any); card.removeEventListener("pointerleave", onLeave);
    scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); mat.dispose(); renderer.dispose(); canvas.remove();
  };
}

// 쇼룸 카드: 점으로 된 3D 지구 — 한국(파주)이 앞을 보며 천천히 흔들리고, 파주에서 세계로 선이 뻗어 나감
const PAJU = { lat: 37.76, lon: 126.78 };
const SR_DEST = [[51.2, 10.4], [22.5, 113.4], [34, -118.2], [-33.9, 151.2], [25.2, 55.3], [1.35, 103.8], [40.7, -74], [35.7, 139.7]];

function ShowroomVisual() {
  const box = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = runGlobe(el, label.current!, THREE); }).catch(() => {});
    }, { rootMargin: "30% 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, []);
  return (
    <>
      {/* 대기 빛 */}
      <div className="absolute left-[40%] top-[74%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(76,165,133,.16)_0%,rgba(76,165,133,.05)_42%,transparent_66%)]" />
      <div ref={box} className="absolute inset-0" />
      <div ref={label} className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-700" style={{ willChange: "transform" }}>
        <div className="-translate-x-1/2 -translate-y-full pb-3">
          <div className="w-max rounded-[16px] border border-white/10 bg-[#0f2a22]/80 px-4 py-3 shadow-[0_12px_30px_-12px_rgba(0,0,0,.8)] backdrop-blur-xl">
            <p className="text-[14px] font-semibold text-white">OPK 파주 쇼룸</p>
            <p className="mt-0.5 text-[12px] text-white/55">경기 파주시 오도로 33</p>
          </div>
        </div>
      </div>
      <span className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/75 backdrop-blur-md">오픈 준비 중</span>
    </>
  );
}

function runGlobe(box: HTMLElement, labelEl: HTMLElement, THREE: any): () => void {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 h-full w-full"; canvas.setAttribute("aria-hidden", "true");
  box.appendChild(canvas);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, 4.1);
  const globe = new THREE.Group(); globe.position.set(-0.38, -0.62, 0); scene.add(globe); // 왼쪽 아래로 걸치게
  const spin = new THREE.Group(); globe.add(spin);

  const vec = (lat: number, lon: number, r = 1) => {
    const phi = ((90 - lat) * Math.PI) / 180, th = ((lon + 180) * Math.PI) / 180;
    return new THREE.Vector3(-Math.sin(phi) * Math.cos(th) * r, Math.cos(phi) * r, Math.sin(phi) * Math.sin(th) * r);
  };
  // 한국이 화면 살짝 왼쪽 위를 보도록 지구 방향 고정
  const kor = vec(PAJU.lat, PAJU.lon);
  // 북쪽이 위를 향한 채로: Y축으로 돌려 한국을 정면에 두고, X축으로 기울여 화면 위쪽(약 24°)에 오게
  const az = Math.atan2(kor.z, kor.x);
  spin.rotation.set(((PAJU.lat - 36) * Math.PI) / 180, az - Math.PI / 2 + 0.32, 0, "XYZ");

  // 점 (육지 진하게, 바다 성기게)
  const bin = atob(MASK.b64);
  const isLand = (i: number) => (bin.charCodeAt(i >> 3) >> (i & 7)) & 1;
  const pos: number[] = [], land: number[] = [];
  for (let r = 0; r < MASK.rows; r++) {
    const lat = MASK.lat0 - r * MASK.step;
    for (let c = 0; c < MASK.cols; c++) {
      const L = isLand(r * MASK.cols + c);
      if (!L && (r % 2 || c % 2)) continue;
      const v = vec(lat, -180 + c * MASK.step + MASK.step / 2);
      pos.push(v.x, v.y, v.z); land.push(L);
    }
  }
  for (let lat = -88; lat < -58; lat += 3) for (let lon = -180; lon < 180; lon += 6) { const v = vec(lat, lon); pos.push(v.x, v.y, v.z); land.push(0); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("land", new THREE.Float32BufferAttribute(land, 1));
  const uni = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uKor: { value: kor.clone() } };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: uni,
    vertexShader: `uniform float uTime; uniform float uPx; uniform vec3 uKor; attribute float land; varying float vA; varying float vL; varying float vP;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec3 n = normalize((modelMatrix * vec4(position, 0.0)).xyz);
        float facing = dot(n, normalize(cameraPosition - wp.xyz));
        float ang = acos(clamp(dot(normalize(position), uKor), -1.0, 1.0));
        float ring = fract(uTime * 0.22) * 1.6;
        vP = smoothstep(0.09, 0.0, abs(ang - ring)) * (1.0 - ring / 1.6) + smoothstep(0.16, 0.0, ang) * 0.8;
        vec4 mv = viewMatrix * wp; gl_Position = projectionMatrix * mv;
        gl_PointSize = (land > 0.5 ? 2.3 : 1.4) * uPx * (4.1 / -mv.z) * (1.0 + vP * 0.5);
        vA = smoothstep(-0.05, 0.4, facing); vL = land;
      }`,
    fragmentShader: `varying float vA; varying float vL; varying float vP;
      void main(){ vec2 c = gl_PointCoord - .5; if (dot(c,c) > .25) discard;
        vec3 col = mix(vec3(.62,.68,.66), vec3(.92,.96,.94), vL); col = mix(col, vec3(.36,.86,.62), clamp(vP,0.,1.) * (0.35 + 0.65 * vL));
        gl_FragColor = vec4(col, (vL > .5 ? .62 : .16) * vA + vP * vA * .35); }`,
  });
  spin.add(new THREE.Points(g, mat));

  // 가장자리 윤곽선
  const rim = new THREE.Mesh(new THREE.SphereGeometry(1.004, 64, 48), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide,
    vertexShader: `varying float vF; void main(){ vec4 wp = modelMatrix * vec4(position,1.); vec3 n = normalize((modelMatrix*vec4(position,0.)).xyz); vF = 1. - abs(dot(n, normalize(cameraPosition - wp.xyz))); gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `varying float vF; void main(){ gl_FragColor = vec4(.45,.85,.65, pow(vF, 3.5) * .45); }`,
  }));
  globe.add(rim);
  // 뒷면을 가리는 어두운 구 (뒤쪽 선이 비치지 않게)
  const occl = new THREE.Mesh(new THREE.SphereGeometry(0.985, 48, 32), new THREE.MeshBasicMaterial({ color: 0x0c0f0f }));
  occl.renderOrder = -1; globe.add(occl); // 먼저 그려서 깊이로 뒷면 점·선을 가림

  // 파주 핀
  const pinBase = kor.clone(), pinTop = kor.clone().multiplyScalar(1.2);
  spin.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([pinBase, pinTop]), new THREE.LineBasicMaterial({ color: 0x8dd4bd, transparent: true, opacity: 0.8 })));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshBasicMaterial({ color: 0x4ca585 }));
  head.position.copy(pinTop); spin.add(head);
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.04, 40), new THREE.MeshBasicMaterial({ color: 0x8dd4bd, transparent: true, side: THREE.DoubleSide }));
  halo.position.copy(kor.clone().multiplyScalar(1.002)); halo.lookAt(kor.clone().multiplyScalar(2)); spin.add(halo);

  // 파주에서 뻗어 나가는 선
  const SEG = 72, CYCLE = SR_DEST.length * 0.7, LIFE = 3.4;
  const arcs = SR_DEST.map(([lat, lon], i) => {
    const b = vec(lat, lon), angle = kor.angleTo(b), h = 0.06 + angle * 0.14;
    const pts: any[] = [];
    for (let s = 0; s <= SEG; s++) {
      const u = s / SEG, w = Math.sin(angle);
      const p = kor.clone().multiplyScalar(Math.sin((1 - u) * angle) / w).add(b.clone().multiplyScalar(Math.sin(u * angle) / w));
      pts.push(p.multiplyScalar(1 + h * Math.sin(Math.PI * u)));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts); geo.setDrawRange(0, 0);
    const m = new THREE.LineBasicMaterial({ color: i < 2 ? 0x8dd4bd : 0xc9d3cf, transparent: true, opacity: 0 });
    const line = new THREE.Line(geo, m); spin.add(line);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), new THREE.MeshBasicMaterial({ color: 0xe8f5ef, transparent: true, opacity: 0 }));
    spin.add(dot);
    return { geo, m, dot, pts, off: i * 0.7 };
  });

  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(box); resize();
  let mx = 0, tmx = 0, my = 0, tmy = 0;
  const card = box.closest("a") || box;
  const onMove = (e: PointerEvent) => { const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5; };
  const onLeave = () => { tmx = 0; tmy = 0; };
  card.addEventListener("pointermove", onMove as any); card.addEventListener("pointerleave", onLeave);
  let visible = true, raf = 0, alive = true;
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
  vis.observe(box);
  const tmp = new THREE.Vector3(), t0 = performance.now();
  function frame() {
    raf = 0; if (!alive || !visible) return;
    const t = reduce ? 2 : (performance.now() - t0) / 1000;
    uni.uTime.value = t;
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    globe.rotation.y = Math.sin(t * 0.18) * 0.32 + mx * 0.5;   // 천천히 흔들림 + 마우스 따라 기울어짐
    globe.rotation.x = Math.sin(t * 0.13) * 0.06 + my * 0.25;
    const hs = 1 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.2)); halo.scale.setScalar(hs); (halo.material as any).opacity = 1.2 - hs * 0.6;
    arcs.forEach((a) => {
      const k = (((t - a.off) % CYCLE) + CYCLE) % CYCLE, life = reduce ? 1.6 : k;
      if (life > LIFE) { a.m.opacity = 0; a.dot.material.opacity = 0; return; }
      const draw = 1 - Math.pow(1 - Math.min(1, life / 1.6), 3), n = Math.max(2, Math.round(draw * SEG));
      a.geo.setDrawRange(0, n + 1); a.dot.position.copy(a.pts[Math.min(SEG, n)]);
      const fade = 1 - Math.max(0, (life - 2.4) / (LIFE - 2.4));
      a.m.opacity = 0.7 * fade; a.dot.material.opacity = fade;
    });
    // 라벨을 핀 머리 위에
    head.updateMatrixWorld(); tmp.setFromMatrixPosition(head.matrixWorld).project(camera);
    labelEl.style.transform = `translate(${((tmp.x + 1) / 2 * box.clientWidth).toFixed(1)}px, ${((1 - tmp.y) / 2 * box.clientHeight - 4).toFixed(1)}px)`;
    labelEl.style.opacity = "1";
    renderer.render(scene, camera);
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => {
    alive = false; cancelAnimationFrame(raf); vis.disconnect(); ro.disconnect();
    card.removeEventListener("pointermove", onMove as any); card.removeEventListener("pointerleave", onLeave);
    scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); renderer.dispose(); canvas.remove();
  };
}

/* ---------- 토스 스타일 패널 (하드웨어 공급 · 시공 지원) ---------- */
// 공통: 검은 카드 가운데 반투명 유리 패널 하나, 패널 안 데이터 한 가지만 살아 움직임. 포인트 색은 민트 하나
const PANEL = "relative w-[78%] rounded-[20px] border border-white/[0.08] bg-[linear-gradient(131deg,rgba(255,255,255,.075)_0%,rgba(255,255,255,.02)_80%)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-30px_rgba(0,0,0,.9)] backdrop-blur-xl md:p-6";
function PanelIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={`${PANEL} ${className}`} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1, ease: EASE }}>{children}</motion.div>
  );
}
// 자리별로 위아래로 굴러가며 바뀌는 숫자
function Roll({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`inline-flex tabular-nums ${className}`} aria-label={value}>
      {value.split("").map((ch, i) => /\d/.test(ch) ? (
        <span key={i} className="relative inline-block h-[1.15em] overflow-hidden leading-[1.15em]" aria-hidden>
          <motion.span className="flex flex-col" initial={false} animate={{ y: `${-Number(ch) * 1.15}em` }} transition={{ type: "spring", stiffness: 140, damping: 20, mass: 0.8 }}>
            {Array.from({ length: 10 }, (_, d) => <span key={d} className="block h-[1.15em]">{d}</span>)}
          </motion.span>
        </span>
      ) : <span key={i} aria-hidden>{ch}</span>)}
    </span>
  );
}
const Val = ({ children }: { children: React.ReactNode }) => <span className="mx-[2px] inline-flex rounded-[6px] bg-white/[0.09] px-1.5 py-[1px] font-semibold text-white">{children}</span>;
function useCycle(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => { if (!inView || reduce) return; const id = setInterval(() => setI((v) => (v + 1) % n), ms); return () => clearInterval(id); }, [inView, reduce, n, ms]);
  return { ref, i };
}

// 하드웨어 공급: 도어 구성이 바뀔 때마다 필요한 부품 수량이 굴러가며 다시 채워짐
const SUPPLY = [
  { type: "2연동", w: "1800", leaf: "2", parts: ["1.8", "4", "2", "2"], total: "10" },
  { type: "3연동", w: "2400", leaf: "3", parts: ["2.4", "6", "2", "3"], total: "13" },
  { type: "4연동", w: "3200", leaf: "4", parts: ["3.2", "8", "4", "4"], total: "19" },
  { type: "양개", w: "2000", leaf: "2", parts: ["2.0", "4", "4", "2"], total: "12" },
];
const PART_NAMES = [["상부 레일", "m"], ["롤러", "개"], ["소프트클로징 댐퍼", "개"], ["하부 가이드", "개"]];
function SupplyPanel() {
  const { ref, i } = useCycle(SUPPLY.length, 2600);
  const c = SUPPLY[i];
  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center pb-10">
      <PanelIn>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1 text-[16px] font-semibold text-white">
            <motion.span key={c.type} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{c.type}</motion.span>
            <svg viewBox="0 0 10 6" className="h-[6px] w-[10px] text-white/50"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            <span className="ml-1">부품 매칭</span>
          </p>
          <span className="relative h-[20px] w-[36px] rounded-full bg-[#4ca585]"><span className="absolute right-[3px] top-[3px] h-[14px] w-[14px] rounded-full bg-white" /></span>
        </div>
        <p className="mt-2 whitespace-nowrap text-[12.5px] text-white/45">폭<Val><Roll value={c.w} /></Val>mm 문짝<Val><Roll value={c.leaf} /></Val>장마다 자동 매칭</p>
        <ul className="mt-5 space-y-2.5">
          {PART_NAMES.map(([n, u], k) => (
            <li key={n} className="flex items-center justify-between text-[13.5px]">
              <span className="text-white/60">{n}</span>
              <span className="font-semibold text-white"><Roll value={c.parts[k]} /> <span className="font-normal text-white/45">{u}</span></span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-end justify-between border-t border-white/[0.07] pt-4">
          <div>
            <p className="text-[12px] text-white/45">매칭된 부품</p>
            <p className="mt-1 text-[28px] font-bold leading-none tracking-[-0.02em] text-white"><Roll value={c.total} />개</p>
          </div>
          <span className="rounded-full border border-[#8dd4bd] px-2.5 py-1 text-[12px] font-medium text-[#8dd4bd]">즉시 출고</span>
        </div>
      </PanelIn>
    </div>
  );
}

// 시공 지원: 진행 문구가 한 글자씩 새 문구로 덮어써짐 (이전 문구는 흐리게 남아 있다가 밀려남)
const SUPPORT_MSG = [
  ["현장 실측을 마쳤어요", "개구부 2400 × 2100"],
  ["3연동 슬라이딩을", "추천해 드려요"],
  ["시공 가이드를", "담당자에게 보냈어요"],
  ["현장 방문 일정이", "확정됐어요"],
];
const SUPPORT_TAG = ["실측", "추천", "교육", "현장"];
function SupportPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);         // 지금 쓰는 문구
  const [n, setN] = useState(reduce ? 99 : 0); // 덮어쓴 글자 수
  const [paused, setPaused] = useState(false);
  const total = SUPPORT_MSG[k][0].length + SUPPORT_MSG[k][1].length;
  useEffect(() => {
    if (!inView || reduce || paused) return;
    const id = setTimeout(() => {
      if (n < total) setN(n + 1);
      else { setK((k + 1) % SUPPORT_MSG.length); setN(0); }
    }, n < total ? 75 : 1500);
    return () => clearTimeout(id);
  }, [inView, reduce, paused, n, total, k]);
  const prev = SUPPORT_MSG[(k + SUPPORT_MSG.length - 1) % SUPPORT_MSG.length];
  const cur = SUPPORT_MSG[k];
  const line = (li: number) => {
    const off = li === 0 ? 0 : cur[0].length;
    const m = Math.max(0, Math.min(cur[li].length, n - off));
    const typing = n < total && n - off >= 0 && n - off <= cur[li].length && (li === 1 || n <= cur[0].length);
    return (
      <p className="min-h-[1.4em] text-[19px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[20px]">
        <span className="text-white">{cur[li].slice(0, m)}</span>
        {typing && <span className="mx-[1px] inline-block h-[0.95em] w-[2px] translate-y-[2px] animate-pulse bg-[#8dd4bd]" />}
        {/* 이전 문구의 남은 글자는 덮어쓰는 동안만 흐리게 보이고, 그 줄을 다 쓰면 사라짐 */}
        {m < cur[li].length && <span className="text-white/25">{prev[li].slice(m)}</span>}
      </p>
    );
  };
  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center pb-10">
      <PanelIn>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-white/45">시공 지원</span>
          <span className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[12px] font-medium text-white/80">
            {SUPPORT_TAG[k]} <span className="text-white/35"><Roll value={String(k + 1)} />/4</span>
          </span>
        </div>
        <div className="mt-6">{line(0)}{line(1)}</div>
        <button type="button" onClick={(e) => { e.preventDefault(); setPaused((v) => !v); }}
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-[12px] bg-white/[0.06] py-3 text-[14px] text-white/70 transition-colors hover:bg-white/[0.1]">
          {paused ? "일시정지됨" : "진행 중"}
          {paused
            ? <svg viewBox="0 0 10 10" className="h-[10px] w-[10px]"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>
            : <span className="flex gap-[3px]"><span className="h-[11px] w-[3px] rounded-sm bg-current" /><span className="h-[11px] w-[3px] rounded-sm bg-current" /></span>}
        </button>
      </PanelIn>
    </div>
  );
}

const CARDS = [
  { key: "supply", href: "/technology#system", title: ["레일부터 힌지까지", "한국에서 바로 공급합니다"], sub: "OPK Perfect System 하드웨어 공급", Visual: SupplyPanel,
    bg: "radial-gradient(90% 60% at 50% 115%, rgba(255,255,255,.16), transparent 62%), #030303" },
  { key: "support", href: "/cases/education", title: ["도어 선택부터 현장까지", "시공을 함께합니다"], sub: "적용 안내 · 시공 교육 · 현장 지원", Visual: SupportPanel,
    bg: "radial-gradient(70% 55% at 15% 105%, rgba(255,255,255,.14), transparent 65%), radial-gradient(60% 40% at 90% 0%, rgba(255,255,255,.05), transparent 70%), #000" },
  { key: "showroom", href: "/showroom", title: ["도어의 움직임을", "직접 확인해 보세요"], sub: "파주 쇼룸 · 오픈 준비 중", Visual: ShowroomVisual,
    bg: "radial-gradient(100% 80% at 30% 30%, #1d2024, #0b0c0e 70%)" },
];

/* ---------- 시공 흐름 3단계: 스크롤하면 캐리지(롤러 2개)가 레일을 따라 굴러가며 단계를 켬 ---------- */
const STEPS = [
  { no: "01", title: "문의", head: "카카오톡이나 전화로\n편하게 물어보세요", desc: "현장 사진과 문 크기만 보내 주세요. 도면이 없어도 괜찮습니다.", tags: ["카카오톡", "전화", "메일"] },
  { no: "02", title: "사양 · 견적", head: "현장에 맞는 하드웨어를\n골라 드려요", desc: "도어 종류와 폭에 맞춰 레일, 롤러, 댐퍼 수량까지 정리해 견적을 보내 드립니다.", tags: ["부품 매칭", "수량 산출"] },
  { no: "03", title: "출고 · 현장 지원", head: "국내 재고로\n바로 출고합니다", desc: "처음 다루는 하드웨어면 시공 방법을 안내하고, 필요하면 현장 지원도 함께합니다.", tags: ["즉시 출고", "시공 안내"] },
];
const STOP = [1 / 6, 3 / 6, 5 / 6]; // 각 단계 정거장 위치(레일 비율)

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function StepFlow() {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);        // 0~1 스크롤 진행
  const reduce = useReducedMotion();
  useEffect(() => {
    let raf = 0, cur = 0;
    const loop = () => {
      const el = box.current;
      if (el) {
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        // 블록 윗변이 화면 80% 지점에 오면 출발 → 화면 35% 지점에 오면 마지막 정거장 도착
        const t = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.45)));
        cur += (t - cur) * 0.12;
        if (Math.abs(t - cur) < 0.0005) cur = t;
        setP((v) => (Math.abs(v - cur) > 0.0004 ? cur : v));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const pos = STOP[0] + (STOP[2] - STOP[0]) * p;             // 캐리지 위치(레일 비율)
  const on = (i: number) => pos >= STOP[i] - 0.004;
  const roller = (
    <span className="relative h-[14px] w-[14px] rounded-full border-2 border-[#333d4b] bg-white" style={{ transform: `rotate(${pos * 2400}deg)` }}>
      <span className="absolute left-1/2 top-0 h-[4px] w-px -translate-x-1/2 bg-[#333d4b]" />
    </span>
  );

  return (
    <div ref={box} className="mx-auto mt-20 max-w-[1080px] md:mt-28">
      {/* 레일 + 캐리지 (데스크톱) */}
      <div className="relative hidden h-[64px] md:block" aria-hidden="true">
        <div className="absolute inset-x-0 top-[26px] h-[10px] rounded-full bg-gradient-to-b from-[#eef0f2] via-[#d5d9de] to-[#b9bfc6] shadow-[0_1px_0_rgba(255,255,255,.9)_inset,0_2px_6px_-2px_rgba(0,23,51,.18)]" />
        {/* 지나온 구간 */}
        <div className="absolute top-[29px] h-[4px] rounded-full bg-[#4ca585]" style={{ left: `${STOP[0] * 100}%`, width: `${(pos - STOP[0]) * 100}%` }} />
        {/* 정거장 */}
        {STOP.map((s, i) => (
          <span key={i} className={`absolute top-[23px] h-4 w-4 -translate-x-1/2 rounded-full border-[3px] transition-colors duration-500 ${on(i) ? "border-[#4ca585] bg-white" : "border-[#c4cad1] bg-white"}`} style={{ left: `${s * 100}%` }} />
        ))}
        {/* 캐리지 */}
        <div className="absolute top-[4px] -translate-x-1/2" style={{ left: `${pos * 100}%` }}>
          <div className="mx-auto h-[10px] w-[46px] rounded-t-[4px] bg-[#333d4b]" />
          <div className="-mt-[2px] flex justify-center gap-[10px]">{roller}{roller}</div>
        </div>
      </div>

      {/* 단계 */}
      <ol className="relative grid gap-12 border-l-2 border-[#e5e8eb] pl-7 md:mt-10 md:grid-cols-3 md:gap-8 md:border-0 md:pl-0">
        {STEPS.map((s, i) => {
          const a = on(i);
          return (
            <li key={s.no} className="relative md:px-4 md:text-center">
              {/* 모바일 세로 레일 점 */}
              <span className={`absolute -left-[37px] top-1 h-4 w-4 rounded-full border-[3px] bg-white transition-colors duration-500 md:hidden ${a ? "border-[#4ca585]" : "border-[#c4cad1]"}`} />
              <div className={`transition-all duration-700 ${a ? "opacity-100" : "opacity-30 md:translate-y-2"}`}>
                <p className="text-[16px] font-semibold text-[#4ca585] md:text-[17px]">{s.no} <span className="text-[#4e5968]">· {s.title}</span></p>
                <p className="mt-3 whitespace-pre-line text-[24px] font-bold leading-[1.4] tracking-[-0.03em] text-ink md:text-[26px]">{s.head}</p>
                <p className="mx-auto mt-4 max-w-[300px] text-[17px] leading-[1.7] text-graphite md:max-w-[320px]">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2 md:justify-center">
                  {s.tags.map((t) => <span key={t} className="rounded-full bg-[#f2f4f6] px-3.5 py-1.5 text-[15px] font-medium text-[#4e5968]">{t}</span>)}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className={`mt-16 flex justify-center transition-all duration-700 md:mt-20 ${on(2) ? "opacity-100" : "translate-y-3 opacity-0"}`}>
        <Link href="/quote" className="flex h-14 items-center gap-2 rounded-[14px] bg-[#191f28] px-8 text-[17px] font-semibold text-white transition-colors hover:bg-[#333d4b]">
          견적 문의 시작하기
          <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </Link>
      </div>
    </div>
  );
}

/* ---------- 줄자 눈금 위의 큰 숫자: 스크롤하면 줄자가 왼쪽부터 재어 나가고, 지나간 숫자가 올라감 ---------- */
const STATS = [
  { to: 1996, from: 1960, unit: "", label: "OPK 설립", desc: "30년 동안 문을 움직이는\n하드웨어만 만들어 왔습니다." },
  { to: 8, from: 0, unit: "종", label: "도어 시스템", desc: "슬라이딩부터 스윙까지,\n여는 방식대로 고르면 됩니다." },
  { to: 1, from: 0, unit: "창구", label: "문의부터 출고까지", desc: "견적, 사양, 시공 안내를\n한곳에서 받으세요." },
];
const MARK = [1 / 6, 3 / 6, 5 / 6];

function CountTo({ to, from, run }: { to: number; from: number; run: boolean }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!run) return;
    let raf = 0; const t0 = performance.now(), D = 1300;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 4);
      setV(Math.round(from + (to - from) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, from]);
  return <>{v}</>;
}

function RulerStats() {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [seen, setSeen] = useState([false, false, false]);
  const reduce = useReducedMotion();
  useEffect(() => {
    let raf = 0, cur = 0;
    const loop = () => {
      const el = box.current;
      if (el) {
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        // 블록 윗변이 화면 85% 지점에서 출발 → 40% 지점에서 끝까지 잼
        const t = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
        cur += (t - cur) * 0.12;
        if (Math.abs(t - cur) < 0.0005) cur = t;
        setP((v) => (Math.abs(v - cur) > 0.0004 ? cur : v));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  const pos = 0.02 + 0.96 * p; // 줄자 끝 위치
  useEffect(() => {
    setSeen((s) => (s.some((v, i) => !v && pos >= MARK[i] - 0.01) ? s.map((v, i) => v || pos >= MARK[i] - 0.01) : s));
  }, [pos]);

  return (
    <div ref={box} className="mx-auto mt-20 max-w-[1080px] md:mt-28">
      {/* 줄자 (데스크톱) */}
      <div className="relative hidden h-[40px] md:block" aria-hidden="true">
        {/* 작은 눈금 10px · 큰 눈금 100px */}
        <div className="absolute inset-x-0 top-0 h-[8px] bg-[repeating-linear-gradient(90deg,#c4cad1_0_1px,transparent_1px_10px)]" />
        <div className="absolute inset-x-0 top-0 h-[16px] bg-[repeating-linear-gradient(90deg,#8b95a1_0_1.5px,transparent_1.5px_100px)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[#c4cad1]" />
        {/* 재어 나간 구간 */}
        <div className="absolute left-0 top-0 h-[3px] rounded-r-full bg-[#4ca585]" style={{ width: `${pos * 100}%` }} />
        <div className="absolute top-0 h-[22px] w-[2px] -translate-x-1/2 bg-[#4ca585]" style={{ left: `${pos * 100}%` }}>
          <span className="absolute -top-[5px] left-1/2 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#4ca585]" />
        </div>
        {/* 숫자 자리 표시 */}
        {MARK.map((m, i) => (
          <span key={i} className={`absolute top-0 h-[40px] w-px -translate-x-1/2 transition-colors duration-500 ${seen[i] ? "bg-[#4ca585]" : "bg-[#d1d6db]"}`} style={{ left: `${m * 100}%` }} />
        ))}
      </div>

      <dl className="grid gap-14 md:mt-6 md:grid-cols-3 md:gap-8">
        {STATS.map((s, i) => (
          <div key={s.label} className={`border-t border-[#e5e8eb] pt-8 text-center transition-all duration-700 md:border-0 md:pt-0 ${seen[i] ? "opacity-100" : "opacity-25 md:translate-y-2"}`}>
            <dd className="text-[64px] font-bold leading-none tracking-[-0.045em] text-ink tabular-nums md:text-[88px]">
              <CountTo to={s.to} from={s.from} run={seen[i]} />
              {s.unit && <span className="ml-1 text-[28px] font-semibold tracking-[-0.03em] text-[#4e5968] md:text-[34px]">{s.unit}</span>}
            </dd>
            <dt className="mt-5 text-[19px] font-semibold text-[#4ca585] md:text-[20px]">{s.label}</dt>
            <p className="mt-3 whitespace-pre-line text-[17px] leading-[1.7] text-graphite">{s.desc}</p>
          </div>
        ))}
      </dl>

      <div className={`mt-16 flex justify-center transition-all duration-700 md:mt-20 ${seen[2] ? "opacity-100" : "translate-y-3 opacity-0"}`}>
        <Link href="/quote" className="flex h-14 items-center gap-2 rounded-[14px] bg-[#191f28] px-8 text-[17px] font-semibold text-white transition-colors hover:bg-[#333d4b]">
          견적 문의 시작하기
          <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </Link>
      </div>
    </div>
  );
}

export default function PartnerCards() {
  return (
    <section className="bg-paper pt-36 md:pt-52">
      <Container>
        <HeadingReveal className="text-center text-[28px] font-semibold leading-[1.35] tracking-[-0.035em] text-ink md:text-[40px]"
          lineClassName="block md:inline-block md:px-[0.13em]" lines={["왜 OPK인가요?", "차이는 보이지 않는 곳에 있습니다"]} />
        <p className="mt-4 text-center text-[16px] text-graphite md:text-[18px]">겉모습은 비슷해도 레일 · 롤러 · 댐퍼가 다릅니다. 일반 저가형 하드웨어와 네 가지를 비교했습니다.</p>
      </Container>

      {/* 왜 OPK인가 — 일반 저가형 vs OPK, 한 장에 한 가지씩 쌓이는 카드 (이전 목록형은 TechCompare, 줄자 숫자는 RulerStats, 시공 흐름은 StepFlow로 남겨 둠) */}
      <WhyStack />
    </section>
  );
}
