import { SHOW_DRAFT } from "./draft";
/**
 * 회사 > 브랜드 소개 > [브랜드]. 여기에 항목을 추가하면 메뉴 · 목록 · 상세 페이지가 자동으로 생깁니다.
 */
export type Brand = {
  slug: string;
  name: string;
  tier: string;
  logo?: string;
  lead: string;
  headline: [string, string?];
  body: string[];
  points: [string, string][];
  /** 상세 페이지에 OPK DE 도어 8종 목록 표시 */
  showDoors?: boolean;
};

export const brands: Brand[] = [
  {
    slug: "opk-de",
    name: "OPK DE",
    tier: "OPK KOREA의 도어 시스템 브랜드",
    logo: "/media/de/opk-de-mark.png",
    lead: "OPK KOREA가 전개하는 도어 시스템 브랜드. OPK Perfect System을 바탕으로 한국의 공간에 맞는 도어 8종을 소개합니다.",
    headline: ["보이는 디자인,", "보이지 않는 기술"],
    body: [
      "OPK DE는 OPK KOREA가 전개하는 도어 시스템 브랜드입니다. 정밀한 하드웨어, 간결한 디자인, 유연한 공간 구성을 브랜드의 중심에 둡니다.",
      "OPK Europe의 제품군과 Perfect System을 바탕으로, 한국의 현관, 거실, 드레스룸에 맞는 도어를 제안합니다.",
    ],
    points: [
      ["OPK Perfect System", "레일과 하드웨어가 보이지 않는 OPK의 슬라이딩 시스템을 기반으로 합니다."],
      ["8가지 도어", "퍼펙트 슬라이딩부터 포켓, 행거, 폴딩, 피벗, 여닫이까지, 공간에 맞는 문을 만듭니다."],
      ["한국 현장 지원", "파주 쇼룸과 시공 지원으로 한국의 주거·상업 공간에 맞춰 제안합니다."],
    ],
    showDoors: true,
  },
];
/** 본사 승인 전 비공개 — HELD · TÜRWELT · Mortensen은 중국 본사 승인 후 브랜드관 오픈 (2026-10 회의) */
export const pendingBrands = ["HELD", "TÜRWELT", "Mortensen"] as const;
export const getBrand = (s: string) => brands.find((b) => b.slug === s);

export type Case = { id: string; title: string; type: string; size: string; product: string; finish: string; region: string };
export const cases: Case[] = [
  { id: "c01", title: "신축 아파트 현관", type: "아파트", size: "84㎡", product: "perfect-sliding", finish: "무광 블랙 · 투명 유리", region: "경기" },
  { id: "c02", title: "신축 아파트 현관", type: "아파트", size: "59㎡", product: "hanger-hidden", finish: "화이트 · 모루 유리", region: "서울" },
  { id: "c03", title: "리모델링 거실 파티션", type: "아파트", size: "114㎡", product: "synchro", finish: "다크그레이 · 투명", region: "인천" },
  { id: "c04", title: "단독주택 현관", type: "주택", size: "—", product: "perfect-sliding", finish: "무광 블랙 · 브론즈", region: "경기" },
  { id: "c05", title: "드레스룸 포켓 도어", type: "아파트", size: "84㎡", product: "pocket", finish: "화이트", region: "서울" },
  { id: "c06", title: "오피스 회의실", type: "상업", size: "—", product: "2-doors", finish: "무광 블랙 · 투명", region: "서울" },
];

export type DownloadType = { slug: string; name: string; en: string; desc: string; later?: boolean };
export const downloadTypes: DownloadType[] = [
  { slug: "catalog", name: "카탈로그", en: "Catalog", desc: "제품 라인업과 사양을 담은 PDF" },
  { slug: "manual", name: "시공 설명서", en: "Install guide", desc: "도어별 설치 순서와 주의 사항" },
  { slug: "cad", name: "도면 / CAD", en: "Drawings", desc: "평면 · 단면도 DWG, PDF" },
  { slug: "video", name: "영상 · 튜토리얼", en: "Video", desc: "동작 · 설치 · 사용 영상" },
  { slug: "glossary", name: "부품 용어집", en: "Glossary", desc: "중문 하드웨어 구성품 이름과 역할" },
  { slug: "certificate", name: "인증서", en: "Certificates", desc: SHOW_DRAFT ? "KC 인증 진행 중 · 확보 후 공개" : "준비 중", later: true }, // 가데이터 · D8 근거 확인 전
];

