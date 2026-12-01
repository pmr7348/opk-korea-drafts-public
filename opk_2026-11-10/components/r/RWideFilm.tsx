/**
 * 11-26 a-2: 홈 「나에게 맞는 문 찾기」 아래 — 가로로 아주 긴 영상 자리(화면 끝에서 끝까지, PC 32 : 9 · 폰 16 : 9).
 * 영상을 받으면 page.tsx 의 src(와 poster)만 바꿈. 지금은 흰 문 영상을 임시로. 소리 없이 자동 반복.
 */
export default function RWideFilm({ src, poster, label }: { src: string; poster?: string; label: string }) {
  return (
    <section className="rwide" aria-label={label}>
      <video src={src} poster={poster} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />
    </section>
  );
}
