import type { ReactElement } from "react";
import { ALL } from "./nav";
import { Checklist, Overview, Principles, Tokens } from "./pages-start";
import { Color, Elevation, Iconography, Layout, Motion, Photo, Radius, Spacing, Typography, Writing } from "./pages-foundations";
import { SiteQa } from "./pages-qa";
import { BadgePage, ButtonPage, CalloutPage, CardPage, CheckboxPage, CheckPage, ChipPage, ChoicePage, FaqPage, PlayPage, SectionHeadPage, TextFieldPage, TextLinkPage } from "./pages-components";
import { BreadcrumbPage, IconButtonPage, PaginationPage, SectionBarPage, TabsPage } from "./pages-nav";
import { ActionBarPage, FabPage, InfoRowsPage, SheetPage, SlideDotsPage, StepsPage, TablePage } from "./pages-more";
import { ComponentsOverview, FoundationsOverview } from "./pages-overview";
import { H2, PageHead, Table } from "./blocks";

function Updates() {
  return (
    <>
      <PageHead en="Updates" title="변경 기록" desc="디자인 시스템과 사이트에서 바뀐 것. 새 항목이 위에 와요. 사례마다 왜 바꿨는지는 design-system/docs/design-fixes.md (D-번호)." />
      <H2 id="log">기록</H2>
      <Table
        head={["날짜", "무엇이 바뀌었나"]}
        rows={[
          ["2026-11-27", "D-76 첫 인트로 — o 바퀴가 굴러 들어오며 로고가 생김, 8가지 방식 사진판 작은 사진 160장 추가"],
          ["2026-11-27", "D-75 이미지 다시 압축, 홈 문 디자인 큰 가로 넘김 · 무드보드 자동 넘김, 부드럽지 구간 흰 바탕, 소식 띠 잘림 없앰, 도어 이야기 사진 크게 + 모양별 드러남"],
          ["2026-11-26", "D-74 홈 세 칸이 하나씩 뒤집히며 등장, 무드보드를 꽉 찬 가로 넘김(유리 화살표)으로, 문 종류 아이콘은 올리면 문이 열림"],
          ["2026-11-26", "D-73 도어 이야기 가로 넘김 — 사진이 한 장씩 옆에서 들어오고 멈추면 양옆 여백 72 유지, 홈 피벗 문은 스크롤만큼 열림"],
          ["2026-11-26", "D-63 단계 밖 글자 크기 5곳(15 / 17 → 14 / 16) 정리, 사진 위 배지의 예전 모양 규칙을 지우고 Badge 하나로 그림(계산된 스타일 56개 같음)"],
          ["2026-11-26", "「사이트에서 쓰는 곳」에 지금 사이트 화면 22장(public/media/ds/site, 242KB) — 방식 / 공간 / 느낌 / 디자인 목록이 중문 종류 목록으로 넘어간 것에 맞춰 사용처 / 배지 18곳 / 이름(문 고르기 → 중문 종류 목록) 바로잡음. 브랜드 2차: 컴포넌트 개요 머리 겹친 유리문 6짝, /ds 첫 화면 「OPK 의 문」 사진 띠"],
          ["2026-11-26", "다솜님 결정 반영 — 「AI 연출 이미지」 배지를 쓰지 않음. 배지 반영 상태 56 → 21곳(정보 꼬리표), 가이드 / 사진 위 유리 / 점검표 문구 바로잡고, 예시는 정보 꼬리표(거실, 전시 예정, 3D)로"],
          ["2026-11-26", "브랜드 아이덴티티 — 개요 표지를 실제 문 부품(프레임 · 유리 · 손잡이 · 레일)으로 조립한 슬라이딩 도어로(열리면 뒤에 시스템), 「시스템 이해하기」 펼친 문(프레임 = 토큰, 유리 = 파운데이션, 레일 = 규칙, 손잡이 = 부품), 영문 라벨 앞 로고의 초록 반원, 바닥 「o」 + 태그라인"],
          ["2026-11-26", "개요 페이지 2개 추가(Montage 결) — 컴포넌트: 묶음별 썸네일 카드 25개(실제 부품 모양), 파운데이션: 대표 그림 + 기본 재료 10줄. 왼쪽 메뉴 맨 위 「개요 →」, 위 탭이 개요로 열림"],
          ["2026-11-26", "쓰지 않는 자주 묻는 질문 코드 정리 — EntFaq, MethodFaq(번호 01 질문, 어느 페이지에도 없음) 4곳 지움. 화면 변화 없음"],
          ["2026-11-26", "2순위 부품 7개 추가 — 시트, 아래 신청 막대, 떠 있는 버튼, 슬라이드 점, 표, 단계 표시, 정보 줄. 떠 있는 버튼 글 색, 목차, 폰 구조 · 상태 칸 손질(D-49)"],
          ["2026-11-26", "이동 부품 5개 추가 — 탭(SEED), 경로, 구간 이동 막대, 페이지네이션, 아이콘 버튼. 문서 사이트 시각 점검: 폰 표 카드형, 목록 점, 메뉴 스크롤바, 개요 숫자, 가운뎃점(D-48)"],
          ["2026-11-26", "부품 상세 13개를 한 틀(ComponentDoc)로 — 반영 상태 / 언제 쓰나 / 크기 / 상태 / 사이트에서 쓰는 곳 / 관련 부품 칸 추가, 없는 칸은 이유(D-47)"],
          ["2026-11-26", "c.css 정리 — 부품이 대신 그리게 된 자주 묻는 질문 / 꼬리표 옛 규칙 28줄 삭제, 폰 / PC 측정값 그대로(D-46)"],
          ["2026-11-26", "부품 바꾸기 2-2 — 사진 위 정보 꼬리표 21곳을 Badge 하나로. 도어 상세 사진 설명 글 12 → 13, 「이 구성으로 만든 3D」 여백 8 → 12, 자료실 영상 길이 폰 두 줄 꺾임 고침(D-45)"],
          ["2026-11-26", "부품 바꾸기 2단계 — 「AI 연출 이미지」 사진 배지 35곳을 AiBadge 하나로(옛 클래스는 자리만). 폭 98 → 101 로 한 값(D-43)"],
          ["2026-11-26", "부품 바꾸기 1단계 — 자주 묻는 질문 5곳(관리, 도어 상세, 파트너, 쇼룸, 마스터)을 FaqItem 하나로. 번호 01 → Q, 열면 × 로 통일(D-42)"],
          ["2026-11-26", "홈 무드보드 클래스 .rmb → .rmood(사례 사진판과 이름이 겹쳐 사진이 겹치던 것), 도어 공간 카드 5장 연출 사진(D-41)"],
          ["2026-11-26", "분류 이름 「여는 방식」 → 「중문 종류」, 목록 페이지 「도어 › 중문 종류」, 「느낌」 이름표 ↔ 칩 12(D-40)"],
          ["2026-11-26", "문 고르기 얇은 제목 줄 — 경로 / 제목 28 / 한 줄, 제목은 고른 조건을 따라감(D-39)"],
          ["2026-11-26", "페이지네이션 한 모양 — 테두리 / 채움 없는 숫자, 지금 쪽 검정 + 밑줄 2px, 꺾쇠 화살표(문 고르기 / 디자인 목록, D-38)"],
          ["2026-11-26", "문 고르기 목록 끝에 쇼룸 띠(다른 도어 페이지와 같은 끝맺음), 목록 → 띠 여백 120 → 200(1440)"],
          ["2026-11-26", "문 고르기(/doors/all) — 첫 화면 배너 / 「○○ 자세히 알아보기」 링크 뺌, 헤더 아래 바로 목록(D-37)"],
          ["2026-11-26", "헤더 도어 메뉴 — 공간 / 디자인 느낌 묶음과 묶음 제목 빼고 문 종류 8개만(D-36)"],
          ["2026-11-26", "홈 무드보드(느낌 5가지 연출 사진 12장, 4칸 엇갈린 판 / 유리 배지 / 누르면 문 고르기) / 도어 느낌 카드 사진 교체 / AI 사진 대체 문구 「(AI 연출 이미지)」(D-35)"],
          ["2026-11-26", "문 고르기 칩을 Chip(C01) 그대로 — 흰 바탕 / 선 #e1e1e1 / 44 / 14/500(전: 회색 면 / 36 / 400). 공간 드롭다운은 골랐을 때 흰 바탕 + 진초록 글자 / 선(D-34)"],
          ["2026-11-26", "도어 「문 고르기」(/doors/all) — 공간 드롭다운을 느낌 앞으로(사이트 결 드롭다운: 흰 목록 직각 / 줄 44 / 진초록 체크), 카드 4열 / 16개씩 쪽 넘기기(원 버튼 44), /doors 카드 / 메뉴는 조건이 걸린 채 들어감(D-33)"],
          ["2026-11-26", "디자인 수정 사례 기록 시작 — design-system/docs/design-fixes.md 에 사례마다 문제 / 고침 / 규칙 / 커밋(11-19 ~ 11-26 32건). 사이트를 고치면 이 표와 그 파일에 같이 남김"],
          ["2026-11-26", "홈 프롤로그 — 사진이 「o」 고리(롤러)로 줄어들면 초록 #6eb92b 로 덮임(D-32). 헤더 「<」 아이콘 원 버튼 — 안쪽 여백 0 / 정가운데, 꺾쇠 오른쪽 .5px 시각보정, 흰 20% + 흐림(D-31)"],
          ["2026-11-26", "결정 2가지 — 회사 숫자 구간 초록 바탕은 예외 한 곳으로 둠, 사진 위 정보 꼬리표는 배지와 같은 유리 알약(116개 한 모양). 폰 재검수: 어두운 바탕 글자 0, 신청 막대 / 떠 있는 버튼 / 마스터 / 체험 / 파트너 / 시스템 칩 등"],
          ["2026-11-26", "버튼 높이 48 한 가지, 누르는 곳 44 (117 → 0), 배지 「AI 연출 이미지」, PC 소제목 22, 폰 15 / 17px 4묶음, 흰 카드 토큰. 최종 점검: 글자 색 32 → 8, 선 20 → 11, 굵기 3가지"],
          ["2026-11-26", "마스터 페이지 색 옮기기(앱 목업 예외를 휴대폰 틀 안으로만 좁힘, 구간 바탕 #0b0c0b / #050505 → 블랙 하나), 글자 굵기 사이트 전체 400 / 500 / 600 으로(575곳)"],
          ["2026-11-25", "색 기준 2차 — 한 계열은 한 값, 단계 사이 대비 1.5배 이상. 블랙 #151715 하나, 회색 글자 #555 하나, 흰 글자 100 / 62%, 초록 글자 #478419. 원색 10개. 사이트 CSS 28개 파일 약 3,600곳을 토큰으로 옮김(글자 색 32 → 13, 선 20 → 12)"],
          ["2026-11-25", "파운데이션을 SEED 이름 규칙으로 — 토큰 이름은 SEED 그대로(--opk- 앞머리), 값은 OPK. 글자 t2 ~ t15, 간격 x1 ~ x60, duration d4 / d5. SEED 에 없는 것은 OPK 확장으로 표시"],
          ["2026-11-25", "색 정리 — 기준 5가지(역할 하나에 값 하나, 읽는 글 4.5 : 1 …)로 원색 21 → 14, 사이트 점검 글자 색 32 → 11, 바탕 64 → 9, 선 20 → 7. 빠진 값은 「정리 예정」 묶음"],
          ["2026-11-25", "디자인 시스템 시작 — SEED v3.4 연동(토큰 잇기 + 부품 11종), OPK 토큰 3단, 커스텀 부품 9종(design-system/custom), 문서 사이트 /ds"],
          ["2026-11-25", "사이트 변수 93개(13개 파일)를 OPK 원색 토큰으로 연결 — 값은 같아서 화면 변화 없음(23쪽 색 비교 0건)"],
          ["2026-11-25", "폰 문 카드 3D 열림을 ▶ 버튼 한 가지로(PlayButton 규칙), 상담 방법 카드 선택 2px(ChoiceCard 규칙)"],
        ]}
      />
    </>
  );
}

