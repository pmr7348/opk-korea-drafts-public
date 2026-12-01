"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import HeadingReveal from "./HeadingReveal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navSections } from "@/content/site";
import { loadThree } from "./MovingSystem";

/**
 * 푸터 — 위 섹션이 끝나면 로고 연두색을 파스텔로 낮춘 연녹색 패널이 아래에서 둥근 언덕 모양으로 올라오고,
 * 다 올라오면 곡선이 펴지며 화면을 채움. 배경에는 three.js 입자가 잔잔하게 떠다님.
 * 홈에서는 맨 위에 견적 문의 블록이 함께 나옴 (다른 페이지는 각자 QuoteCTA 사용).
 */

// 잔잔한 입자 + 아주 옅은 물결선
function Particles({ host }: { host: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    const box = host.current; if (!box) return;
    let dispose: (() => void) | null = null, dead = false;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      loadThree().then((THREE) => { if (!dead) dispose = run(box, THREE); }).catch(() => {});
    }, { rootMargin: "30% 0px" });
    io.observe(box);
    return () => { dead = true; io.disconnect(); dispose?.(); };
  }, [host]);
  return null;
}

function run(box: HTMLElement, THREE: any) {
  const canvas = document.createElement("canvas");
  canvas.className = "pointer-events-none absolute inset-0 h-full w-full";
  canvas.setAttribute("aria-hidden", "true");
  box.prepend(canvas);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 400);
  camera.position.set(0, 0, 100);

  // 입자
  const N = 520, pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 260; pos[i * 3 + 1] = (Math.random() - 0.5) * 160; pos[i * 3 + 2] = (Math.random() - 0.5) * 120;
    seed[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  const uni = { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.NormalBlending, uniforms: uni,
    vertexShader: `uniform float uTime; uniform float uPx; attribute float seed; varying float vA;
      void main(){
        vec3 p = position;
        p.y += mod(uTime * (1.2 + seed * 2.0) + seed * 160.0, 160.0) - 80.0;
        p.x += sin(uTime * 0.2 + seed * 6.28) * 4.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.6 + seed * 3.2) * uPx * (100.0 / -mv.z);
        vA = (0.25 + 0.75 * fract(seed * 7.13)) * (0.6 + 0.4 * sin(uTime * (0.6 + seed) + seed * 20.0));
      }`,
    fragmentShader: `varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if(d > .5) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, vA * smoothstep(.5, .0, d) * .85); }`,
  });
  scene.add(new THREE.Points(g, mat));

  // 옅은 물결선 몇 줄
  const lines: any[] = [];
  for (let k = 0; k < 5; k++) {
    const geo = new THREE.BufferGeometry(); const arr = new Float32Array(121 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 + k * 0.08 }));
    scene.add(l); lines.push({ l, arr, k });
  }

  function resize() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(box); resize();
  let visible = true, raf = 0, alive = true;
  const vis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
  vis.observe(box);
  const t0 = performance.now();
  function frame() {
    raf = 0; if (!alive || !visible) return;
    if (box.dataset.on !== "1") { raf = requestAnimationFrame(frame); return; } // 차오르기 전에는 그리지 않음
    const t = reduce ? 3 : (performance.now() - t0) / 1000;
    uni.uTime.value = t;
    lines.forEach(({ l, arr, k }) => {
      for (let i = 0; i <= 120; i++) {
        const x = -140 + i * (280 / 120);
        arr[i * 3] = x; arr[i * 3 + 1] = -20 - k * 9 + Math.sin(x * 0.03 + t * 0.25 + k) * 6 + Math.sin(x * 0.011 - t * 0.15) * 8; arr[i * 3 + 2] = -10 - k * 6;
      }
      l.geometry.attributes.position.needsUpdate = true;
    });
    renderer.render(scene, camera);
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => { alive = false; cancelAnimationFrame(raf); vis.disconnect(); ro.disconnect(); scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); renderer.dispose(); canvas.remove(); };
}

// 차오르기: 푸터가 화면 위쪽까지 거의 올라왔을 때 RANGE px 동안 화면 뒤 고정 배경이 아래에서 위로 덮음
// 다 덮이는 순간 푸터 윗변이 화면 위쪽 END_AT 지점에 오도록 → 위 섹션이 아니라 견적 문의가 주인공이 됨
const END_AT = 0.2, RANGE = 220, FEATHER = 90, R = 900;

