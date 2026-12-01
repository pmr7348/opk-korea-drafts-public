/**
 * 11-17: 디자인 상세 「소비자가 결정할 때 묻는 정보」 — ⚠ 가안(임시) 데이터. 실제 유리 성능 · 관리법 · 옵션 영향은 OPK 확인 후 교체.
 * 화면에는 「예시 · 확정 전」 표시가 붙는다 (methodGuide 의 GUIDE_DRAFT 와 같이 움직임).
 * 사진: Codex 생성 (_assets/sources/image-codex/design-detail) → public/media/detail
 */

/** 유리 — 클로즈업 실사 · 낮/밤에 안이 비치는 정도 · 관리법 · 자주 묻는 질문 */
export const GLASS: Record<string, { img: string; day: string; night: string; care: string[]; faq: { q: string; a: string } }> = {
  "투명 유리": {
    img: "/media/detail/glass-clear.webp",
    day: "건너편이 그대로 보여요",
    night: "불 켠 쪽이 훤히 보여요",
    care: ["마른 극세사 천으로 닦아요.", "얼룩은 물이나 유리 세정제를 조금 묻혀 닦아요.", "연마제와 철수세미는 쓰지 않아요."],
    faq: { q: "손자국이 잘 보이지 않나요?", a: "투명 유리는 빛을 받으면 손자국이 보일 수 있어요. 손잡이 쪽만 가끔 마른 천으로 닦으면 돼요." },
  },
  "샤틴(불투명) 유리": {
    img: "/media/detail/glass-satin.webp",
    day: "건너편 사람은 윤곽만 보여요", // 04 #39: 유리 칸 「실루엣만 흐릿하게」와 겹치지 않게
    night: "불 켠 쪽 형태가 조금 비쳐요",
    care: ["거친 면(안쪽)은 물걸레로 가볍게 닦아요.", "기름 얼룩은 중성세제를 묻혀 닦아요.", "스티커와 테이프는 붙이지 않아요."],
    faq: { q: "샤틴 유리에 얼룩이 남지 않나요?", a: "손이 닿는 거친 면에 기름 얼룩이 남을 수 있어요. 중성세제를 묻힌 천으로 닦으면 지워져요." },
  },
  "브론즈 유리": {
    img: "/media/detail/glass-bronze.webp",
    day: "건너편이 갈색 톤으로 비쳐 보여요",
    night: "불 켠 쪽 안이 비쳐 보여요", // (가) PH-048
    care: ["마른 극세사 천으로 닦아요.", "얼룩은 물이나 유리 세정제를 조금 묻혀 닦아요.", "강한 산성 세제와 알칼리 세제는 쓰지 않아요."],
    faq: { q: "브론즈 유리는 집이 어두워 보이지 않나요?", a: "빛이 통과하지만 투명 유리보다는 덜 밝아요. 햇빛이 강한 거실에서는 눈부심이 줄어요." /* (가) PH-048 투과율 */ },
  },
  "플루트(물결) 유리": {
    img: "/media/detail/glass-flute.webp",
    day: "형태가 세로 결로 흐릿하게 보여요",
    night: "빛과 색만 비쳐요",
    care: ["결 방향(세로)으로 닦아요.", "홈의 먼지는 부드러운 솔로 털어요.", "물기는 바로 마른 천으로 닦아요."],
    faq: { q: "물결 유리는 청소가 어렵지 않나요?", a: "결 방향으로 닦으면 쉬워요. 홈에 먼지가 쌓이면 부드러운 솔로 한 번 털어 주세요." },
  },
  아트글라스: {
    img: "/media/detail/glass-art.webp",
    day: "무늬에 따라 달라요",
    night: "무늬에 따라 달라요",
    care: ["마른 천으로 무늬 결을 따라 닦아요.", "무늬 홈은 부드러운 솔로 털어요.", "연마제는 쓰지 않아요."],
    faq: { q: "아트글라스 무늬는 고를 수 있나요?", a: "무늬 샘플 중에서 골라요. 쇼룸이 열리면 실물로도 볼 수 있어요. 무늬에 따라 제작 기간이 조금 늘 수 있어요." },
  },
};

/** 손잡이 — 클로즈업 실사 · 쓰는 느낌 */
export const HANDLE: Record<string, { img: string; feel: string }> = {
  "일자 손잡이": { img: "/media/detail/handle-bar.webp", feel: "손잡이가 길어서 키와 상관없이 잡기 편해요" },
  "매립 손잡이": { img: "/media/detail/handle-recessed.webp", feel: "튀어나오지 않아 옷이나 가방이 걸리지 않아요" },
  "손잡이 없음": { img: "/media/detail/handle-none.webp", feel: "프레임 옆 홈을 잡아 열어요. 문 면에 튀어나온 게 없어요" },
};

