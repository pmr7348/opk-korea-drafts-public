/**
 * 쇼룸 데이터 (Docs/prd-06-showroom.md 8장).
 * status 를 "open" 으로 바꾸면 오픈 안내 · 접수 완료 문구가 운영 중 버전으로 바뀐다.
 */
import { draft } from "./draft";

export const showroom: {
  status: "preopen" | "open";
  openDate: string;
  address: string | null;
  hours: string | null;
  duration: string | null;
  exhibits: string | null;
  map: string;
} = {
  status: "preopen",
  openDate: "2026년 12월", // 년·월 사이에서 줄이 바뀌지 않게 no-break space
  address: "경기 파주시 오도로 33",
  hours: draft("화~토 10:00~18:00 · 예약제"),   // 가데이터
  duration: draft("약 60분"),                     // 가데이터
  exhibits: draft("도어 시스템 8종 실물 전시"),   // 가데이터
  map: "https://map.naver.com/p/search/%EA%B2%BD%EA%B8%B0%20%ED%8C%8C%EC%A3%BC%EC%8B%9C%20%EC%98%A4%EB%8F%84%EB%A1%9C%2033",
};

/** 볼 수 있는 것 — "양방향 감속"은 쇼룸에서 볼 수 있는 항목으로만 쓴다 */
export const seeItems = [
  { key: "models", title: "전시 모델", desc: "도어 방식별 실물을 나란히 열고 닫아 봅니다.", photo: "/media/showroom.jpg" },
  { key: "link", title: "연동 움직임", desc: "한 짝만 밀어도 나머지가 따라오는 연동을 직접 느껴 봅니다.", photo: "/media/sys-3-doors.jpg" },
  { key: "damping", title: "양방향 감속", desc: "세게 밀어도 끝에서 천천히 멈추는 감속을 확인합니다.", photo: "/media/sys-2-doors.jpg" },
  { key: "finish", title: "하부 가이드와 상부 마감", desc: "하부 가이드와 천장 쪽 레일 마감을 가까이에서 봅니다.", photo: "/media/card-hardware.jpg" },
  { key: "paint", title: "프로파일 도장", desc: "프레임 도장을 손으로 만져 보고 비교합니다.", photo: "/media/sys-swing.jpg" },
];

export const visitFlow = [
  { no: "01", title: "도어 시연", desc: "현장에 맞는 도어를 실물로 열고 닫아 봅니다." },
  { no: "02", title: "현장 상담", desc: "도면과 현장 사진을 함께 보며 방식과 사양을 정합니다." },
  { no: "03", title: "견적", desc: "상담한 사양과 수량으로 견적을 보내 드립니다." },
];

export const VISITOR_TYPES = ["시공업체", "건설사 · 대기업", "인테리어 · 설계", "개인"] as const;
export const TIME_SLOTS = ["오전", "오후"] as const;
