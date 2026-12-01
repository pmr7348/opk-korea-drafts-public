/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * 무빙 시스템 다음부터 브랜드 페이지 끝까지 깔리는 배경 — 무빙 시스템과 같은 흰 스튜디오에 실제 OPK 부품이 떠 있고,
 * 장마다 부품이 이야기에 맞춰 움직인다 (stage s: 0→4).
 *  0 왜 이렇게 부드럽지? — 구동부(레일 · 캐리지 · 행거 · 스토퍼)가 떠서 돌고, 캐리지가 끝에서 천천히 멈추는 동작을 반복
 *  1 문 한 짝은 네 가지 — 부품이 위아래로 벌어진 분해도
 *  2 끝에서, 천천히 — 다시 모여 문짝이 걸리고, 문이 미끄러지다 끝에서 사뿐히 멈춤
 *  3 1996년부터 — 바퀴 하나가 줄지어 복제되며 생산 라인처럼 끝없이 늘어섬
 *  4 초대 — 문이 가운데 서서 살짝 열리고, 그 틈으로 빛이 새어 나옴
 * 모델: public/models/opk/moving (무빙 시스템과 같은 것). 단위 m를 10배로 키워 쓴다.
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/** s가 c 근처일 때 1, 멀어지면 0 */
const bump = (s: number, c: number, w = 0.7) => smooth(clamp(1 - Math.abs(s - c) / w));

