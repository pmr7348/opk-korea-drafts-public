"use client";

import { useEffect, useRef } from "react";

/**
 * 물결 화면 — 사진(또는 영상) 위 수면. 마우스가 지나가면 물결이 일고, 그 물결이 사진을 굴절시킨다 (리플 컨셉, 11-03 v2).
 *  · 물결 계산: 작은 격자(가로 ~200칸)에서 2차원 파동식(CPU) → 높이를 텍스처로 올림
 *  · 그리기: WebGL — 높이의 기울기만큼 사진을 비틀고, 기울기 쪽으로 옅은 빛(하이라이트)
 *  · 가만히 있으면 가끔 저절로 한 방울(idle) — 「문이 부드럽게 닫히는 순간」
 *  · src 가 바뀌면 가운데에 큰 물방울 + 새 사진으로 서서히 넘어감
 * 화면에 보일 때만 돈다. WebGL 이 없으면 그냥 사진.
 */
type Props = {
  src: string;
  kind?: "video" | "image";
  className?: string;
  label?: string;
  /** 굴절 세기 */
  strength?: number;
  /** 가만히 있을 때 저절로 떨어지는 물방울 간격(초). 0 = 안 떨어짐 */
  idle?: number;
  /** 마우스 따라 물결 */
  follow?: boolean;
  /** 흑백 정도 0~1 */
  mono?: number;
};

const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const FS = `precision mediump float;
varying vec2 v;
uniform sampler2D img; uniform sampler2D prv; uniform sampler2D hgt;
uniform vec2 sc; uniform vec2 of; uniform vec2 sc2; uniform vec2 of2;
uniform vec2 px; uniform float k; uniform float mix2; uniform float mono;
vec3 tone(vec3 c){ float g = dot(c, vec3(.299,.587,.114)); return mix(c, vec3(g), mono); }
void main(){
  vec2 uv = vec2(v.x, 1. - v.y);
  float hl = texture2D(hgt, uv - vec2(px.x, 0.)).r, hr = texture2D(hgt, uv + vec2(px.x, 0.)).r;
  float hu = texture2D(hgt, uv - vec2(0., px.y)).r, hd = texture2D(hgt, uv + vec2(0., px.y)).r;
  vec2 g = vec2(hr - hl, hd - hu);
  vec2 d = g * k;
  vec3 a = texture2D(img, (uv + d) * sc + of).rgb;
  vec3 b = texture2D(prv, (uv + d) * sc2 + of2).rgb;
  vec3 c = tone(mix(b, a, mix2));
  vec3 n = normalize(vec3(-g * 6., 1.));
  float s = pow(max(0., dot(n, normalize(vec3(-.6, -.8, 1.2)))), 60.) * .55;
  float sh = clamp(-(g.x + g.y) * 3., 0., .25);
  gl_FragColor = vec4(c + s - sh * .35, 1.);
}`;

