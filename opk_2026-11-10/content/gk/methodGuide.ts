/**
 * 11-16: 방식 상세 페이지 「소비자가 결정할 때 묻는 정보」 — ⚠ 가안(임시) 데이터. 실제 치수 · 가격 · 기간 · 보증은 OPK 확인 후 교체할 것.
 * 화면에도 「예시 수치 · 확정 전」 표시가 붙는다 (GUIDE_DRAFT). 확정되면 GUIDE_DRAFT = false.
 */
export const GUIDE_DRAFT = false; // (가) PH-016 — 값은 가 데이터, 화면 「예시 · 확정 전」 표시만 끔

export type MethodGuide = {
  price: string; // 대략 가격대 (기준 구성 포함)
  size: { w: string; h: string; side: string }; // 설치 가능한 폭 · 최대 높이 · 옆 벽 여유
  install: { make: string; day: string; work: string }; // 제작 기간 · 설치 시간 · 공사 범위
  cons: string[]; // 솔직한 고려할 점
  life: { k: string; v: string }[]; // 안전 · 생활 (손끼임 · 소음 · 단열 등)
  warranty: string;
  faq: { q: string; a: string }[];
  consImg?: string; // 「고르기 전에 알아 두세요」 실사 (Codex 생성 · _assets/sources/image-codex/method-guide)
  consCap?: string; // 사진 설명 (고려할 점이 보이는 장면)
  consAlt?: string; // 사진 대체 글 — 결론(consCap) 대신 사진에 보이는 것 (03 #8)
};

/** 「설치까지」 4단계 실사 — 방식 공통 (Codex 생성) */
export const STEP_IMG = ["/media/guide/step-measure.webp", "/media/guide/step-make.webp", "/media/guide/step-install.webp", "/media/guide/step-care.webp"];

const COMMON_FAQ = [
  { q: "레일 청소는 어떻게 하나요?", a: "낮은 바닥 레일은 청소기 솔로 한 번 훑으면 돼요. 레일 홈이 얕아 청소기 솔이 바닥까지 닿아요." },
  { q: "유리가 깨지면 위험하지 않나요?", a: "OPK 문 유리는 깨지면 잘게 부서지는 강화유리예요. 두께는 8~11mm예요. 깨지면 그 문짝만 바꿀 수 있어요." /* (가) PH-045 */ },
  { q: "이사 갈 때 떼어 갈 수 있나요?", a: "프레임과 문짝은 떼어 갈 수 있지만, 새 집 입구 크기에 맞춰 레일과 문틀을 다시 맞춰야 할 수 있어요. 상담 때 함께 봐 드려요." },
];
/** 03 #45: 벽 · 천장 속에 넣는 방식은 이사 답을 따로 (묻은 부품은 남음) */
const moveFaq = (faq: { q: string; a: string }[], a: string) => faq.map((f) => (f.q === COMMON_FAQ[2].q ? { q: f.q, a } : f));

