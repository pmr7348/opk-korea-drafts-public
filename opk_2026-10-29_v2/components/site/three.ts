/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    THREE: any;
  }
}

/** Three.js r128 + GLTFLoader + RoomEnvironment를 CDN에서 한 번만 불러온다 (3D 장면 · 무빙 시스템 공용) */
const SCRIPTS = [
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js",
  "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/environments/RoomEnvironment.js",
];

const loaded = new Map<string, Promise<void>>();

function loadScript(src: string) {
  let p = loaded.get(src);
  if (!p) {
    p = new Promise<void>((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => res();
      s.onerror = () => {
        loaded.delete(src);
        s.remove();
        rej(new Error(src));
      };
      document.head.appendChild(s);
    });
    loaded.set(src, p);
  }
  return p;
}

export async function loadThree() {
  for (const s of SCRIPTS) await loadScript(s);
  return window.THREE;
}