export default function RippleFeed({ src, kind = "image", className = "", label, strength = 0.06, idle = 3.2, follow = true, mono = 0 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ setSrc: (s: string, k: "video" | "image") => void } | null>(null);
  const opt = useRef({ strength, idle, follow, mono });
  opt.current = { strength, idle, follow, mono };

  // 처음 한 번 — 수면 만들기
  useEffect(() => {
    const el = wrap.current;
    const cv = cvs.current;
    if (!el || !cv) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      el.classList.add("rpf-nogl");
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const mkTex = () => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([236, 235, 230, 255]));
      return t;
    };
    const tImg = mkTex(), tPrv = mkTex(), tH = mkTex();
    gl.uniform1i(U("img"), 0);
    gl.uniform1i(U("prv"), 1);
    gl.uniform1i(U("hgt"), 2);

    // 원본 둘(지금 · 이전) — 바뀔 때 서서히 넘어가기
    type M = { el: HTMLVideoElement | HTMLImageElement; ready: boolean; kind: "video" | "image" };
    const load = (s: string, k: "video" | "image"): M => {
      if (k === "video") {
        const v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous"; v.src = s;
        const m: M = { el: v, ready: false, kind: k };
        v.addEventListener("loadeddata", () => { m.ready = true; if (vis && !reduce) v.play().catch(() => {}); });
        return m;
      }
      const im = new Image();
      im.decoding = "async"; im.crossOrigin = "anonymous"; im.src = s;
      const m: M = { el: im, ready: false, kind: k };
      im.onload = () => { m.ready = true; upImg = true; };
      return m;
    };
    let cur = load(src, kind);
    let prv: M | null = null;
    let fade = 1;
    let upImg = true;
    const dims = (m: M) => (m.el instanceof HTMLVideoElement ? [m.el.videoWidth, m.el.videoHeight] : [m.el.naturalWidth, m.el.naturalHeight]);

    // 물결 격자
    let GW = 0, GH = 0, W = 0, H = 0, dpr = 1;
    let A = new Float32Array(0), B = new Float32Array(0);
    let hb = new Uint8Array(0);
    const resize = () => {
      dpr = Math.min(1.75, window.devicePixelRatio || 1);
      W = el.clientWidth; H = el.clientHeight;
      if (!W || !H) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      GW = Math.max(64, Math.min(220, Math.round(W / 6)));
      GH = Math.max(32, Math.round((GW * H) / W));
      A = new Float32Array(GW * GH); B = new Float32Array(GW * GH);
      hb = new Uint8Array(GW * GH * 4);
      gl.uniform2f(U("px"), 1 / GW, 1 / GH);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const drop = (gx: number, gy: number, r: number, s: number) => {
      const r2 = r * r;
      for (let y = Math.max(1, Math.floor(gy - r)); y < Math.min(GH - 1, gy + r); y++)
        for (let x = Math.max(1, Math.floor(gx - r)); x < Math.min(GW - 1, gx + r); x++) {
          const d2 = (x - gx) ** 2 + (y - gy) ** 2;
          if (d2 < r2) A[y * GW + x] += s * (0.5 + 0.5 * Math.cos((Math.PI * Math.sqrt(d2)) / r));
        }
    };
    let lastMove = 0;
    let lx = -1, ly = -1;
    const onMove = (e: PointerEvent) => {
      if (!opt.current.follow || reduce) return;
      const b = el.getBoundingClientRect();
      const gx = ((e.clientX - b.left) / b.width) * GW, gy = ((e.clientY - b.top) / b.height) * GH;
      const sp = lx < 0 ? 0 : Math.hypot(gx - lx, gy - ly);
      lx = gx; ly = gy;
      drop(gx, gy, 3.2, Math.min(1.2, 0.25 + sp * 0.18));
      lastMove = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      drop(((e.clientX - b.left) / b.width) * GW, ((e.clientY - b.top) / b.height) * GH, 7, 3);
    };
    const onLeave = () => { lx = -1; };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerleave", onLeave);

    const coverUV = (m: M) => {
      const [iw, ih] = dims(m);
      if (!iw || !ih) return [1, 1, 0, 0];
      const ca = W / H, ia = iw / ih;
      // 화면 uv(0~1) → 사진 uv
      if (ia > ca) { const s = ca / ia; return [s, 1, (1 - s) / 2, 0]; }
      const s = ia / ca; return [1, s, 0, (1 - s) / 2];
    };

    let vis = false, raf = 0, nextIdle = 0, t0 = performance.now();
    const loop = (now: number) => {
      raf = vis ? requestAnimationFrame(loop) : 0;
      if (!GW) return;
      const o = opt.current;
      // 저절로 떨어지는 물방울
      if (o.idle > 0 && !reduce && now > nextIdle && now - lastMove > 1500) {
        drop(GW * (0.15 + Math.random() * 0.7), GH * (0.2 + Math.random() * 0.6), 6, 2.2);
        nextIdle = now + o.idle * 1000 * (0.7 + Math.random() * 0.6);
      }
      // 파동 한 걸음 (두 번 — 조금 더 빨리 퍼지게)
      for (let it = 0; it < 2; it++) {
        for (let y = 1; y < GH - 1; y++) {
          const r = y * GW;
          for (let x = 1; x < GW - 1; x++) {
            const i = r + x;
            B[i] = ((A[i - 1] + A[i + 1] + A[i - GW] + A[i + GW]) * 0.5 - B[i]) * 0.975;
          }
        }
        const t = A; A = B; B = t;
      }
      for (let i = 0, j = 0; i < A.length; i++, j += 4) {
        const v = Math.max(0, Math.min(255, 128 + A[i] * 40));
        hb[j] = v; hb[j + 1] = v; hb[j + 2] = v; hb[j + 3] = 255;
      }
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, tH);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GW, GH, 0, gl.RGBA, gl.UNSIGNED_BYTE, hb);
      // 사진 · 영상
      if (cur.ready && (cur.kind === "video" || upImg)) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tImg);
        try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cur.el); } catch {}
        upImg = false;
      }
      if (prv?.ready && prv.kind === "video") {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, tPrv);
        try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, prv.el); } catch {}
      }
      if (cur.ready) fade = Math.min(1, fade + 0.035);
      const c1 = coverUV(cur), c2 = prv ? coverUV(prv) : c1;
      gl.uniform2f(U("sc"), c1[0], c1[1]); gl.uniform2f(U("of"), c1[2], c1[3]);
      gl.uniform2f(U("sc2"), c2[0], c2[1]); gl.uniform2f(U("of2"), c2[2], c2[3]);
      gl.uniform1f(U("k"), o.strength);
      gl.uniform1f(U("mix2"), prv ? fade * fade * (3 - 2 * fade) : 1);
      gl.uniform1f(U("mono"), o.mono);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tImg);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tPrv);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tH);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (prv && fade >= 1) {
        if (prv.el instanceof HTMLVideoElement) { prv.el.pause(); prv.el.removeAttribute("src"); prv.el.load(); }
        prv = null;
      }
      void t0;
    };

    api.current = {
      setSrc: (s, k) => {
        // 지금 그림을 「이전」 칸으로 복사하고 새 원본을 불러 서서히 넘김 + 가운데 큰 물방울
        if (cur.ready) {
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, tPrv);
          try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cur.el); } catch {}
        }
        if (prv?.el instanceof HTMLVideoElement) { prv.el.pause(); prv.el.removeAttribute("src"); prv.el.load(); }
        prv = cur;
        cur = load(s, k);
        fade = 0;
        upImg = true;
        if (!reduce) drop(GW / 2, GH / 2, 14, 6);
      },
    };

    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      for (const m of [cur, prv]) if (m?.el instanceof HTMLVideoElement) { if (vis && !reduce) m.el.play().catch(() => {}); else m.el.pause(); }
      if (vis) {
        if (!reduce) drop(GW * 0.5, GH * 0.55, 9, 3); // 들어올 때 한 방울
        if (!raf) raf = requestAnimationFrame(loop);
      }
    }, { rootMargin: "60px" });
    io.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerleave", onLeave);
      for (const m of [cur, prv]) if (m?.el instanceof HTMLVideoElement) { m.el.pause(); m.el.removeAttribute("src"); m.el.load(); }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      api.current = null;
    };
    // 처음 한 번만 — src 바뀜은 아래 효과에서
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // src 바뀜 → 물결과 함께 넘어가기
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    api.current?.setSrc(src, kind);
  }, [src, kind]);

  return (
    <div ref={wrap} className={`rpf ${className}`} role="img" aria-label={label ?? ""} style={{ ["--rpf-bg" as string]: kind === "image" ? `url(${src})` : undefined }}>
      <canvas ref={cvs} />
    </div>
  );
}
