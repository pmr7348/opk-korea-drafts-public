/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * 무빙 시스템 다음부터 브랜드 페이지 끝까지 깔리는 추상 3D 배경 (레퍼런스: vladprozapas.com 의 흰 상자 도시).
 * 위에서 비스듬히 내려다본 밝은 상자 숲 — 바닥과 그늘은 OPK 초록을 아주 옅게 섞은 색.
 * 스크롤하면 카메라가 천천히 앞으로 나아가고, 상자 높이가 파도처럼 오르내린다. 마우스를 따라 살짝 기운다.
 */
export function createBrandField(THREE: any) {
  const scene = new THREE.Scene();
  const BG = new THREE.Color("#ecedea");
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 9, 26);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xc3d1b2, 1.5)); // 아래(그늘)는 옅은 초록
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(-8, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 });
  scene.add(sun, sun.target);

  // 바닥 — 상자 사이로 보이는 옅은 초록
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: new THREE.Color("#d5dfca").convertSRGBToLinear(), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // 상자 숲 — 격자 위에 크기 · 높이가 조금씩 다른 상자
  const N = 34;
  const STEP = 1.25;
  const COUNT = N * N;
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#ecedea").convertSRGBToLinear(), roughness: 0.85, metalness: 0 });
  const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, COUNT);
  boxes.castShadow = boxes.receiveShadow = true;
  scene.add(boxes);
  const rnd = (i: number) => {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const cells: { x: number; z: number; w: number; d: number; h: number; ph: number }[] = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const k = i * N + j;
      cells.push({
        x: (i - N / 2) * STEP + (rnd(k) - 0.5) * 0.2,
        z: (j - N / 2) * STEP + (rnd(k + 7) - 0.5) * 0.2,
        w: STEP * (0.62 + 0.3 * rnd(k + 3)),
        d: STEP * (0.62 + 0.3 * rnd(k + 5)),
        h: 0.2 + Math.pow(rnd(k + 11), 2.6) * 1.9,
        ph: rnd(k + 13) * Math.PI * 2,
      });
    }
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const look = new THREE.Vector3();

  let mx = 0, my = 0;
  return {
    resize(aspect: number) {
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 52 : 38;
      camera.updateProjectionMatrix();
    },
    /** k: 0→1 (무빙 시스템 끝 → 페이지 끝), t: 초, mouse: -1~1 */
    render(renderer: any, k: number, t: number, mouseX: number, mouseY: number) {
      for (let i = 0; i < COUNT; i++) {
        const c = cells[i];
        // 스크롤에 따라 파도처럼 — 가까운 줄부터 차례로 솟았다 가라앉는다
        const wave = 0.55 + 0.45 * Math.sin(k * 9 + c.z * 0.35 + c.x * 0.12 + c.ph * 0.4 + t * 0.15);
        const h = c.h * wave + 0.05;
        pos.set(c.x, h / 2, c.z);
        scl.set(c.w, h, c.d);
        m4.compose(pos, q, scl);
        boxes.setMatrixAt(i, m4);
      }
      boxes.instanceMatrix.needsUpdate = true;
      mx += (mouseX - mx) * 0.05;
      my += (mouseY - my) * 0.05;
      // 위에서 비스듬히 내려다보며 앞으로 천천히
      const z = 9 - k * 14;
      camera.position.set(-2 + mx * 1.2, 11 - k * 2 - my * 0.6, z);
      look.set(0.5 + mx * 0.8, 0, z - 9);
      camera.lookAt(look);
      sun.target.position.set(0, 0, z - 6);
      sun.position.set(-8, 14, z);
      renderer.toneMappingExposure = 1.08;
      renderer.render(scene, camera);
    },
  };
}
