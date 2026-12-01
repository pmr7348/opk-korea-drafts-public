# 작업 기록 — 기획(dasom-v2) → v3 반영

| 날짜 | 단계 | 한 일 | 결과 · 비교 |
|---|---|---|---|
| 11-23 | 0 준비 | 기획 UX 라이팅 체계(가이드 · 용어집 · copy-lint · 스킬 · 검수 에이전트) 가져옴, 계획 작성 | 기준선: 문구 1,129 · 오류 123 |
| 11-23 | 1 데이터 | content/site.ts 를 기획 값으로(448 → 899줄), v3 고유 값 유지, 기획 장부(PH) 가져와 GA 와 연결 | 오류 123 → 89 · s1-data/ (쇼룸 방문 4장면, 자료실 7 → 21건) |
| 11-23 | 2 그래픽 | 데이터가 쓰는 기획 그림 37개 + 홈 「왜」 5장 · 공간 6장, 카드용 작은 사진 | — |
| 11-23 | 3 홈 | 기획 문구 · 구성, 새 구간 「공간마다 어울리는 문」(GSpaces, SEED 칩 탭), 시각 다듬기 | 홈 오류 0 · s3-home/ (9장) |
| 11-23 | 정정 | 「Since 1978」은 숫자가 1996까지 올라가는 도중 캡처 — 실제 오류 아님, GA-57 삭제 | — |
| 11-23 | 3 도어 | 기획 문구 · 가격 · 문 찾기(DoorFinder), GNB 도어 메가 메뉴(기획 /doors/all 구성) · 폰 메뉴, 새 페이지 /doors/all(주소 필터), 홈 슬라이드 · 탭 8개 일관성, 「상담 신청」 버튼 이름 통일 | 도어 파일 오류 0 · s3-doors/ (16장) |
| 11-23 | 3 방식 | 기획 방식 상세 구성 이식: 부품 7개(FitCheck · CompareMethods · ConsultPrep · MethodGuide · FactsVisual · FeelIcon · MotionInView) + content/methodGuide.ts + 그림(guide · config/size · fit · consult), v3 결 CSS 새로 | 방식 오류 0 · s3-method/ |
| 11-23 | 3 디자인 | 기획 디자인 상세 구성 이식: DesignGallery · DesignDetail + content/designGuide.ts + 견본 · 3D 그림, 스타일은 method-1123.css 에 v3 결로 | 디자인 오류 0 · s3-design/ |
| 11-23 | 3 브랜드 | 기획 브랜드 3쪽 구성 이식(BrandParts · CareApp 새 부품, 연대기 · 편집 · 케어 · 앱 화면 그림), 연출 사진 표시 폴더 확대, brand-1123.css | 브랜드 오류 0 · s3-brand/ |
| 11-23 | 3 쇼룸 | 기획 쇼룸 구성 이식(ShowroomPlus · VisitFlowV · ShowroomSections), 상담 신청 4단계(ConsultSteps, SEED), 버튼 이름 「상담 신청」 통일 12곳, showroom-1123.css | 쇼룸 오류 0 · s3-showroom/ |
| 11-23~24 | 3 엔터프라이즈 | 메인 기획 구성 + 그룹 한눈에(EntParts · EntGroup), 파트너 문의 4단계(PartnerSteps), 자료실(LibraryPlus), enterprise-1123.css | s3-enterprise/ |
| 11-24 | 4 새 페이지 | /enterprise/system · partners · master, /brand/news(+ /enterprise/news 넘김), 메뉴 켬, three 설치, 기획 CSS 접두어 이식 스크립트(ent-port-1123.css) | s4-enterprise/ |
| 11-24 | 3 방침 · 3D | 개인정보처리방침 9조(기획), 3D 둘러보기 문구 · 버튼 — 3단계 끝 | s3-etc/ |
| 11-24 | 5 · 6 | 공간 · 느낌 상세, /doors/designs 넘김, 비교함(compareStore · CompareTray · CompareToggle · CompareBoard) · /doors/compare, 길 잇기 | s5-6/ |
| 11-24 | 7 QA | copy-lint 오류 123 → 0, 빌드 통과, 23쪽 360 검사(키 중복 · 분해도 그림 · 탭 넘침 고침), 링크 117, 상담 신청 정적화, 옛 신청서 보관 | s7-qa/ |
