/** 카드용 작은 사진 경로 — /media/doors/a.jpg → /media/thumb/doors/a.webp (짧은 쪽 1200px, _assets/scripts/make_thumbs.js 가 만든다) */
export const thumb = (src: string) => (src.startsWith("/media/") && !src.startsWith("/media/thumb/") ? src.replace(/^\/media\//, "/media/thumb/").replace(/\.\w+$/, ".webp") : src);
