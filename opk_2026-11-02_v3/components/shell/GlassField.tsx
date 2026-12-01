"use client";

import { useEffect, useRef } from "react";
import { loadThree } from "@/components/site/three";

/**
 * 공통 배경 — 어두운 공간에 떠다니는 유리 조각(문짝 비율 납작한 판) 수천 개. 화면 고정(fixed), 스크롤하면 천천히 앞으로 날아오고
 * 마우스 쪽으로 살짝 기욺. 판은 InstancedMesh 하나(가벼움), 가장자리는 보라 · 하늘색 빛. 동작 줄이기면 멈춘 한 장면.
 */
export default function GlassField({ sub = false }: { sub?: boolean } = {}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0, alive = true;
    let cleanup = () => {};
    loadThree().then(() => {
      const el = host.current;
      const THREE = window.THREE;
      if (!alive || !el || !THREE) return;
      const W = () => el.clientWidth, H = () => el.clientHeight;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(W(), H());
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x04110a, 18, 70);
      const cam = new THREE.PerspectiveCamera(55, W() / H(), 0.1, 200);
      cam.position.set(0, 0, 26);

      // 판 — 문짝 비율(가로 1 : 세로 1.6) 얇은 상자
      const N = window.innerWidth < 760 ? 1400 : 3200;
      const geo = new THREE.BoxGeometry(1, 1.6, 0.04);
      const mat = new THREE.MeshStandardMaterial({ color: 0xb9c9bd, emissive: 0x0f3a1c, emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.35, transparent: true, opacity: 0.82 });
      const mesh = new THREE.InstancedMesh(geo, mat, N);
      const colors = [new THREE.Color(0xdfe8e0), new THREE.Color(0x8fa598), new THREE.Color(0x5f7a68), new THREE.Color(0xb8c9a8)]; // 이름 없는 수천 개의 문 — 회녹색
      const P: { x: number; y: number; z: number; s: number; rx: number; ry: number; vr: number; dl: number; sx: number; sy: number; sz: number }[] = [];
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
      for (let i = 0; i < N; i++) {
        // 은하처럼 — 대각선 띠에 몰리고 바깥으로 흩어짐
        const t = Math.random() * 2 - 1;
        const spread = Math.pow(Math.random(), 1.6) * 14;
        const a = Math.random() * Math.PI * 2;
        P.push({
          x: t * 34 + Math.cos(a) * spread,
          y: t * -12 + Math.sin(a) * spread * 0.7,
          z: -60 + Math.random() * 80,
          s: Math.random() < 0.04 ? 0.6 + Math.random() * 0.9 : 0.06 + Math.pow(Math.random(), 3) * 0.35,
          rx: Math.random() * 6, ry: Math.random() * 6, vr: (Math.random() - 0.5) * 0.6, dl: Math.pow(Math.random(), 1.2) * 0.9, // 흩어지는 순서(0~0.9, 늦을수록 뒤에)
          ...(() => { const yy = 1 - (2 * (i + 0.5)) / N, rr = Math.sqrt(1 - yy * yy), th = i * 2.39996; return { sx: Math.cos(th) * rr * 7, sy: yy * 7, sz: Math.sin(th) * rr * 7 }; })(), // 처음 모양 — 공(피보나치 구)
        });
        mesh.setColorAt(i, colors[i % colors.length]);
      }
      scene.add(mesh);
      // 찾아낸 문 하나 — 초록 테 + 빛나는 유리. 첫 화면 동안 판 무리 속 작은 하나에서 가운데로 다가와 정면으로 섬, 주변 판은 비켜남
      const one = new THREE.Group();
      const frameM = new THREE.MeshStandardMaterial({ color: 0x2b2e2c, metalness: 0.7, roughness: 0.35 }); // 어두운 알루미늄
      const glassM = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, metalness: 0.1, roughness: 0.05 });
      const bar = (w: number, h: number, x: number, y: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.02), frameM); b.position.set(x, y, 0.01); one.add(b); };
      const T = 0.026; // 테 두께 — 사진 구간 문(3px)과 같게
      bar(1, T, 0, 0.8); bar(1, T, 0, -0.8); bar(T, 1.6, -0.5, 0); bar(T, 1.6, 0.5, 0); bar(T, 1.6, 0, 0); // 두 짝
      bar(T, 0.256, -0.05, 0); bar(T, 0.256, 0.05, 0); // 손잡이
      // 유리 너머 거실 — 사진 구간에서 문틀 안에 비치는 부분과 같은 자리를 잘라 붙임(어둡고 초록빛)
      const tex = new THREE.TextureLoader().load("/media/thumb/home/space.webp");
      const vw = window.innerWidth, vh = window.innerHeight, iw = Math.max(vw, vh * 1.5) * 1.25, ih = iw / 1.5;
      const dw = Math.min(vw * 0.38, vh * 0.46) * 0.36, dh = vh * 0.7 * 0.36; // 이어받는 순간 문 크기(.36)만큼
      tex.repeat.set(dw / iw, dh / ih); tex.offset.set(0.5 - dw / iw / 2, 0.5 - dh / ih / 2 - (vh * 0.02) / ih); // 문 가운데 = 화면 52%
      const glassM2 = new THREE.MeshBasicMaterial({ map: tex, color: 0xb8b8b8, transparent: true, opacity: 0 });
      one.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1.6), glassM2));
      const tint = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.6), glassM); tint.position.z = 0.005; one.add(tint);
      const halo = new THREE.PointLight(0xffffff, 0, 12); halo.position.set(0, 0, 1.2); one.add(halo);
      scene.add(one);
      scene.add(new THREE.AmbientLight(0x7fa58a, 0.7));
      const d1 = new THREE.DirectionalLight(0xffffff, 1.1); d1.position.set(5, 8, 10); scene.add(d1);
      const d2 = new THREE.DirectionalLight(0x40af39, 1.4); d2.position.set(-8, -4, 6); scene.add(d2);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let mx = 0, my = 0, tmx = 0, tmy = 0;
      const onMove = (ev: PointerEvent) => { tmx = ev.clientX / window.innerWidth - 0.5; tmy = ev.clientY / window.innerHeight - 0.5; };
      const onResize = () => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("resize", onResize);
      const t0 = performance.now();
      const draw = () => {
        const t = (performance.now() - t0) / 1000;
        const ta = Math.min(1, t / 1.0), sphA = still ? 0 : Math.PI * ta * ta * (3 - 2 * ta); // 공 회전 — 반 바퀴만(천천히 시작 · 멈춤)
        // 사진 구간 위치 — 찾기 진행(f)을 그 앞까지로 맞추고, 무대가 화면에 고정되면 3D 문은 DOM 문에 넘김
        const ph = document.querySelector<HTMLElement>(".sh-photo");
        const phTop = ph ? ph.getBoundingClientRect().top : 1e9;
        const phAbs = (phTop + window.scrollY) / window.innerHeight;
        const sy = window.scrollY / window.innerHeight; // 스크롤만큼 앞으로
        const f = Math.min(1, sy / Math.max(0.5, phAbs * 0.85)); // 찾기 진행 — 첫 화면 ~ 사진 구간 고정 직전
        const fe = f * f * (3 - 2 * f);
        mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
        for (let i = 0; i < N; i++) {
          const p = P[i];
          let z = p.z + (still ? 0 : t * 0.6) + sy * 6;
          z = ((z + 60) % 80 + 80) % 80 - 60; // 앞을 지나면 뒤로 돌아감
          const push = 1 + fe * 1.6; // 찾을수록 가운데 판들은 바깥으로 비켜남
          // 처음 — 공 모양으로 모여 빙글 돌다가(점점 빨라짐) 제자리로 흩어짐
          // 흩어짐 — 시간(1.5초 뒤) 또는 스크롤 중 앞선 쪽. 그 전에 스크롤하면 스크롤만큼 흩어짐
          const kT = (t - 0.45 - p.dl * 0.5) / 1.4, kS = sy / 0.25 - p.dl * 0.6;
          const k = still || sub ? 1 : Math.min(1, Math.max(0, kT, kS));
          const ke = 1 - Math.pow(1 - k, 4);
          const ang = sphA, ca = Math.cos(ang), sa = Math.sin(ang);
          const bx = p.sx * ca + p.sz * sa, bz = -p.sx * sa + p.sz * ca, by = p.sy;
          const bx2 = bx, by2 = by * Math.cos(0.35) - bz * Math.sin(0.35), bz2 = by * Math.sin(0.35) + bz * Math.cos(0.35);
          v.set(bx2 + (p.x * push - bx2) * ke, by2 + (p.y * push - by2) * ke, bz2 + (z - bz2) * ke);
          const spin = (1 - ke) * 1.2;
          e.set(p.rx + (still ? 0 : t * p.vr) + spin, p.ry + (still ? 0 : t * p.vr * 0.7) + spin * 0.6, 0);
          q.setFromEuler(e);
          const ss = 0.22 + (p.s - 0.22) * ke;
          const pop = still ? 1 : Math.min(1, t / 0.35); // 공이 처음 맺힘
          sc.set(ss * pop, ss * pop, ss * pop);
          m4.compose(v, q, sc);
          mesh.setMatrixAt(i, m4);
        }
        mesh.instanceMatrix.needsUpdate = true;
        // 찾아낸 문 — 무리 속 작은 하나에서 가운데로 다가와 똑바로 섬(지나가지 않음). 사진 무대가 고정되는 순간 DOM 문이 같은 자리에서 이어받아 탁 붙음
        one.visible = !sub && phTop > 1;
        one.position.set(6 * (1 - fe), 2 * (1 - fe) - 0.2 * fe, -30 + fe * 46);
        one.rotation.set(0.5 * (1 - fe), ((still ? 0 : t * 0.4) + 0.6) * (1 - fe), (0.3 + 0.18 - mx * 0.05) * (1 - fe) + (0.18 - mx * 0.05 * (1 - fe)) * fe);
        const os = (0.9 + fe * 0.85) * (still ? 1 : Math.min(1, Math.max(0, (t - 1.6) / 0.6, sy / 0.3 - 0.6)));
        one.scale.set(os, os, os);
        glassM2.opacity = fe; glassM.opacity = 0.3 * (1 - fe) + 0.06;
        cam.position.x = mx * 4 * (1 - fe); cam.position.y = -my * 3 * (1 - fe);
        cam.lookAt(0, 0, 0);
        scene.rotation.z = -0.18 + mx * 0.05 * (1 - fe);
        renderer.render(scene, cam);
        if (!still) raf = requestAnimationFrame(draw);
      };
      draw();
      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        geo.dispose(); mat.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => { alive = false; cleanup(); };
  }, []);
  return <div ref={host} className="sh-field" aria-hidden="true" />;
}