/** 프레임 색 → 어울리는 인테리어 톤 (바닥 · 벽 · 가구) + 한 줄 */
export const FRAME_PAIR: Record<string, { floor: [string, string]; wall: [string, string]; furniture: [string, string]; line: string }> = {
  "밀크 화이트": { floor: ["밝은 오크", "#d8bf9c"], wall: ["웜 화이트", "#f3efe8"], furniture: ["린넨 베이지", "#e3d9c8"], line: "밝은 나무 바닥과 흰 벽 집에서는 문이 눈에 덜 띄어요" },
  "라이트 그레이": { floor: ["애쉬 그레이 원목", "#bdb3a5"], wall: ["쿨 화이트", "#eef0ef"], furniture: ["스톤 그레이", "#c6c4bf"], line: "회색 톤 마감이나 대리석과 잘 어울려요" },
  실버: { floor: ["내추럴 오크", "#cfae84"], wall: ["오프 화이트", "#f1eee8"], furniture: ["라이트 그레이", "#cfcfcc"], line: "내추럴 오크 바닥과 흰 벽 집에 잘 어울려요" },
  "샌드 베이지": { floor: ["허니 오크", "#c99c68"], wall: ["샌드 화이트", "#efe6d8"], furniture: ["카멜 / 테라코타", "#b98a62"], line: "따뜻한 나무색이나 베이지 톤 집과 잘 맞아요" },
  아이보리: { floor: ["밝은 오크", "#d8bf9c"], wall: ["크림", "#f2ead9"], furniture: ["아이보리 패브릭", "#e9e1d0"], line: "크림 톤 벽과 색이 비슷해 튀지 않아요" },
  브론즈: { floor: ["내추럴 오크", "#cfae84"], wall: ["샌드 화이트", "#efe6d8"], furniture: ["린넨 / 우드", "#d9c8ad"], line: "나무색이나 베이지 톤 집에 금빛 선이 하나 생겨요" },
  "다크 브라운": { floor: ["월넛", "#7b5a3f"], wall: ["웜 그레이", "#ddd6cc"], furniture: ["가죽 브라운", "#6e4b33"], line: "월넛처럼 짙은 나무 가구와 잘 어울려요" },
  차콜: { floor: ["그레이 타일", "#a9a7a2"], wall: ["화이트", "#f2f2f0"], furniture: ["블랙 / 스틸", "#3c3d3f"], line: "회색 타일이나 검은 가구가 있는 집과 잘 어울려요" },
  블랙: { floor: ["내추럴 오크", "#cfae84"], wall: ["화이트", "#f4f3f0"], furniture: ["블랙 포인트", "#26272a"], line: "흰 벽 앞에서 검은 프레임이 또렷하게 보여요" },
};

/** 맞춤 옵션 영향 (가) PH-049 · 스마트 기능 범위 PH-050 — 옵션 이름 → 한 줄 (기본 구성과 다를 때만 보여 준다) */
/** 11-19 04 #38: 가격 기준(투명 유리 · 간살 없음)과 다른 디자인 — 가격 칸 아래 한 줄 (영향은 OPTION_IMPACT 와 같은 값) */
const PRICE_GLASS: Record<string, string> = {
  "브론즈 유리": "이 디자인은 브론즈 유리라 가격이 조금 올라요.",
  "플루트(물결) 유리": "이 디자인은 플루트(물결) 유리라 가격이 조금 올라요.",
  아트글라스: "이 디자인은 아트글라스라 가격이 올라요. 제작은 1주 더 걸려요.",
};
const PRICE_PATTERN: Record<string, string> = {
  "격자 간살": "이 디자인은 격자 간살이라 가격이 조금 올라요. 제작은 3~5일 더 걸려요.",
  "가로 간살 2개": "이 디자인은 가로 간살 2개라 제작이 3~5일 더 걸려요.",
  "세로 간살 3개": "이 디자인은 세로 간살 3개라 제작이 3~5일 더 걸려요.",
};
export function designPriceNote(base: { glass: string; pattern: string }): string | undefined {
  const s = [PRICE_GLASS[base.glass], PRICE_PATTERN[base.pattern]].filter(Boolean).join(" ");
  return s || undefined;
}

export const OPTION_IMPACT: Record<string, string> = {
  "브론즈 유리": "가격이 조금 올라요",
  "플루트(물결) 유리": "가격이 조금 올라요",
  아트글라스: "가격이 올라요. 제작은 1주 더 걸려요", // 04 #11: 한 줄 안에서 말투를 해요체로
  "가로 간살 2개": "제작이 3~5일 더 걸려요",
  "세로 간살 3개": "제작이 3~5일 더 걸려요",
  "격자 간살": "가격이 조금 올라요. 제작은 3~5일 더 걸려요",
  리모컨: "비용이 따로 들어요. 설치는 반나절 더 걸려요",
  "앱으로 열고 닫기": "비용이 따로 들어요. 설치는 반나절 더 걸려요",
  "모션 센서": "비용이 따로 들어요. 설치는 반나절 더 걸려요",
};
