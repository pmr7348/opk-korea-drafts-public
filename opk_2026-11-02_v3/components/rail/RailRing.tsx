"use client";

import { useEffect, useRef } from "react";
import { loadThree } from "@/components/site/three";

/**
 * 홈 첫 화면 고리 — 카메라가 큰 고리 「안쪽」(한쪽 벽 가까이)에 있고, 고리 안쪽 면에 공간 사진이 틈을 두고 둘러 붙어 있음.
 *  구간을 내리는 동안 고리가 아래(웃는 입 모양 띠) → 눈높이(화면을 가로지르는 띠, 옆을 지나는 카드는 크게 · 먼 벽은 작게) → 위(찡그린 입 모양)로 지나감.
 *  고리는 그동안 천천히 돎. 큰 글자 두 줄(장면 안 판, 고리 안)은 서로 반대로 미끄러지고, 앞을 지나는 카드에 가리고 먼 벽 카드 위에 보임.
 *  고리 위 · 아래 둘레 가는 선. 동작 줄이기면 가운데 장면에 멈춤
 */
export default function RailRing({ images }: { images: string[] }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0, alive = true;
    let cleanup = () => {};
    loadThree().then(() => {
      const el = host.current;
      const THREE = window.THREE;
      if (!alive || !el || !THREE) return;
      const sec = el.closest<HTMLElement>("[data-rl-ring]");
      const W = () => el.clientWidth, H = () => el.clientHeight;
      const nxt = sec?.nextElementSibling as HTMLElement | null;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      renderer.setSize(W(), H());
      renderer.outputEncoding = THREE.sRGBEncoding;
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(50, W() / H(), 0.1, 200);
      cam.position.set(0, 0, 0);
      cam.lookAt(0, 0, -1);
      const TZ = -11; // 큰 글자 판 깊이 — 레일 가까운 쪽보다 뒤, 먼 쪽보다 앞

      // 레일 — 화면에 고정된 비스듬한 나선(가는 선 두 줄 = 카드 위 · 아래 레일). 카드 행렬이 이 레일을 타고 아래에서 위로 달려 올라감
      const R = 8;
      const TURN = Math.PI * 2;
      const PITCH = 6.2; // 한 바퀴에 오르는 높이
            const S0 = -Math.PI * 2.15, S1 = Math.PI * 2.15; // 레일 양 끝 — 시작은 화면 아래 앞쪽, 끝은 화면 위 앞쪽(둘 다 화면 밖에서 들어오고 나감)
      const hel = new THREE.Group();
      hel.position.set(0, 0, -14.5);
      hel.rotation.set(0.05, 0, 0); // 가상의 기둥 — 수직(띠의 기울기는 나선 자체에서)
      scene.add(hel);
      const disposables: { dispose: () => void }[] = [];

      // 흰 천 — 카드 행렬이 위로 빠져나간 뒤, 평평한 네모 천이 펄럭이며 떨어져 숨은 기둥 머리에 닿고
      //  머리 밖으로 나간 부분이 차례로 흘러내려 기둥을 감쌈(둥근 탁자에 식탁보를 덮듯 — 남는 천은 주름, 네 귀퉁이는 길게)
      const PR = R * 0.5; // 기둥 반지름(레일 안쪽)
      const TOP = -0.6; // 기둥 머리 높이(레일 기준)
      const HALF = 12; // 천 반 너비 — 머리 밖으로 흘러내리는 길이 = 거리 - PR
      const NG = 120;
      const clothG = new THREE.BufferGeometry();
      const cPos = new Float32Array((NG + 1) * (NG + 1) * 3);
      const cBase: { d: number; ph: number; x: number; z: number }[] = [];
      const idx: number[] = [];
      for (let j = 0; j <= NG; j++) {
        for (let i = 0; i <= NG; i++) {
          const x = (i / NG) * 2 - 1, z = (j / NG) * 2 - 1;
          cBase.push({ d: Math.hypot(x, z) * HALF, ph: Math.atan2(z, x), x: x * HALF, z: z * HALF });
          if (j < NG && i < NG) {
            const q0 = j * (NG + 1) + i, q1 = q0 + NG + 1;
            idx.push(q0, q1, q0 + 1, q1, q1 + 1, q0 + 1);
          }
        }
      }
      clothG.setAttribute("position", new THREE.BufferAttribute(cPos, 3));
      clothG.setIndex(idx);
      disposables.push(clothG);
      const clothM = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.92, metalness: 0, side: THREE.DoubleSide });
      disposables.push(clothM);
      const cloth = new THREE.Mesh(clothG, clothM);
      cloth.visible = false;
      cloth.frustumCulled = false; // 모양이 매 장면 바뀌므로 「화면 밖이면 안 그림」 판단을 끔
      hel.add(cloth);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x7d807b, 0.55));
      const sun = new THREE.DirectionalLight(0xffffff, 1.25);
      sun.position.set(-12, 9, 4); // 옆 위에서 — 주름이 보이게
      scene.add(sun);
      const wheelG = new THREE.Group(); // 눕힌 바퀴(축 = 위아래) — 돌기는 이 판이 y축으로
      wheelG.position.set(0, TOP - 1.3, 0); // 윗면이 천 밑(기둥 머리 아래)에 숨게
      wheelG.visible = false;
      hel.add(wheelG);
      {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
        disposables.push(env);
        const STEEL = new THREE.MeshStandardMaterial({ color: new THREE.Color("#c4c8cd").convertSRGBToLinear(), metalness: 0.85, roughness: 0.28, envMap: env });
        const TIRE = new THREE.MeshStandardMaterial({ color: new THREE.Color("#7ab648").convertSRGBToLinear(), roughness: 0.55, envMap: env, envMapIntensity: 0.6 });
        disposables.push(STEEL, TIRE);
        new THREE.GLTFLoader().load("/models/opk/moving/wheel.gltf.json", (gl: { scene: any }) => { // eslint-disable-line @typescript-eslint/no-explicit-any
          if (!alive) return;
          const w = gl.scene;
          w.traverse((o: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
            if (!o.isMesh) return;
            o.material = /Tire/i.test(o.name) ? TIRE : STEEL;
            disposables.push(o.geometry);
          });
          w.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(w);
          const ctr = box.getCenter(new THREE.Vector3());
          const sc = (PR * 1.8) / Math.max(...box.getSize(new THREE.Vector3()).toArray()); // 기둥 머리 지름의 90%
          w.scale.setScalar(sc);
          w.position.copy(ctr).multiplyScalar(-sc);
          const lay = new THREE.Group();
          lay.rotation.x = -Math.PI / 2; // 바퀴 축(z) → 위아래
          lay.add(w);
          wheelG.add(lay);
        });
      }
      // 다음 섹션(검정)으로 — 바퀴 가운데에서 검은 원이 열리고 카메라가 그 안으로 내려가 화면을 채움
      //  허브(깡통) 자리를 시계 방향으로 검게 채운 뒤(uA = 채운 각도), 그 원이 그대로 커져 화면을 덮음
      const holeM = new THREE.ShaderMaterial({
        uniforms: { uA: { value: 0 } },
        vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform float uA; varying vec2 vP; void main(){ float a = atan(vP.x, vP.y); if (a < 0.0) a += 6.2831853; if (a > uA) discard; gl_FragColor = vec4(0.043, 0.047, 0.043, 1.0); }",
        depthTest: false,
      });
      const holeG = new THREE.CircleGeometry(1, 96);
      disposables.push(holeM, holeG);
      const hole = new THREE.Mesh(holeG, holeM);
      hole.rotation.x = -Math.PI / 2;
      hole.position.set(0, TOP + 0.9, 0);
      hole.renderOrder = 10;
      hole.visible = false;
      hel.add(hole);
      const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
      const shapeCloth = (c: number, t: number, sl = 0) => {
        // 0 ~ 0.32: 평평한 천이 펄럭이며 떨어짐 · 0.32 ~ 1: 머리에 닿은 뒤 가장자리가 차례로 흘러내림(hang = 흘러내린 길이)
        const fall = smooth(c / 0.32);
        const lift = (1 - fall) * 13; // 머리 위 높이
        const hang = Math.pow(smooth((c - 0.3) / 0.7), 0.8) * (HALF * 1.45);
        const flutter = 0.12 + (1 - smooth((c - 0.25) / 0.75)) * 0.9; // 떨어질 땐 크게, 덮이면 잔잔
        for (let n = 0; n < cBase.length; n++) {
          const b = cBase[n];
          const wave = Math.sin(b.x * 0.55 + t * 2.3) * Math.cos(b.z * 0.5 - t * 1.7) * flutter;
          let x: number, y: number, z: number;
          if (b.d <= PR) {
            // 기둥 머리 위 — 살짝 둥글게
            const dome = 0.9 * (1 - (b.d / PR) * (b.d / PR));
            x = b.x;
            z = b.z;
            y = TOP + dome + lift + wave * (1 - fall) * 0.6;
          } else {
            const e = b.d - PR; // 머리 밖으로 나간 길이
            const down = Math.min(e, hang); // 그중 흘러내린 길이
            const rest = e - down; // 아직 바깥으로 펼쳐진 길이
            // 흘러내린 부분 — 기둥 둘레 + 남는 천은 주름(바깥으로 갈수록 깊게)
            const extra = Math.min(1, down / 3) * Math.min(1.6, e / PR);
            const fold = (Math.sin(b.ph * 8 + 0.4) * 0.55 + Math.sin(b.ph * 15 + 1.3) * 0.25 + Math.sin(b.ph * 4 + 2.1) * 0.3) * extra * 0.9;
            const rr = PR + 0.12 + Math.max(0, fold) * 0.9 + fold * 0.35 + rest * (0.85 + 0.15 * Math.cos(b.ph * 4));
            const sag = rest * rest * 0.035 * (1 - fall * 0.2); // 펼쳐진 부분은 끝으로 갈수록 처짐
            x = Math.cos(b.ph) * rr;
            z = Math.sin(b.ph) * rr;
            y = TOP - down - sag + lift + wave * (0.25 + Math.min(1, rest / 4));
          }
          if (sl > 0) {
            const lag = (HALF - b.x) / (2 * HALF); // 0 오른쪽 끝 → 1 왼쪽 끝
            const k = smooth(sl * 1.6 - lag * 0.6);
            x += k * k * 40;
            y += (TOP + 0.6 - y) * Math.min(1, k * 2.2); // 끌려가며 기둥에서 벗겨져 납작해짐
          }
          cPos[n * 3] = x;
          cPos[n * 3 + 1] = y;
          cPos[n * 3 + 2] = z;
        }
        clothG.attributes.position.needsUpdate = true;
        clothG.computeVertexNormals();
      };
      const imgs = images.slice(0, 11);
      const N = imgs.length;
      const step = (TURN * 0.82) / N; // 행렬 길이 = 한 바퀴의 82%
      const th = step * 0.94; // 카드 사이 좁은 틈
      const ch = (R * th) / 1.5;
      const slope = PITCH / TURN; // 각도 1 라디안당 오르는 높이
      const HAND = -1; // 감는 방향 — 왼쪽 아래 → 오른쪽 위(S자)
      const loader = new THREE.TextureLoader();
      const cardMats: { opacity: number }[] = [];
      const cards: { position: { y: number }; rotation: { y: number }; visible: boolean }[] = [];
      imgs.forEach((src) => {
        const g = new THREE.CylinderGeometry(R, R, ch, 24, 1, true, -th / 2, th);
        // 레일 기울기만큼 비스듬히
        const pa = g.attributes.position;
        for (let k = 0; k < pa.count; k++) pa.setY(k, pa.getY(k) + Math.atan2(pa.getX(k), pa.getZ(k)) * slope * HAND);
        pa.needsUpdate = true;
        disposables.push(g);
        const tex = loader.load(src);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 8;
        const texB = loader.load(src); // 안쪽 면 — 좌우를 뒤집어 붙여 먼 쪽 카드도 똑바로 읽힘
        texB.encoding = THREE.sRGBEncoding;
        texB.anisotropy = 8;
        texB.wrapS = THREE.RepeatWrapping;
        texB.repeat.x = -1;
        disposables.push(tex, texB);
        const mF = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, transparent: true });
        const mB = new THREE.MeshBasicMaterial({ map: texB, side: THREE.BackSide, transparent: true });
        cardMats.push(mF, mB);
        disposables.push(mF, mB);
        const card = new THREE.Group();
        card.add(new THREE.Mesh(g, mF), new THREE.Mesh(g, mB));
        hel.add(card);
        cards.push(card);
      });
      // 레일 선 두 줄 — 카드 위 · 아래로 조금 떨어져, 나선 전체
      const lineM = new THREE.LineBasicMaterial({ color: 0x6f726e, transparent: true, opacity: 0.55 });
      disposables.push(lineM);
      [
        [R * 1.06, ch * 0.5 + 0.9],
        [R * 1.02, -ch * 0.5 - 1.1],
      ].forEach(([r, dy]) => {
        const M = 600;
        const pts = Array.from({ length: M + 1 }, (_, j) => {
          const a = S0 + ((S1 - S0) * j) / M;
          return new THREE.Vector3(Math.sin(a * HAND) * r, a * slope + dy, Math.cos(a * HAND) * r);
        });
        const lg = new THREE.BufferGeometry().setFromPoints(pts);
        disposables.push(lg);
        hel.add(new THREE.Line(lg, lineM));
      });

      // 큰 글자 — 줄(span)마다 장면 안 판(깊이 TZ), 자리 · 크기 · 글꼴은 숨겨 둔 DOM .rl-ring-big span 에서 잼
      const big = el.parentElement?.querySelector<HTMLElement>(".rl-ring-big");
      const spans = big ? Array.from(big.querySelectorAll<HTMLElement>("span")) : [];
      const txG = new THREE.PlaneGeometry(1, 1);
      disposables.push(txG);
      const texts = spans.map((sp, j) => {
        const cv = document.createElement("canvas");
        const tex = new THREE.CanvasTexture(cv);
        tex.encoding = THREE.sRGBEncoding;
        disposables.push(tex);
        const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
        disposables.push(m);
        const mesh = new THREE.Mesh(txG, m);
        scene.add(mesh);
        return { sp, cv, tex, mesh, bx: 0, by: 0, dir: j % 2 ? -1 : 1 };
      });
      let upp = 0.01;
      const paintText = () => {
        const hb = el.getBoundingClientRect();
        upp = (2 * Math.tan((cam.fov * Math.PI) / 360) * -TZ) / H();
        texts.forEach((t) => {
          const rb = t.sp.getBoundingClientRect();
          if (!rb.width) return;
          const cs = getComputedStyle(t.sp);
          const k = 2;
          t.cv.width = Math.round(rb.width * k);
          t.cv.height = Math.round(rb.height * k);
          const cx = t.cv.getContext("2d")!;
          const fs = parseFloat(cs.fontSize) * k;
          cx.clearRect(0, 0, t.cv.width, t.cv.height);
          cx.fillStyle = cs.color;
          cx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
          (cx as unknown as { letterSpacing: string }).letterSpacing = `${-0.06 * fs}px`;
          cx.textBaseline = "middle";
          cx.fillText(t.sp.textContent || "", 0, t.cv.height / 2);
          t.tex.needsUpdate = true;
          t.mesh.scale.set(rb.width * upp, rb.height * upp, 1);
          t.bx = (rb.left + rb.width / 2 - (hb.left + hb.width / 2)) * upp;
          t.by = -(rb.top + rb.height / 2 - (hb.top + hb.height / 2)) * upp;
        });
      };
      (document.fonts?.ready ?? Promise.resolve()).then(() => alive && paintText());

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let mx = 0, tmx = 0;
      const onMove = (e: PointerEvent) => (tmx = e.clientX / window.innerWidth - 0.5);
      const onResize = () => {
        renderer.setSize(W(), H());
        cam.aspect = W() / H();
        cam.updateProjectionMatrix();
        paintText();
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("resize", onResize);
      const t0 = performance.now();
      let vis = true;
      const draw = () => {
        const t = (performance.now() - t0) / 1000;
        let p = 0.5;
        if (sec && !still) {
          const r = sec.getBoundingClientRect();
          p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
        }
        mx += (tmx - mx) * 0.05;
        //  (700vh) 카드 0~28.6%(빠르게 올라감) · 흰 천 ~50.6% · 카메라 천장으로 ~68.6% · 천 빠짐 · 바퀴 ~83% · 바퀴 안으로 확대 → 다음 섹션 84.3~100%
        const pc = Math.min(1, Math.max(0, (p - 0.286) / 0.22)); // 흰 천 진행
        const pv = smooth(Math.min(1, Math.max(0, (p - 0.506) / 0.18))); // 카메라 진행
        const pw = Math.min(1, Math.max(0, (p - 0.686) / 0.144)); // 천 빠짐 · 바퀴
        const pz = Math.min(1, Math.max(0, (p - 0.843) / 0.157)); // 바퀴 안으로
        if (sec) sec.style.setProperty("--rz", pz.toFixed(3));
        // 처음 열면 가만히 둬도 행렬이 앞쪽 큰 카드 장면(0.36)까지 저절로 감겨 올라옴(약 1.3초). 스크롤은 그 뒤 장면부터 이어감 · 끝 장면은 같음
        const ia = still ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.15) / 1.3)), 4); // 쉬이잉 — 빠르게 치고 나가 부드럽게 멈춤(1.3초)
        p = 0.16 + 0.2 * ia + Math.min(1, p / 0.286) * (0.6 - 0.2 * ia);
        // 카드 행렬 — 레일 아래쪽(화면 아래)에서 출발해 위쪽(화면 위)으로 달려 올라감. 시간으로도 아주 조금 흐름
        // 행렬 가운데 높이 — 처음엔 화면 아래에 숨어 있다 들어와, 가운데(45%)에선 천천히 지나고, 끝엔 화면 위로 완전히 빠져나감
        const q = (p - 0.45) / 0.55;
        const cy = 16 * q * q * q + 8 * q;
        const head = TURN * (0.41 + cy / PITCH) + (still ? 0 : t * 0.015);
        hel.rotation.z = mx * 0.03;
        cards.forEach((c, i) => {
          const a = head - i * step;
          c.rotation.y = a * HAND;
          c.position.y = a * slope;
          c.visible = a > S0 && a < S1;
        });
        cloth.visible = pc > 0 && pw < 1;
        wheelG.visible = pw > 0;
        wheelG.rotation.y = -(still ? 0 : t * 0.35) - pw * 2.4 - pz * 3; // 천이 빠지는 동안 굴러가듯 돌고, 그 뒤 천천히 계속
        lineM.opacity = 0.55 * (1 - Math.min(1, pc * 1.6)); // 천이 덮이며 레일 선은 사라짐
        const fade = 1 - Math.min(1, pc / 0.3); // 천이 오면 사라짐(레일 끝을 지난 카드는 아예 안 그림) // 행렬이 화면 위쪽에 닿으면 사라짐(위에 걸린 장면 없음) · 천이 오면 완전히
        cardMats.forEach((m) => (m.opacity = fade));
        if (cloth.visible) shapeCloth(pc, still ? 0 : t, pw);
        // 큰 글자 — 두 줄이 반대로 미끄러짐
        // 카메라 — 정면(0,0,0)에서 기둥 위 천장으로 올라가 내려다봄(탑뷰). 위를 향하던 화면 위쪽이 기둥 뒤쪽을 향하게 바뀜
        //  기둥 둘레를 세로로 돌아 올라감(기둥이 늘 화면 가운데) — 반지름도 조금씩 커져 위에서 전체가 보임
        const cx0 = hel.position.x, cz0 = hel.position.z;
        const el2 = pv * Math.PI * 0.5;
        const dist = -cz0 + (23 + cz0) * pv;
        cam.position.set(cx0, Math.sin(el2) * dist, cz0 + Math.cos(el2) * dist + 0.0001);
        cam.up.set(0, Math.cos(el2), -Math.sin(el2));
        const aim = smooth(pv / 0.3); // 정면 시선(먼 곳) → 기둥 가운데로 부드럽게
        cam.lookAt(cx0, (TOP - 1.6) * aim, -30 + (cz0 + 30) * aim);
        if (pz > 0) {
          cam.lookAt(cx0, TOP - 1.6, cz0);
        }
        hole.visible = pz > 0;
        // 0~30%: 허브 크기 원이 12시부터 시계 방향으로 차오름 · 30~65%: 그 원이 일정한 속도로(비율) 커져 화면을 덮음
        holeM.uniforms.uA.value = smooth(pz / 0.3) * 6.2832;
        hole.scale.setScalar(1.95 * Math.pow(20, smooth((pz - 0.3) / 0.35))); // 65%에 화면(모서리까지) 다 덮음 → 다음 섹션 글이 올라옴
        // 다음 섹션(PHILOSOPHY)은 히어로 끝에 겹쳐 있고, 검은 원 안으로만 보임(원이 커지며 그 안에 다음 글이 드러남)
        if (nxt) {
          if (pz >= 1 || window.innerWidth <= 900) nxt.style.clipPath = "";
          else if (pz < 0.3) nxt.style.clipPath = "circle(0px at 50% 0px)";
          else {
            hel.updateMatrixWorld();
            const c0 = new THREE.Vector3(), c1 = new THREE.Vector3(1, 0, 0);
            hole.getWorldPosition(c0);
            hole.localToWorld(c1);
            c0.project(cam);
            c1.project(cam);
            const vw = W(), vh = H();
            const sx = (c0.x * 0.5 + 0.5) * vw, sy = (-c0.y * 0.5 + 0.5) * vh;
            const rad = Math.hypot((c1.x - c0.x) * 0.5 * vw, (c1.y - c0.y) * 0.5 * vh) * 0.995;
            const nb = nxt.getBoundingClientRect();
            nxt.style.clipPath = `circle(${rad.toFixed(1)}px at ${(sx - nb.left).toFixed(1)}px ${(sy - nb.top).toFixed(1)}px)`;
          }
        }
        const tOp = 1 - smooth(pv / 0.35); // 큰 글자는 카메라가 오르며 서서히 사라짐
        texts.forEach((tx) => {
          tx.mesh.visible = tOp > 0;
          (tx.mesh.material as { opacity: number }).opacity = tOp;
        });
        texts.forEach((tx) => tx.mesh.position.set(tx.bx + tx.dir * ((p - 0.5) * 0.9 + pc * 0.6) * W() * upp, tx.by, TZ));
        if (wheelG.visible && cloth.visible) {
          // 천이 빠지는 동안 — 바퀴를 먼저 그리고, 깊이를 지운 뒤 천을 위에 그림(천이 바퀴를 뚫고 지나가 보이지 않게)
          renderer.autoClear = false;
          renderer.clear();
          cloth.visible = false;
          renderer.render(scene, cam);
          renderer.clearDepth();
          cloth.visible = true;
          wheelG.visible = false;
          renderer.render(scene, cam);
          wheelG.visible = true;
          renderer.autoClear = true;
        } else renderer.render(scene, cam);
      };
      const loop = () => {
        cancelAnimationFrame(raf);
        const f = () => {
          draw();
          if (vis && !still) raf = requestAnimationFrame(f);
        };
        f();
      };
      const io = new IntersectionObserver(([e]) => {
        vis = e.isIntersecting;
        if (vis && !still) loop();
      });
      io.observe(el);
      draw();
      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => {
      alive = false;
      cleanup();
    };
  }, [images]);
  return <div ref={host} className="rl-ring-3d" aria-hidden="true" />;
}