export async function createBrandParts(THREE: any, renderer: any) {
  const scene = new THREE.Scene();
  const PAPER = new THREE.Color("#f4f5f6"); // moving-system.css의 --paper
  scene.background = PAPER;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe2e6, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(6, 14, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 80 });
  scene.add(key);

  // 그림자만 받는 바닥 (스튜디오 무한 바탕)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.08 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -24;
  floor.receiveShadow = true;
  scene.add(floor);

  const loader = new THREE.GLTFLoader();
  const load = (n: string) => new Promise<any>((res, rej) => loader.load(`/models/opk/moving/${n}.gltf.json`, (g: any) => res(g.scene), undefined, rej));
  const [rail, carriage, hanger, stopper, leaf, wheel] = await Promise.all(["rail", "carriage", "hanger", "stopper", "leaf", "wheel"].map(load));
  const prep = (o: any) =>
    o.traverse((m: any) => {
      if (!m.isMesh) return;
      m.castShadow = m.receiveShadow = true;
      const names = [m.name, m.parent?.name, m.material?.name].join(" ");
      if (m.material && /glass/i.test(names)) {
        m.material = m.material.clone();
        m.material.transparent = true;
        m.material.opacity = 0.18;
        m.material.color?.set?.(0xdfe6e8);
        m.material.roughness = 0.05;
        m.material.depthWrite = false;
      }
    });
  [rail, carriage, hanger, stopper, leaf, wheel].forEach(prep);

  // ── 구동부 (m 단위로 배치, root가 10배)
  const root = new THREE.Group();
  root.scale.setScalar(10);
  scene.add(root);
  const unit = new THREE.Group();
  root.add(unit);
  const railG = new THREE.Group();
  railG.add(rail);
  rail.position.x = -0.405; // 레일(0.058~0.752)을 가운데로
  const carG = new THREE.Group();
  carG.add(carriage);
  const hangG = new THREE.Group();
  hangG.add(hanger);
  const stopG = new THREE.Group();
  stopG.add(stopper);
  const leafG = new THREE.Group();
  leafG.add(leaf);
  unit.add(railG, carG, stopG);
  carG.add(hangG, leafG);
  hangG.position.y = -0.024;
  leafG.position.set(-0.3, -0.078, 0);
  stopG.position.x = 0.26;

  // 빛 — 07 초대에서 문 뒤로 새어 나오는 빛 (가장자리가 사라지는 둥근 빛)
  const glowTex = () => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.45, "rgba(255,255,255,.45)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  };
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xfff1d8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.position.set(0.1, -1.18, -0.08);
  root.add(glow);

  // ── 06 뿌리: 바퀴 생산 라인 — 같은 바퀴를 줄지어 복제
  const ROWS = 9, COLS = 16;
  const army = new THREE.Group();
  root.add(army);
  const wheels: { g: any; i: number; r: number; c: number }[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const g = wheel.clone(true);
      g.position.set((c - COLS / 2) * 0.062, 0, (r - ROWS / 2) * 0.062);
      g.rotation.y = Math.PI / 2;
      g.scale.setScalar(0.0001);
      army.add(g);
      wheels.push({ g, i: r * COLS + c, r, c });
    }
  army.position.set(0, -0.6, 0);

  // ── 「왜 이렇게 부드럽지?」 네 질문용 (q: 0→4)
  // 02 한 짝만 밀었는데 다 열려요 · 03 바닥에 레일이 없어요 — 3연동 문짝 세 장 + 긴 천장 레일
  const trio = new THREE.Group();
  root.add(trio);
  const darkM = new THREE.MeshStandardMaterial({ color: 0x2a2c2e, metalness: 0.6, roughness: 0.35 });
  const longRail = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.05, 0.16), darkM);
  longRail.position.set(0, 0.02, 0);
  longRail.castShadow = true;
  trio.add(longRail);
  const trioLeaves = [0, 1, 2].map((i) => {
    const l = leaf.clone(true);
    l.position.set(-1.23 + i * 0.8, -0.03, (i - 1) * 0.055);
    trio.add(l);
    return l;
  });
  trio.scale.setScalar(0.0001);
  // 04 무거운 유리문인데 가벼워요 — 크게 확대한 바퀴 하나가 레일 위를 구른다
  const bigWheel = new THREE.Group();
  const bw = wheel.clone(true);
  bw.scale.setScalar(10);
  bigWheel.add(bw);
  const track = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.03, 0.1), darkM);
  track.position.set(0, -0.215, 0);
  track.receiveShadow = true;
  bigWheel.add(track);
  bigWheel.position.set(0.25, 0, 0);
  bigWheel.rotation.y = -0.45;
  bigWheel.scale.setScalar(0.0001);
  root.add(bigWheel);
  const QCAMS: { q: number; p: number[]; l: number[] }[] = [
    { q: 0.5, p: [0.5, 1.2, 6], l: [-2.2, -0.2, 0] }, // 01 댐퍼 — 캐리지 · 스토퍼 클로즈업
    { q: 1.5, p: [-6, -10, 52], l: [-16, -10, 0] }, // 02 세 짝
    { q: 2.15, p: [-5, -19.5, 36], l: [-17, -21.5, 0] }, // 03 문 아래 — 바닥에 레일 없음
    { q: 2.85, p: [-5, 2, 36], l: [-17, -0.5, 0] }, // 03 위로 — 천장 속 레일
    { q: 3.5, p: [-1, 0.6, 12], l: [-3.6, 0, 0] }, // 04 바퀴
  ];
  const cp = new THREE.Vector3(), cl = new THREE.Vector3();
  let camInit = false;

  // ── 장마다 카메라 (root 기준 10배 단위)
  const CAMS = [
    // 시선(l)을 물체보다 왼쪽에 두어 물체가 화면 오른쪽에 오게 — 왼쪽은 제목 글자 자리
    { p: [1.2, 1.6, 7.6], l: [-1.6, -0.3, 0] }, // 0 부드럽지 — 구동부 클로즈업
    { p: [-3.6, 2.4, 8.4], l: [-2.2, 0.2, 0] }, // 1 분해도
    { p: [-3, -5, 46], l: [-10, -10, 0] }, // 2 문짝 걸림 · 끝에서 천천히
    { p: [-7, 2.6, 8], l: [-1, -5.6, -3] }, // 3 바퀴 라인
    { p: [-6, -8, 46], l: [-10, -11, 0] }, // 4 초대 — 문 정면
  ];
  const tp = new THREE.Vector3(), tl = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  let mx = 0, my = 0;

  return {
    resize(aspect: number) {
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 48 : 32;
      camera.updateProjectionMatrix();
    },
    /** s: 0→4 장 진행, q: 「왜 부드럽지」 네 질문 진행 0→4 (그 구간이 아니면 -1), t: 초, mouse: -1~1 */
    render(s: number, t: number, mouseX: number, mouseY: number, q = -1) {
      const inQ = q >= 0 && q < 4;
      if (inQ) s = 0;
      const w0 = bump(s, 0), w1 = bump(s, 1), w2 = bump(s, 2), w3 = bump(s, 3, 0.8), w4 = clamp(s - 3.2) ;
      // 구동부 — 천천히 돌며 떠 있음 (분해 · 문 장면에서는 정면으로)
      const front = clamp(w2 + w4);
      unit.rotation.y = lerp(-0.5 + Math.sin(t * 0.25) * 0.25, 0, front);
      unit.rotation.x = lerp(0.18, 0, front);
      unit.position.y = Math.sin(t * 0.8) * 0.01 * (1 - front);
      // 캐리지: 0장에서는 왼쪽에서 밀려와 스토퍼 앞에서 천천히 멈추기를 반복, 2장에서는 문을 끌고 같은 동작
      const cyc = (t * 0.32) % 1;
      const slide = cyc < 0.7 ? easeOut(cyc / 0.7) : 1 - smooth((cyc - 0.7) / 0.3);
      carG.position.x = lerp(-0.2, 0.1, slide) * (1 - w4) + lerp(0, 0.18, smooth(clamp((s - 3.6) / 0.4))) * w4;
      // 1장 분해도: 위아래로 벌어짐
      railG.position.y = 0.11 * w1;
      stopG.position.y = 0.2 * w1;
      stopG.position.z = 0.04 * w1;
      hangG.position.y = -0.024 - 0.09 * w1;
      // 문짝은 2장부터 (위에서 내려와 걸림)
      const leafOn = clamp((s - 1.4) / 0.6) * (1 - w3 * 0.999);
      leafG.visible = leafOn > 0.01;
      leafG.position.y = -0.078 - (1 - smooth(leafOn)) * 0.8;
      // 장이 바뀔 때 툭 사라지지 않게: 구동부는 바퀴 라인으로 넘어가며 작아졌다가 다시 커진다
      const unitK = 1 - smooth(clamp((w3 - 0.15) / 0.7));
      glow.material.opacity = 0.55 * smooth(clamp((s - 3.5) / 0.5));
      // 3장 바퀴 라인 — 가운데 한 개에서 시작해 줄지어 늘어남, 각자 굴러감
      army.visible = w3 > 0.01;
      const grow = clamp((s - 2.45) / 0.9);
      for (const wh of wheels) {
        const d = Math.hypot(wh.c - COLS / 2, (wh.r - ROWS / 2) * 1.6) / (COLS * 0.6);
        const k = smooth(clamp((grow * 1.3 - d) * 4)) * w3;
        wh.g.scale.setScalar(Math.max(0.0001, k));
        wh.g.rotation.x = t * 0.9 + wh.i * 0.3;
      }
      // 「왜 부드럽지」 네 질문
      const qq = inQ ? q : q >= 4 ? 4 : 0;
      const unitQ = inQ ? 1 - smooth(clamp((qq - 0.8) / 0.4)) : 1;
      unit.scale.setScalar(Math.max(0.0001, unitK * unitQ));
      unit.visible = unitK * unitQ > 0.002;
      const trioK = inQ ? smooth(clamp((qq - 0.8) / 0.4)) * (1 - smooth(clamp((qq - 3.0) / 0.4))) : 0;
      trio.scale.setScalar(Math.max(0.0001, trioK));
      trio.visible = trioK > 0.002;
      // 02: 한 짝을 밀면 나머지가 따라 겹치며 열리고, 잠시 뒤 닫힘을 반복 (03에서는 닫힌 채)
      const cy2 = (t * 0.22) % 1;
      const open2 = cy2 < 0.45 ? easeOut(cy2 / 0.45) : cy2 < 0.6 ? 1 : 1 - smooth((cy2 - 0.6) / 0.4);
      const o2 = open2 * bump(qq, 1.5, 0.6);
      trioLeaves.forEach((l, k) => {
        const x0 = -1.23 + k * 0.8;
        const lag = clamp(o2 * 1.25 - k * 0.12); // 앞짝이 먼저, 뒤짝이 따라옴
        l.position.x = x0 + (-1.23 - 0.02 * k - x0) * lag;
      });
      const wheelK = inQ ? smooth(clamp((qq - 3.0) / 0.4)) : 0;
      bigWheel.scale.setScalar(Math.max(0.0001, wheelK));
      bigWheel.visible = wheelK > 0.002;
      bw.rotation.z = -t * 1.4;
      bigWheel.position.x = 0.25 + Math.sin(t * 0.5) * 0.04;
      // 카메라 — 질문 구간은 QCAMS, 그 밖은 장(CAMS) 사이 보간
      if (inQ) {
        let k = 0;
        while (k < QCAMS.length - 1 && qq > QCAMS[k + 1].q) k++;
        const A = QCAMS[k], B = QCAMS[Math.min(k + 1, QCAMS.length - 1)];
        const f = A === B ? 0 : smooth(clamp((qq - A.q) / (B.q - A.q)));
        a.fromArray(A.p); b.fromArray(B.p); tp.copy(a).lerp(b, f);
        a.fromArray(A.l); b.fromArray(B.l); tl.copy(a).lerp(b, f);
      } else {
        const i = Math.min(3, Math.floor(clamp(s, 0, 3.999))), f = smooth(clamp(s - i));
        a.fromArray(CAMS[i].p); b.fromArray(CAMS[i + 1].p); tp.copy(a).lerp(b, f);
        a.fromArray(CAMS[i].l); b.fromArray(CAMS[i + 1].l); tl.copy(a).lerp(b, f);
      }
      // 구간이 바뀌어도 카메라가 툭 튀지 않게 따라감
      if (!camInit) (cp.copy(tp), cl.copy(tl), (camInit = true));
      cp.lerp(tp, 0.08);
      cl.lerp(tl, 0.08);
      tp.copy(cp);
      tl.copy(cl);
      mx += (mouseX - mx) * 0.05;
      my += (mouseY - my) * 0.05;
      tp.x += mx * 0.6;
      tp.y -= my * 0.4;
      camera.position.copy(tp);
      camera.lookAt(tl);
      renderer.toneMappingExposure = 1.0;
      renderer.render(scene, camera);
      void w0;
    },
  };
}
