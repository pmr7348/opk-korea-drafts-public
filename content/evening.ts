/**
 * 11-24: 문 사진 저녁 버전 (아침 / 저녁 토글) — 낮 사진을 원본으로 Codex image_gen 이 조명만 저녁으로 바꿈(같은 문 · 같은 구도)
 * 원본 · 프롬프트: _assets/sources/2-gpt-codex/{brief/S5-evening.md, prompts/evening, raw/evening}
 * 디자인 32장(generated/looks → looks-eve) · 공간 6장(space → space-eve)
 */
export const eveningOf = (img: string) => {
  const m = img.match(/^\/media\/generated\/looks\/(.+)\.webp$/);
  if (m) return `/media/generated/looks-eve/${m[1]}.webp`;
  const s = img.match(/^\/media\/space\/(.+)\.webp$/);
  if (s) return `/media/space-eve/${s[1]}.webp`;
  return null;
};
