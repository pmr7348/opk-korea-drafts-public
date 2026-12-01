/**
 * 11-16 OPK 뉴스 — OPK Europe(opkeurope.com/en/about-us/news) 소식을 한국어로 짧게 정리. 사진은 원문 사이트 것(public/media/ent/news).
 * 날짜를 원문에서 확인한 것만 적음. 원문 링크는 새 창. 한국 소식이 생기면 맨 위에 추가.
 */
export type NewsItem = { slug: string; date?: string; tag: string; title: string; summary: string; img: string; href: string };

const E = "https://www.opkeurope.com/en/article";

export const news: NewsItem[] = [
  { slug: "interzum-2025", date: "2025.05", tag: "전시", title: "쾰른 인터줌 2025에 참가했어요", summary: "2025년 5월 독일 쾰른 인터줌(가구 부품 박람회)에서 Perfect System과 새 슬라이딩 도어를 선보였어요. Perfect System은 퍼펙트 슬라이딩 도어를 움직이는 부품이에요." /* 10 #6 (가) 본사 확인 — 한국 이름과 잇기 */, img: "/media/ent/news/interzum-2025.webp", href: `${E}/opk-at-the-interzum-2025-in-cologne` },
  { slug: "spaceship-q", date: "2023.09", tag: "제품", title: "소리와 냄새가 덜 새는 Spaceship Q", summary: "슬라이딩 도어 부품 Spaceship의 새 버전이에요. 닫으면 소리와 냄새가 덜 새도록 만들었어요.", img: "/media/ent/news/spaceship-q.webp", href: `${E}/enjoy-peace-and-quiet` },
  { slug: "interzum-europe", tag: "전시", title: "인터줌 2023에 참가한 OPK Europe", summary: "독일 쾰른 인터줌 2023에 참가해 유럽 가구와 건축 하드웨어 시장에서 자리를 넓혔다고 OPK Europe이 전했어요." /* 11-19: 원문에 게시 날짜 없음 — 날짜 대신 출처를 문장에 */, img: "/media/ent/news/interzum-europe.webp", href: `${E}/interzum-consolidates-opks-position-in-europe` },
  { slug: "trade-fairs-2022", date: "2022.11", tag: "전시", title: "박람회 네 곳에서 고객을 만났어요", summary: "2022년 9~10월에 독일에서 1곳, 다른 나라에서 3곳의 박람회에 나갔어요. 박람회 이름은 원문에서 볼 수 있어요.", img: "/media/ent/news/trade-fairs.webp", href: `${E}/opk-convinces-in-direct-dialog` },
  { slug: "espace-update", date: "2022.10", tag: "제품", title: "전동 슬라이딩 도어 E-Space 개선 소식", summary: "자석으로 움직이는 전동 슬라이딩 도어 E-Space의 세부를 고쳤어요. 바뀐 내용은 원문에서 볼 수 있어요.", img: "/media/ent/news/espace-update.webp", href: `${E}/detailed-improvements-make-the-difference` },
  { slug: "contactless", tag: "사례", title: "손대지 않고 여는 타투 스튜디오의 문", summary: "독일 헤센의 한 타투 스튜디오 사례예요. 손을 대지 않아도 열리는 OPK 문을 달아 손잡이를 잡지 않고 드나들어요." /* 11-19: 원문에 게시 날짜 없음 */, img: "/media/ent/news/contactless.webp", href: `${E}/contactless-to-your-personal-tattoo` },
];
