# 사이트 부품 ↔ SEED 부품 매칭 (2026-11-23)

판정: **적용** = SEED 부품으로 교체 완료 · **적용 예정** = 맞음, 다음 묶음에서 교체 · **커스텀** = SEED 모양이 기획 의도와 달라 OPK 토큰으로 직접(기록 custom-registry.md) · **해당 없음** = SEED 에 맞는 부품 없음(OPK 고유)

| 사이트 부품 | 어디 | SEED 후보 | 판정 | 메모 |
|---|---|---|---|---|
| 입력칸 · 여러 줄 입력 | 상담 · 파트너 폼 | TextField / Textarea | ✅ 적용 | C2 직각 · 56px |
| 라디오(상담 방법 · 시간) | 상담 폼 | RadioGroup | ✅ 적용 | 원형 유지 |
| 고르는 칩(공간 · 업체 유형 · 샘플) | 두 폼 | Chip.Toggle / Chip.RadioItem | ✅ 적용 | C3 직각 · 잉크 |
| 동의 체크 | 두 폼 | Checkbox | ✅ 적용 | C4 초록 + 검정 체크 |
| 오류 요약 | 두 폼 | Callout(critical) | ✅ 적용 | |
| 「확인 중」 표시 | 엔터프라이즈 · 방침 · 문의 | Badge | ✅ 적용(CSS) | C5 |
| 날짜 칸 | 상담 폼 | TwoWeekDatePicker | ✅ 적용 | 2주 달력 · 지난 날짜 막음 · 숨은 칸으로 제출 |
| 선택 목록(관심 방식 · 비교 디자인) | 상담 폼 · 문 방식 비교 | Select | ✅ 적용 | 폼 제출 · 비교 표 연동 확인 |
| 파일 첨부(명함 · 도면) | 파트너 폼 | AttachmentField | ✅ 적용 | 파일 이름 · 지우기 · 폼 제출 확인 |
| 보기 탭(여는 방식 / 디자인) | /doors | Tabs | ✅ 적용 | 화살표 키 · 탭 의미, 2px 잉크 밑줄(커스텀) |
| 거르기 칩(공간 · 자료 분류) | /doors · 자료실 | ChipTabs | ✅ 적용 | 직각 44 · 고르면 잉크 |
| 열고 닫는 정보 줄(SubBox) | 서브 페이지 전반 | Accordion | ✅ 적용 | 겉모양(+/− · 4칸 dt/dd) 그대로, 동작만 SEED |
| 자료 목록 | 자료실 | List | 커스텀 유지 | PC 는 표, 폰은 한 줄 카드 — List 로 바꾸면 같은 목록 두 벌 |
| 맞춤 옵션 패널 | 디자인 상세 | ResponsiveSidePanel (768↑ 옆 패널 · 아래는 시트) | ✅ 적용 | 포커스 가둠 · Esc · 손잡이, 옵션 유지 |
| 패널 안 옵션(색 · 유리 · 손잡이) | 맞춤 패널 | Chip.RadioItem · Chip.Toggle | ✅ 적용 | 색 견본 동그라미 = 커스텀 |
| 떠 있는 「맞춤 옵션」 | 디자인 상세 | ExtendedFab · ContextualFloatingButton | 커스텀 | 직각 · 1px 선 결 유지(V7) |
| ↓/↑ 버튼 | 전 페이지 | FloatingActionButton | 커스텀 | 36px 네모 |
| 완료 알림 | 폼 접수 뒤 | Snackbar | 검토 | 지금 완료 상자 — 화면 이동이 있어 상자가 맞음 |
| 사진 로딩 | 카드 · 큰 사진 | Skeleton | 검토 | |
| 버튼 [글 \| →] | 전 페이지 51곳 | ActionButton | 커스텀 | C1 시안 고유 |
| 글 링크(VIEW MORE · 파트너 문의 →) | 홈 등 | TextButton | 검토 | |
| 헤더 · 전체 메뉴 | 전 페이지 | TopNavigation(앱용) | 해당 없음 | 4칸 격자 웹 헤더 |
| 이동 경로 · 같은 묶음 목록 | 서브 머리 | — | 해당 없음 | |
| 서브 머리 · 구간 머리 · 카드 · 띠 · 페이저 | 서브 페이지 | — | 해당 없음 | OPK 고유 레이아웃(토큰만 적용) |
| 홈 슬라이드 · 점 | 홈 | — | 해당 없음 | |
| 표(동의 · 규격) | 폼 · 엔터프라이즈 | — | 해당 없음 | 토큰만 |
| 3D 체험 | /experience | — | 해당 없음 | |

## PC 웹 (SEED 반응형)
SEED 는 모바일 우선 반응형: 폭 기준 base 0 · sm 480 · md 768 · lg 1280 · xl 1440, 부품 크기 `responsive` 값, PC 부품(Side Panel · Menu · Popover · Help Bubble Tooltip · Table Pagination).
- 적용: 맞춤 패널 = ResponsiveSidePanel(md 768 이상 옆 패널 480px, 아래는 시트) — 1280 캡처로 확인
- 정함(11-23): 배치 전환은 900 유지(820/920 비교 캡처 — 4칸은 태블릿 폭에서 카드 글이 4~5자씩 끊김), SEED 폭 기준은 부품 전환에만 → custom-registry T9
- 검토(PC): 헤더 펼침 메뉴는 4칸 메가 메뉴라 SEED Menu(작은 동작 목록)와 맞지 않음 → 해당 없음. 자료실 자료가 20건을 넘으면 Table Pagination