export default function Footer() {
  const path = usePathname();
  const home = path === "/"; // 견적 문의 블록을 보여 줄 페이지 (서브페이지는 각자 상담 배너 사용)
  const ref = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = ref.current!, el = layer.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, raf = 0;
    const target = () => {
      const top = footer.getBoundingClientRect().top, vh = window.innerHeight;
      const start = vh * (1 - END_AT) - RANGE;            // 시작 시점(푸터가 화면에 들어온 거리)
      return Math.min(1, Math.max(0, (vh - top - start) / RANGE));
    };
    const paint = (p: number) => {
      const vw = window.innerWidth, vh = window.innerHeight;
      const rx = vw * (0.97 + 0.63 * p);                    // 올라갈수록 평평해짐
      const half = vw / 2, sag = R * (1 - Math.sqrt(Math.max(0, 1 - (half / rx) ** 2)));
      const edge = (vh + FEATHER) + (-(sag + FEATHER + 20) - (vh + FEATHER)) * p; // 가운데 경계 y
      const cy = edge + R, f = (1 - FEATHER / R) * 100;
      const m = `radial-gradient(${rx.toFixed(0)}px ${R}px at 50% ${cy.toFixed(1)}px, #000 ${f.toFixed(2)}%, transparent 100%), linear-gradient(#000, #000) 0 ${cy.toFixed(1)}px / 100% 100% no-repeat`;
      el.style.setProperty("-webkit-mask", m); el.style.setProperty("mask", m);
      el.style.visibility = p > 0.0005 ? "visible" : "hidden";
      el.dataset.on = p > 0.0005 ? "1" : "0";
      // 경계가 지나간 위쪽 섹션 글자만 흰색으로
      document.querySelectorAll<HTMLElement>(".flood-invert, .flood-reveal").forEach((t) => {
        const r = t.getBoundingClientRect();
        t.toggleAttribute("data-flooded", p > 0.0005 && r.top + Math.min(r.height, 160) * 0.5 > edge + FEATHER * 0.3);
      });
    };
    const loop = () => {
      const t = target();
      cur += (t - cur) * (reduce ? 1 : 0.22);
      if (Math.abs(t - cur) < 0.0005) cur = t;
      paint(cur);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); document.querySelectorAll(".flood-invert, .flood-reveal").forEach((t) => t.removeAttribute("data-flooded")); };
  }, []);

  return (
    <footer ref={ref} className="relative bg-[#f5f6f7] text-[#23301a]">
      {/* 화면 뒤 고정 배경 (그라데이션 + 입자) — 마스크로 아래에서부터 드러남 */}
      <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]" style={{ visibility: "hidden",
        background: "radial-gradient(70% 60% at 50% 0%, rgba(255,255,255,0.55) 0%, transparent 75%), radial-gradient(55% 50% at 88% 70%, rgba(141,212,189,0.35) 0%, transparent 70%), linear-gradient(180deg, #eaf3e0 0%, #dcebcd 50%, #cde2bb 100%)" }} />
      <Particles host={layer} />

      <div className="relative z-[2]">
      <div className="container-x relative">
        {/* 견적 문의 (홈) */}
        {home && (
          <div className="flood-reveal flex flex-col gap-10 pb-24 pt-32 md:flex-row md:items-end md:justify-between md:pt-44">
            <div>
              <p className="eyebrow !text-[#5f8f3e]">Quote</p>
              <HeadingReveal className="mt-5 text-[34px] font-semibold leading-[1.22] tracking-[-0.035em] md:text-[52px]" lines={["현장에 맞는 견적을", "받아 보세요"]} />
              <p className="mt-6 max-w-md text-[17px] leading-[1.75] text-[#23301a]/75 md:text-[18px]">현장 정보만 남겨 주시면 담당자가 사양과 견적을 보내 드립니다. 메일, 전화, 카카오톡 모두 가능합니다.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote" className="flex h-14 items-center rounded-[14px] bg-[#3f6b2a] px-7 text-[17px] font-semibold !text-white transition-colors hover:bg-[#355a23]">견적 문의</Link>
              <Link href="/resources?type=catalog" className="flex h-14 items-center rounded-[14px] bg-white/60 px-7 text-[17px] font-semibold text-[#23301a] backdrop-blur-md transition-colors hover:bg-white/85">카탈로그 받기</Link>
            </div>
          </div>
        )}

        {/* 슬로건 + 메뉴 */}
        <div className={`flood-reveal grid gap-14 border-t border-[#23301a]/10 pb-16 pt-16 lg:grid-cols-12 ${home ? "" : "mt-28 md:mt-36"}`}>
          <div className="lg:col-span-4">
            <p className="text-[24px] font-semibold leading-[1.45] tracking-[-0.03em] md:text-[28px]">문을 움직이는 하드웨어,<br />한국에서 바로 공급합니다.</p>
            <Link href="/company/brands/opk-de" className="mt-6 inline-flex items-center gap-2 text-[15px] text-[#23301a]/70 transition-colors hover:text-[#23301a]">
              OPK의 브랜드, OPK DE 보기
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {navSections.map((s) => (
              <div key={s.id}>
                <p className="text-[14px] text-[#23301a]/50">{s.title}</p>
                <ul className="mt-5 space-y-3">
                  {s.pages.filter((p) => !p.level && !p.soon).slice(0, 6).map((p) => (
                    <li key={p.id}><Link href={p.path} className="text-[15px] font-medium text-[#23301a]/85 transition-colors hover:text-[#23301a]">{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 회사 정보 */}
        <div className="flood-reveal flex flex-col gap-6 pb-10 text-[13px] leading-[1.8] text-[#23301a]/50 lg:flex-row lg:justify-between">
          <p>OPK 코리아 · 사업자 정보와 대표 연락처는 법인 설립 후 안내합니다<br />파주 쇼룸: 경기 파주시 오도로 33 · 영상·이미지: OPK Europe 및 OPK 본사</p>
          <div className="flex flex-wrap gap-5 text-[#23301a]/70">
            <Link href="/privacy" className="font-semibold hover:text-[#23301a]">개인정보처리방침</Link>
            <Link href="/terms" className="hover:text-[#23301a]">이용약관</Link>
            <Link href="/company/opk-korea#location" className="hover:text-[#23301a]">오시는 길</Link>
          </div>
        </div>

        {/* 큰 워드마크 */}
        <p className="flood-reveal pointer-events-none select-none whitespace-nowrap text-[clamp(40px,12.4vw,230px)] font-semibold leading-[0.85] tracking-[-0.05em] text-white/70" aria-hidden="true">
          Perfect System
        </p>
        <p className="flood-reveal pb-10 pt-6 text-[13px] text-[#23301a]/45">© OPK KOREA. All rights reserved.</p>
      </div>
      </div>
    </footer>
  );
}