export type DownloadItem = { type: string; title: string; product: string; format: string; size: string };
export const downloads: DownloadItem[] = [
  { type: "catalog", title: "OPK Perfect System 2025(본사)", product: "전체", format: "PDF", size: "268쪽" },
  { type: "manual", title: "3연동 중문 시공 설명서", product: "퍼펙트 슬라이딩 도어", format: "PDF", size: "—" },
  { type: "manual", title: "행거 도어 시공 설명서", product: "행거 도어(히든 도어)", format: "PDF", size: "—" },
  { type: "manual", title: "포켓 도어 시공 설명서", product: "포켓 도어", format: "PDF", size: "—" },
  { type: "cad", title: "3연동 중문 평면 · 단면", product: "퍼펙트 슬라이딩 도어", format: "DWG", size: "—" },
  { type: "cad", title: "행거 도어 평면 · 단면", product: "행거 도어(히든 도어)", format: "DWG", size: "—" },
  { type: "cad", title: "양개 슬라이딩 도어 평면 · 단면", product: "양개 슬라이딩 도어", format: "DWG", size: "—" },
  { type: "video", title: "퍼펙트 슬라이딩 도어 동작", product: "퍼펙트 슬라이딩 도어", format: "MP4", size: "0:20" },
  { type: "video", title: "3연동 중문 설치(한국어)", product: "퍼펙트 슬라이딩 도어", format: "MP4", size: "5:53" },
  { type: "video", title: "2연동 중문 설치(한국어)", product: "2연동 슬라이딩 도어", format: "MP4", size: "3:36" },
  { type: "video", title: "4연동 중문 설치(한국어)", product: "퍼펙트 슬라이딩 도어", format: "MP4", size: "—" },
  { type: "video", title: "양개 도어 알루미늄 · 유리 결합(한국어)", product: "양개 슬라이딩 도어", format: "MP4", size: "2:26" },
  { type: "video", title: "포켓 도어 설치(영한 자막)", product: "포켓 도어", format: "MP4", size: "4:29" },
  { type: "video", title: "히든 도어 설치(영한 자막)", product: "행거 도어(히든 도어)", format: "MP4", size: "3:52" },
  { type: "video", title: "폴딩 도어 설치(영한 자막)", product: "폴딩 도어", format: "MP4", size: "5:16" },
  { type: "video", title: "편심 피벗 도어 설치(영한 자막)", product: "피벗 도어(중앙)", format: "MP4", size: "3:31" },
  { type: "video", title: "중앙 피벗 도어 설치(영한 자막)", product: "피벗 도어(중앙)", format: "MP4", size: "3:31" },
  { type: "video", title: "양방향 소프트클로징", product: "전체", format: "MP4", size: "0:15" },
];

export const glossary = [
  // 공통 구동부
  ["상부 레일", "Top rail", "문짝의 무게를 받는 천장 쪽 레일. 롤러가 이 안을 주행"],
  ["롤러(호차)", "Roller / Carrier", "레일 안에서 굴러 문짝을 움직이는 바퀴 어셈블리"],
  ["행거박스", "Hanger box", "문짝을 상부 레일의 롤러와 결합하는 부품"],
  ["댐퍼", "Damper", "문이 끝에서 천천히 멈추게 하는 장치"],
  ["스토퍼", "Stopper", "문짝이 최대로 이동하는 위치를 정하는 부품"],
  ["하부 핀 가이드", "Floor guide", "바닥에서 문짝의 좌우 흔들림을 잡는 작은 핀"],
  ["캐치 · 래치", "Catch / Latch", "닫힌 문을 잡아 두는 임시 잠금장치(선택)"],
  // 연동 · 양개
  ["연동 벨트", "Synchro belt", "여러 문짝을 함께 움직이게 하는 고무·타이밍 벨트"],
  ["벨트 클램프", "Belt clamp", "연동 벨트 끝을 문짝에 고정"],
  ["동시 연동 와이어", "Synchro wire", "양개 연동에서 좌우 문의 움직임을 연결"],
  ["시공 지그", "Jig", "벨트 커팅·위치 잡기를 돕는 시공 보조 도구"],
  // 포켓 · 히든 · 행거
  ["포켓 프레임", "Pocket frame", "문이 들어가는 벽 내부 구조"],
  ["레일 서포트", "Rail support", "포켓 안의 상부 레일을 지지"],
  ["레일 커버", "Rail cover", "행거와 레일을 가리는 마감재"],
  ["안티리프트 클립", "Anti-lift clip", "문짝이 레일에서 들리는 것을 방지"],
  ["세이프티 스토퍼", "Safety stopper", "롤러가 레일 끝을 벗어나는 것을 방지"],
  // 스윙 · 피벗 · 폴딩
  ["힌지(경첩)", "Hinge", "문틀과 문짝을 연결하는 회전축"],
  ["유압 힌지", "Hydraulic hinge", "힌지에 도어클로저·댐퍼 기능을 더한 부품"],
  ["상부 · 하부 피벗", "Pivot", "피벗 도어의 위아래 회전축"],
  ["폴딩 힌지", "Folding hinge", "이웃한 두 문짝을 연결해 접히게 함"],
];

export const audiences = [
  { slug: "installer", name: "시공사", needs: "사양 · 시공 난이도 · 바로 견적", links: [["/systems/perfect-sliding", "퍼펙트 슬라이딩 도어 사양"], ["/downloads/manual", "시공 설명서"], ["/systems/calculator", "문 폭 계산기"], ["/cases/education", "시공 교육"]] },
  { slug: "builder", name: "건설사", needs: "신뢰 · 납품 실적 · 대량 공급", links: [["/company/global", "OPK 글로벌"], ["/cases", "시공 사례"], ["/quote?type=bulk", "대량 공급 문의"], ["/downloads/certificate", "인증서"]] },
  { slug: "interior", name: "인테리어", needs: "옵션 · 납기", links: [["/systems/options", "옵션 가이드"], ["/downloads/catalog", "카탈로그"], ["/showroom", "쇼룸 방문"]] },
  { slug: "architect", name: "설계사", needs: "도면 · CAD · 사양", links: [["/downloads/cad", "도면 / CAD"], ["/systems/compare", "사양 비교표"], ["/quote?type=tech", "기술 상담"]] },
] as const;

export const companyPages = {
  global: { title: "OPK 글로벌", en: "OPK Global" },
  europe: { title: "OPK Europe", en: "OPK Europe GmbH" },
  history: { title: "연혁", en: "History" },
  manufacturing: { title: "제조 · 연구", en: "Manufacturing & R&D" },
  korea: { title: "OPK 코리아", en: "OPK Korea" },
  dealer: { title: "파트너 모집", en: "Partnership" },
  location: { title: "오시는 길", en: "Location" },
} as const;