export const PAGES: Record<string, () => ReactElement> = {
  "": Overview,
  "get-started/tokens": Tokens,
  "get-started/checklist": Checklist,
  "get-started/principles": Principles,
  foundations: FoundationsOverview,
  components: ComponentsOverview,
  "foundations/color": Color,
  "foundations/typography": Typography,
  "foundations/spacing": Spacing,
  "foundations/layout": Layout,
  "foundations/radius": Radius,
  "foundations/elevation": Elevation,
  "foundations/photo": Photo,
  "foundations/iconography": Iconography,
  "foundations/motion": Motion,
  "foundations/writing": Writing,
  "components/button": ButtonPage,
  "components/text-link": TextLinkPage,
  "components/play-button": PlayPage,
  "components/chip": ChipPage,
  "components/choice-card": ChoicePage,
  "components/checkbox": CheckboxPage,
  "components/text-field": TextFieldPage,
  "components/section-head": SectionHeadPage,
  "components/card": CardPage,
  "components/badge": BadgePage,
  "components/check": CheckPage,
  "components/faq": FaqPage,
  "components/callout": CalloutPage,
  "components/tabs": TabsPage,
  "components/breadcrumb": BreadcrumbPage,
  "components/section-bar": SectionBarPage,
  "components/pagination": PaginationPage,
  "components/icon-button": IconButtonPage,
  "components/slide-dots": SlideDotsPage,
  "components/sheet": SheetPage,
  "components/action-bar": ActionBarPage,
  "components/fab": FabPage,
  "components/table": TablePage,
  "components/steps": StepsPage,
  "components/info-rows": InfoRowsPage,
  updates: Updates,
  "updates/site-qa": SiteQa,
};
export const titleOf = (slug: string) => ALL.find((i) => i.slug === slug)?.title ?? "OPK 디자인 시스템";
