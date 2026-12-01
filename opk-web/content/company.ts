/**
 * 회사 메뉴 데이터 (Docs/prd-02-company.md 8장).
 * 상태가 "confirmed"가 아닌 값은 화면에 내지 않는다 — 이대곤 님이 값을 정하면 상태만 바꾸면 된다.
 */
import { draft, visible } from "./draft";

export type Fact = "confirmed" | "checking" | "pending";

/** 회사 하위 메뉴 탭 + 다음 페이지 안내 */
export const companyTabs = [
  { key: "about", title: "OPK 소개", en: "About OPK", path: "/company" },
  { key: "history", title: "연혁", en: "History", path: "/company/history", next: { label: "어떻게 만드는지 보기", to: "manufacturing" } },
  { key: "manufacturing", title: "제조 · 연구", en: "Manufacturing & R&D", path: "/company/manufacturing", next: { label: "해외 판매 보기", to: "global" } },
  { key: "global", title: "글로벌", en: "Global", path: "/company/global", next: { label: "브랜드 소개 보기", to: "brands" } },
  { key: "brands", title: "브랜드 소개", en: "Brands", path: "/company/brands/opk-de" },
  { key: "opk-korea", title: "OPK 코리아", en: "OPK Korea", path: "/company/opk-korea" },
] as const;
export type CompanyTabKey = (typeof companyTabs)[number]["key"];
export const companyTab = (k: CompanyTabKey) => companyTabs.find((t) => t.key === k)!;

/** 핵심 숫자 — 값이 없거나 확정 전이면 칸을 렌더링하지 않는다 */
export const keyNumbers: { key: string; label: string; value: string | null; unit?: string; status: Fact; source?: string }[] = [
  { key: "founded", label: "설립", value: "1996", status: "confirmed", source: "opk.cc · opksystems.com · opksliding.com 공통" },
  { key: "employees", label: "직원 수", value: draft("1,000"), unit: "명", status: "checking" },        // 가데이터 · 후보 1,000 / 1,200 / 2,000명
  { key: "countries", label: "판매 국가", value: draft("150"), unit: "개국", status: "checking" },      // 가데이터 · 후보 100 / 150 / 159개국
  { key: "factoryZones", label: "공장 구역", value: "5", unit: "곳", status: "checking", source: "OPK 본사 사이트(opk.cc)" },
  { key: "factoryArea", label: "공장 면적", value: draft("70,000"), unit: "㎡", status: "checking" },    // 가데이터 · 후보 5만 / 7만㎡
];
export const confirmedNumbers = keyNumbers.filter((n) => visible(n.status === "confirmed") && n.value);
export const FOUNDED = 1996;

/** 연혁 후보 — 확정된 것만 표시 */
export const history: { year: string; event: string; status: Fact; photo?: string }[] = [
  { year: "1996", event: "슬라이딩 도어 롤러·댐퍼 부품 회사로 설립", status: "confirmed", photo: "/media/card-hardware.jpg" },
  { year: "2006", event: "주요 공장 완공", status: "checking" },          // 가데이터 · 연도 미확인
  { year: "2010", event: "해외 진출", status: "checking" },              // 가데이터 · 연도 미확인
  { year: "2014", event: "Perfect System 출시", status: "checking" },    // 가데이터 · 연도 미확인
  { year: "2017", event: "독일 법인 OPK Europe 설립", status: "checking" },
  { year: "2024", event: "OPK DE 출시", status: "checking" },            // 가데이터 · 연도 미확인
  { year: "2026", event: "본사 한국 법인 OPK 코리아 설립", status: "confirmed" },
  { year: "2026", event: "파주 쇼룸 개관", status: "confirmed", photo: "/media/showroom.jpg" },
];

/** 제조 공정 4단계 (조립 · 검수 사진은 확인 중 → 임시 사진) */
export const process = [
  { no: "01", title: "연구개발 · 설계", desc: "롤러, 레일, 댐퍼를 하나의 시스템으로 설계합니다.", photo: "/media/factory-1.jpg" },
  { no: "02", title: "자체 금형", desc: "부품 금형을 직접 만들어 신제품 개발과 품질을 한곳에서 관리합니다.", photo: "/media/factory-2.jpg" },
  { no: "03", title: "프레스 · 정밀 가공", desc: "알루미늄·금속 부품을 직접 가공해 치수를 맞춥니다.", photo: "/media/factory-3.jpg" },
  { no: "04", title: "조립 · 검수", desc: "부품을 시스템 단위로 조립하고 출고 전에 검수합니다.", photo: "/media/factory-4.jpg" },
];

/** 거래 시작 4단계 — 홈 '도입 과정'과 같은 데이터 */
export const onboarding = [
  { no: "01", title: "현장 정보 접수", desc: "현장 위치, 문 종류, 개구부 크기를 알려 주세요. 도면이 없어도 됩니다." },
  { no: "02", title: "상담 · 샘플", desc: "현장에 맞는 도어 방식과 하드웨어를 함께 고르고, 필요하면 샘플을 보여 드립니다." },
  { no: "03", title: "사양 · 수량별 견적", desc: "사양과 수량에 맞춰 견적을 보내 드립니다." },
  { no: "04", title: "납품 · 시공 교육", desc: "납품과 함께 처음 다루는 시공팀에 시공 방법을 교육합니다." },
];

/** 연락처 — 모두 확인 중. 값이 생기면 채우기만 하면 화면이 바뀐다 */
export const contact: { phone: string | null; email: string | null; kakao: string | null; hours: string | null; office: string | null; showroom: string | null } = {
  phone: draft("02-000-0000"),                       // 가데이터
  email: draft("contact@opk.co.kr"),                 // 가데이터
  kakao: draft("OPK 코리아"),                         // 가데이터 · 채널 링크 생기면 https 주소로
  hours: draft("평일 09:00~18:00(점심 12:00~13:00)"), // 가데이터
  office: draft("경기 파주시 오도로 33"),             // 가데이터 · 쇼룸 주소와 같다고 가정
  showroom: "경기 파주시 오도로 33",
};
export const TBA = "확인 중";

/** 브랜드 — 2차에 브랜드가 늘어도 배열에 추가만 하면 된다 */
export type BrandEntry = {
  key: string;
  name: string;
  logo: string;
  /** 한 문장 · 포지션 · 키워드 · 주요 제품은 결정 대기 → 시안 문구 */
  line: string;
  position: string | null;
  keywords: { title: string; desc: string }[];
  doors: string[];
  video?: { src: string; poster: string };
};
export const brands: BrandEntry[] = [
  {
    key: "opk-de",
    name: "OPK DE",
    logo: "/media/de/opk-de.png",
    line: "보이는 디자인, 보이지 않는 기술",
    position: null,
    keywords: [
      { title: "정밀한 하드웨어", desc: "OPK Perfect System을 그대로 씁니다." },
      { title: "간결한 디자인", desc: "레일과 하드웨어가 드러나지 않는 마감" },
      { title: "유연한 공간", desc: "여덟 가지 열림 방식으로 공간을 나눕니다." },
    ],
    doors: ["perfect-sliding", "two-panel-sliding", "bi-parting-sliding", "hidden-hanger"],
    video: { src: "/media/de/eight-applications.mp4", poster: "/media/de/eight-applications-poster.jpg" },
  },
];
export const getBrandEntry = (k: string) => brands.find((b) => b.key === k);

/** OPK 코리아 법인 정보 (법인 표현 결정 대기) */
export const corp = { name: "(주)커넥트코리아", role: "OPK 본사의 한국 법인" };
