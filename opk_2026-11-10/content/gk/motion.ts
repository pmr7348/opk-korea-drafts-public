import feelReady from "./feelReady.json";
/** 11-16: 방식별 3D 동작 영상 목록 (Blender 렌더 · _assets/sources/blender/door-motion/build_motion.py). 영상이 있는 방식만 — 없으면 평면 그림(DoorPlan) */
export const MOTION: Record<string, { src: string; poster: string }> = {
  "perfect-sliding": { src: "/media/motion/perfect-sliding.mp4", poster: "/media/motion/perfect-sliding-poster.jpg" },
  "two-panel-sliding": { src: "/media/motion/two-panel-sliding.mp4", poster: "/media/motion/two-panel-sliding-poster.jpg" },
  "bi-parting-sliding": { src: "/media/motion/bi-parting-sliding.mp4", poster: "/media/motion/bi-parting-sliding-poster.jpg" },
  "pocket": { src: "/media/motion/pocket.mp4", poster: "/media/motion/pocket-poster.jpg" },
  "hidden-hanger": { src: "/media/motion/hidden-hanger.mp4", poster: "/media/motion/hidden-hanger-poster.jpg" },
  "folding": { src: "/media/motion/folding.mp4", poster: "/media/motion/folding-poster.jpg" },
  "pivot": { src: "/media/motion/pivot.mp4", poster: "/media/motion/pivot-poster.jpg" },
  "swing": { src: "/media/motion/swing.mp4", poster: "/media/motion/swing-poster.jpg" },
  // 11-17: 시스템 페이지 조합 표 — 짝 수별 연동 (build_motion.py perfect-2s1f · perfect-4 · perfect-5 · perfect-6)
  "perfect-2s1f": { src: "/media/motion/perfect-2s1f.mp4", poster: "/media/motion/perfect-2s1f-poster.jpg" },
  "perfect-4": { src: "/media/motion/perfect-4.mp4", poster: "/media/motion/perfect-4-poster.jpg" },
  "perfect-5": { src: "/media/motion/perfect-5.mp4", poster: "/media/motion/perfect-5-poster.jpg" },
  "perfect-6": { src: "/media/motion/perfect-6.mp4", poster: "/media/motion/perfect-6-poster.jpg" },
};

/**
 * 11-16: 방식 상세 「써 보면 이렇습니다」 칸별 3D 영상 (feel0~2, methodTalk feel 순서) · 「우리 집에 맞을까요?」 위에서 본 3D 영상 (fit, 초록 = 확인할 자리).
 * 가로 4:3 · Blender build_motion.py 의 SHOT 인자로 렌더 → public/media/motion/feel/
 */
// 렌더가 끝난 영상만 (content/feelReady.json — public/media/motion/feel 의 mp4 이름). 없으면 2D 그림으로
const FEEL_READY = new Set<string>(feelReady);
export const feelMotion = (slug: string, i: number) =>
  FEEL_READY.has(`feel${i}-${slug}`) ? { src: `/media/motion/feel/feel${i}-${slug}.mp4`, poster: `/media/motion/feel/feel${i}-${slug}-poster.jpg` } : null;
export const fitMotion = (slug: string) =>
  FEEL_READY.has(`fit-${slug}`) ? { src: `/media/motion/feel/fit-${slug}.mp4`, poster: `/media/motion/feel/fit-${slug}-poster.jpg` } : null;

/** 「우리 집에 맞을까요?」 세 줄 실사 (Codex 생성 · _assets/sources/image-codex/fit-check) */
export const FIT_IMG = {
  "side-need": { src: "/media/fit/side-need.webp", cap: "문짝이 모이는 옆 벽" } /* 04 #15: 사진 설명은 장면 이름만 (제목 · 본문과 겹치지 않게) */,
  "side-ok": { src: "/media/fit/side-ok.webp", cap: "옆 벽 스위치와 가구 그대로" },
  "side-hide": { src: "/media/fit/side-hide.webp", cap: "문짝이 벽 속으로 들어가요" },
  "front-need": { src: "/media/fit/front-need.webp", cap: "문이 도는 자리를 비워 둬요" },
  "front-fold": { src: "/media/fit/front-fold.webp", cap: "접힌 문짝이 설 자리" },
  "front-ok": { src: "/media/fit/front-ok.webp", cap: "신발장 앞을 지나는 문" },
  "rail-need": { src: "/media/fit/rail-need.webp", cap: "바닥의 낮은 레일" } /* 04 #17: 레일 높이 수치는 장부에 없어 뺌 — (가) PH-074 와 함께 확인 */,
  "rail-ok": { src: "/media/fit/rail-ok.webp", cap: "레일 없이 평평한 바닥" },
} as const;

/** 11-17: 디자인 상세 갤러리 큰 화면용 3D (1600×1000 · 고화질). 카드용 세로 영상을 크게 늘려 흐리던 것 대신 */
export const galleryMotion = (slug: string) =>
  FEEL_READY.has(`gallery-${slug}`) ? { src: `/media/motion/feel/gallery-${slug}.mp4`, poster: `/media/motion/feel/gallery-${slug}-poster.jpg` } : MOTION[slug] ?? null;
