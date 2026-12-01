import { bannerImage, liveMethods } from "@/content/site";
import { thumb } from "@/components/site/thumb";

/**
 * 10-29 v2 홈 (motoya-united.co.jp 결) — 방식마다 색 하나 + 괄호 속 한마디.
 * 괄호 말 안의 *별표* 부분만 로고 초록(#6cbd45)으로 — Paren.tsx 의 Hi (괄호 띠 색은 10-29 PM 요청으로 뺌, 카드 바탕색에만 color 사용)
 * 레퍼런스의 「(学びの機会)で 地元を元気に。」 → 「(겹쳐 열리는) 문으로, 집이 달라집니다.」
 */
export const KW: Record<string, { kw: string; color: string }> = {
  "perfect-sliding": { kw: "*겹쳐* 열리는", color: "#f5dc4c" },
  "two-panel-sliding": { kw: "*엇갈려* 지나가는", color: "#e8877f" },
  "bi-parting-sliding": { kw: "*가운데서* 갈라지는", color: "#86c463" },
  pocket: { kw: "*벽 속*으로 숨는", color: "#6cc1ba" },
  "hidden-hanger": { kw: "*천장*에 매달린", color: "#88c9ec" },
  folding: { kw: "접히며 *넓어지는*", color: "#f1a6c4" },
  pivot: { kw: "*한 축*으로 도는", color: "#f3ad6c" },
  swing: { kw: "*밀고 당겨* 여닫는", color: "#b598d2" },
};

/** 방식별 사진 3장 (카드 안 슬라이드) — 폴딩은 사진이 두 장뿐 */
const photos = (slug: string) =>
  slug === "folding"
    ? ["/media/generated/folding-wide.webp", "/media/doors/card-folding.jpg"]
    : [1, 2, 3].map((n) => `/media/doors/${slug}-${n}.jpg`);

export const DOORS = liveMethods.map((m) => ({
  slug: m.slug,
  name: m.name,
  lead: m.lead,
  kw: KW[m.slug]?.kw ?? m.how,
  color: KW[m.slug]?.color ?? "#eee",
  wide: bannerImage[m.slug] ?? `/media/doors/${m.slug}-1.jpg`,
  photos: photos(m.slug).map(thumb),
}));

/** 줌 구간 · 벽 구간에 쓰는 괄호 말 — 방식 8 + 브랜드 말 */
export const WORDS = [
  ...DOORS.map((d) => ({ kw: d.kw, color: d.color })),
  { kw: "*1996*년부터", color: "#f5dc4c" },
  { kw: "*바닥*에 레일 없이", color: "#88c9ec" },
  { kw: "*직접* 만든 부품", color: "#f3ad6c" },
  { kw: "끝에서 *천천히*", color: "#6cc1ba" },
];