// 가격(price)에 들어가는 것: 제품 · 설치비 · 부가세 포함 — (가) PH-040
/** 03 #1 · 04 #2: 첫 화면 가격 한 줄 — 「3짝 / 폭 2.4m 기준 약 250만원대부터」 → 「약 250만원대부터 (3짝, 폭 2.4m, 설치비 포함)」 */
export function priceLine(price: string, more?: string) {
  const m = price.match(/^(.*?) 기준 (약 [^(]+?)(?: \((.+)\))?$/);
  if (!m) return more ? `${price} (${more})` : price;
  return `${m[2]} (${[m[1].replace(" / ", ", "), "설치비 포함", m[3], more].filter(Boolean).join(", ")})`;
}
export const methodGuide: Record<string, MethodGuide> = {
  "perfect-sliding": {
    price: "3짝 / 폭 2.4m 기준 약 250만원대부터",
    size: { w: "1.8~4.2m", h: "최대 2.7m", side: "열린 문짝이 모일 자리 (입구 폭의 약 1/3)" },
    install: { make: "실측 후 약 2주", day: "반나절~하루", work: "천장에 레일을 달고 바닥에 낮은 레일을 깔아요. 있던 문을 떼어 내야 하면 하루 더 걸려요." },
    cons: ["활짝 열어도 문짝이 모인 1/3은 막혀 있어요", "문짝이 3짝이라 2연동 슬라이딩 도어(2짝, 약 170만원대부터)보다 가격이 높아요"],
    life: [{ k: "손끼임", v: "끝에서 천천히 멈춰요" }, { k: "소음", v: "닫힐 때 바퀴 소리가 작아요" /* 11-19 03 #10: 측정 조건이 없어 수치 뺌 (가) PH-056 */ }, { k: "틈바람", v: "문짝 사이 털 막이(모헤어)가 바람과 냄새를 줄여요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ,
    consImg: "/media/guide/ps-cons.webp",
    consCap: "문짝 3장이 모인 쪽",
    consAlt: "활짝 연 퍼펙트 슬라이딩 도어, 문짝 3장이 한쪽에 겹쳐 선 모습",
  },
  "two-panel-sliding": {
    price: "2짝 / 폭 1.8m 기준 약 170만원대부터",
    size: { w: "1.2~2.8m", h: "최대 2.7m", side: "열린 문짝이 겹칠 자리 (입구 폭의 약 1/2)" },
    install: { make: "실측 후 약 2주", day: "반나절", work: "천장에 레일을 달고 바닥에 낮은 레일을 깔아요." },
    cons: ["열어도 입구의 절반은 문짝이 겹쳐 막혀 있어요"],
    life: [{ k: "손끼임", v: "양쪽 끝에서 천천히 멈춰요" }, { k: "소음", v: "바퀴 소리가 작아요" }, { k: "틈바람", v: "문짝 사이 털 막이(모헤어)가 바람을 줄여요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ,
    consImg: "/media/guide/tp-cons.webp",
    consCap: "열어도 입구 절반은 문짝이 겹쳐요",
  },
  "bi-parting-sliding": {
    price: "2짝 / 폭 1.8m 기준 약 200만원대부터",
    size: { w: "1.4~3.6m", h: "최대 2.7m", side: "양옆 벽에 각 문짝 폭만큼 빈 벽" },
    install: { make: "실측 후 약 2주", day: "반나절~하루", work: "입구보다 넓게 천장에 레일을 달고 바닥에 낮은 레일을 깔아요." },
    cons: ["양옆 벽에 가구나 스위치가 있으면 문짝이 가릴 수 있어요"],
    life: [{ k: "손끼임", v: "가운데에서 만날 때 천천히 닫혀요" }, { k: "소음", v: "바퀴 소리가 작아요" }, { k: "틈바람", v: "가운데 맞닿는 면의 털 막이가 바람을 줄여요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ,
    consImg: "/media/guide/bp-cons.webp",
    consCap: "열린 문짝이 양옆 벽 앞으로 가요",
  },
  pocket: {
    price: "1짝 / 폭 0.9m 기준 약 150만원대부터 (벽 공사비 따로)" /* (가) PH-046 공사 담당 · 비용 */,
    size: { w: "0.7~1.2m (1짝)", h: "최대 2.4m", side: "문 폭만큼의 옆 벽, 벽 두께 120mm 이상" /* (가) PH-016 */ },
    install: { make: "실측 후 약 2~3주", day: "벽 공사까지 2~3일", work: "벽 속에 문이 들어갈 틀을 넣고 벽을 다시 마감해요. 인테리어 공사 때 함께 하면 좋아요." },
    cons: ["이미 마감된 벽이면 벽을 다시 만드는 공사가 필요해요", "문이 들어가는 벽에는 콘센트나 선반을 달 수 없어요"],
    life: [{ k: "손끼임", v: "벽 속으로 들어갈 때 천천히 멈춰요" }, { k: "소음", v: "바퀴 소리가 작아요" }, { k: "공간", v: "열면 문이 벽 속에 들어가 자리를 차지하지 않아요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: moveFaq(COMMON_FAQ, "문짝은 떼어 갈 수 있어요. 벽 속에 넣은 틀은 벽과 함께 남아서, 새 집에는 틀을 다시 넣어야 해요."),
    consImg: "/media/guide/pk-cons.webp",
    consCap: "문짝이 벽 속으로 들어가요",
  },
  "hidden-hanger": {
    price: "1짝 / 폭 1.0m 기준 약 160만원대부터 (천장 공사비 따로)" /* (가) PH-046 */,
    size: { w: "0.8~1.6m (1짝)", h: "최대 2.6m", side: "옆 벽에 문짝 폭만큼 빈 벽" },
    install: { make: "실측 후 약 2~3주", day: "천장 공사까지 1~2일", work: "천장 안에 레일을 넣는 공사를 해요. 바닥 공사는 없어요." },
    cons: ["천장 속에 레일을 넣을 높이(약 60mm)가 필요해요", "바닥에 잡아 주는 레일이 없어 아래쪽이 약간 흔들릴 수 있어요"],
    life: [{ k: "문턱", v: "바닥에 레일과 문턱이 없어 로봇청소기와 휠체어도 편해요" }, { k: "손끼임", v: "끝에서 천천히 멈춰요" }, { k: "소음", v: "바퀴가 천장 속에 있어 소리가 작아요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: moveFaq(COMMON_FAQ.slice(1), "문짝은 떼어 갈 수 있어요. 천장 안에 넣은 레일은 천장과 함께 남아요."),
    consImg: "/media/guide/hh-cons.webp",
    consCap: "바닥에 레일이 없어 아래쪽을 잡아 주는 것이 없어요",
  },
  folding: {
    price: "4짝 / 폭 2.4m 기준 약 280만원대부터",
    size: { w: "1.8~4.8m", h: "최대 2.6m", side: "접힌 문짝이 설 자리 (문짝 수 × 약 60mm) / 방 쪽으로 펼쳐질 여유" },
    install: { make: "실측 후 약 2~3주", day: "하루", work: "천장 레일과 바닥 홈" },
    cons: ["접힐 때 문짝이 방 쪽으로 튀어나와 앞에 가구를 두기 어려워요", "문짝이 많아 손잡이 쪽 한 짝만 쓰기는 불편해요"],
    life: [{ k: "손끼임", v: "경첩 부분에 손끼임 방지 고무가 있어요" }, { k: "틈바람", v: "문짝 사이 털 막이(모헤어)가 바람을 줄여요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ,
    consImg: "/media/guide/fd-cons.webp",
    consCap: "접힌 문짝이 방 쪽으로 나와요",
  },
  pivot: {
    price: "1짝 / 폭 1.2m 기준 약 220만원대부터",
    size: { w: "0.9~1.6m", h: "최대 3.0m", side: "문 앞뒤로 문 폭의 약 2/3" /* (가) PH-042 */ },
    install: { make: "실측 후 약 3주", day: "하루", work: "바닥과 천장에 축을 고정해요. 바닥에는 축을 고정하는 작은 홈을 내요." /* (가) PH-043 */ },
    cons: ["문이 도는 자리(문 폭의 약 2/3)에는 가구를 둘 수 없어요", "바람이 센 현관이면 문이 바람에 밀리지 않게 잡아 주는 장치(도어 클로저)를 더할 수 있어요. 비용은 상담 때 알려 드려요."],
    life: [{ k: "닫힘", v: "자동으로 가운데 멈추는 축" }, { k: "손끼임", v: "축 쪽 틈 보호" }, { k: "크기", v: "문 한 장 폭 최대 1.6m" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ.slice(1),
    consImg: "/media/guide/pv-cons.webp",
    consCap: "문이 도는 자리는 비워 둬요",
  },
  swing: {
    price: "1짝 / 폭 0.9m 기준 약 90만원대부터",
    size: { w: "0.7~1.0m", h: "최대 2.4m", side: "문이 열리는 방향에 문 폭만큼 여유" },
    install: { make: "실측 후 약 2주", day: "반나절", work: "문틀째 달아요. 있던 문틀을 떼어 내야 하면 시간이 더 걸려요." /* (가) 철거 추가 기간 — 장부 번호 없음 */ },
    cons: ["문이 열리는 자리에는 물건을 둘 수 없어요"],
    life: [{ k: "밀폐", v: "닫으면 문틀에 꼭 맞아 욕실과 파우더룸에 좋아요" }, { k: "습기", v: "알루미늄 프레임이라 습기에 강해요" }, { k: "손끼임", v: "경첩 쪽에 손끼임 방지 캡이 있어요" }],
    warranty: "부품 5년 / 설치 2년" /* (가) PH-014 */,
    faq: COMMON_FAQ.slice(1),
    consImg: "/media/guide/sw-cons.webp",
    consCap: "문이 열리는 자리는 비워 둬요",
  },
};
