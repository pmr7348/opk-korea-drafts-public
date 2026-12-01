# OPK 코리아 웹사이트 — 2026-11-10 합친 판 (현재 작업 폴더)



## 11-26 디자인 시스템 반영 2차 — 색 · 버튼 · 누르는 곳 · 글자 (Claude)

- **색 기준**: 한 계열은 한 값, 단계 사이 대비 1.5배 이상. 블랙 #151715 하나, 회색 글자 #555 하나, 흰 글자 100 / 62%, 진초록 #478419, 입력칸 선 #999. 사이트 CSS 약 3,700곳을 토큰으로(gk-doors.css 직접 포함 — 원본 CSS 도 바뀌어 다시 만들어도 같음)
- **최종 점검(23쪽 × 폰 / PC)**: 글자 색 32 → 8, 선 20 → 11, 누르는 곳 44 미만 117 → 0, 굵기 6 → 3. 결과 /ds/updates/site-qa
- **버튼** 모든 페이지 48(도어 계열 .gk 만 44 / 52 였음), **배지** 「AI 연출 이미지」 하나(content/home.ts 예전 회의 메모와 다름 — 확인 필요), **소제목** PC 22, **흰 카드** --opk-glass-card-bg
- CLAUDE.md 디자인 규칙의 색 · 체크 · 제목 · 모바일 줄을 새 기준으로 고침
- 다음: 부품을 디자인 시스템 부품으로(자주 묻는 질문 → 배지 → 신청서 칩 · 체크박스 → 버튼)

## 11-25 디자인 시스템 — SEED 연동 + OPK 토큰 + 문서 사이트 /ds (Claude)

- **폴더** `design-system/` 한 곳: tokens(토큰 3단 + SEED 연결) / seed(불러오기 · SEED 부품 위 OPK 모양 · 스니펫 ui) / custom(OPK 커스텀 부품 9종, ods-*) / site(문서 사이트) / docs(매핑표 · 커스텀 기록 · QA)
- **설치** `@seed-design/css` · `@seed-design/react` 3.4.0, `@karrotmarket/react-monochrome-icon`. `app/layout.tsx` 가 `@/design-system/seed` 한 줄만 불러옴(globals 앞)
- **사이트 연결** CSS 변수 93개(13개 파일, gk-doors.css 제외)를 OPK 원색 토큰으로 — 23쪽 × 2 화면 색 비교 0건
- **QA 고침** #111 → 잉크 / 어두운 바탕, #a9dc7b → 새 토큰, 마스터 #fafaf8 → 흰, 홈 #222 → 어두운 바탕, 디자인 안내 말풍선 10px → 직각, 사진 위 배지 높이 28 통일
- **결정 필요 7가지** `design-system/docs/qa-2026-11-25.md` — 상담 신청 선 44 버튼, 「연출 이미지」 배지, 진초록 대비 4.25, 필터 칩 36, PC 소제목, 공간 칩 선, 어두운 바탕 두 가지
- **문서 사이트** `/ds` — 시작하기 4 · 파운데이션 10 · 컴포넌트 13 · 업데이트 2. SEED / Montage 문서 구성(구조 번호 · 속성 · 가이드라인 · 비교 · 디자인 토큰 표 · 코드 · 접근성)

## 11-25 draft-a-2 폰(390) 전체 QA · 필수 14건
- 점검: 자동 검사 23쪽(390 · 1440) + 폰 화면 245장 눈 검토 → `_workspace/reviews/2026-11-25-qa-draft-a-2-mobile/README.md`
- 수정: `app/(site)/c.css` 맨 끝 「11-25 폰(390) QA 필수」 블록(여백 · 알약 칩 · 무대 높이 · 대비 · 그림 글자 · 겹침), `components/gk/site/FactsVisual.tsx` 크기 그림 배치
- 11-25 2차: 권장 1 ~ 5 처리(여백 20 통일, 초록 글자 #4a8a1a, 사진 위 유리 버튼 · 배지, 시스템 조합 표 카드형 등) — 알약 시각 보정(6px)은 의도라 유지
- 11-25 3차: 끝까지 책임 폰 겹침 · 목업, OPK 마스터 앱 목업 폭 200 안팎 통일
- 남은 것: 권장 중 작은 항목(README 끝), 구간 머리 영문 라벨을 이 판에 넣을지 다솜님 결정, PC 브랜드 세로 캡션(bed-vcap) 의도 확인

## 11-13 글자 크기 단계 통일
- 1440 화면 기준 45가지 → 단계 14 · 16 · 18 · 22 · 28 · 36 · 48 · 64(+ 64 넘는 큰 표지 글자는 그대로). 최소 11 → 14px (처음 12 · 14 · 16 으로 맞춘 뒤 PM 요청으로 작은 단계 한 칸씩 올림: work/type-bump.cjs, 그 전 파일 work/type-backup2/)
- `node work/type-scale.cjs` 가 CSS 의 font-size · font 줄임 표기를 단계로 바꿈(고정 px → 단계, 18 이하 clamp → 고정 px, 그 위 clamp → 1440 에서 단계 값이 되게 vw 조정). 바꾸기 전 파일은 `work/type-backup/`. 새 CSS 를 쓸 땐 이 단계 값만 쓰기
- 기본 글자 변수(globals.css): --t-body 18 · --t-small 16 · --t-label 14
- 큰 모니터: 고정 px 글자(14 · 16 · 18 · 22)를 1440 넘으면 화면 폭 따라 최대 1.3배까지(work/type-fluid.cjs, 휴대폰용 @media max-width 안은 그대로, 그 전 파일 work/type-backup3/). 2560 에서 본문 18 → 23px

## 11-13 브랜드 「문 한 짝은, 네 가지로」 3D 다시 렌더 (v3)
- 원본: `_assets/door-system/build_door.py`(장면을 코드로 만듦) → `opk-door-system.blend` 저장됨. 다시 렌더: `blender.exe -b --factory-startup --python build_door.py -- <출력폴더> 100 384` (4.5.15 portable, OptiX)
- 부품: 검은 알루미늄 프레임(앞뒤 홈) · 8mm 유리 · 상부 레일(C 단면 · 끝마개) + 롤러 캐리지 2(초록 휠, 설명용 1.5배) + 댐퍼 · 바 손잡이(받침 · 로제트). 같은 카메라로 조립 · 분해 · 겹 4장(다른 겹은 holdout), 투명 배경 + 그림자
- 결과 2100×2400 → `public/media/brand/v3/*.webp`, RParts 경로 v3 로. 예전 v2 파일은 그대로 둠

## 11-13 어색한 곳 정리 (로컬만 · 커밋 안 함 — 11-12 배포본 ff27ce82 · 커밋 beaa4c3 이후)
- 슬라이드 CTA 버튼: 공통 알약 `transition !important`(c.css 802)가 `.ts-anim` 등장 · 퇴장을 지워 버튼만 바로 튀던 것 → `html body .ts-sec .ts-cta.ts-anim` (선택자 우선순위가 `:is(… footer.cf2 .cf2-cta …)` 보다 높아야 함)
- 첫 접속: 프리로더 중(html.pl-lock)엔 첫 장 글자를 숨겨 두었다가 막이 걷힐 때 차례로 올라옴
- 푸터: 큰 문장이 등장 전 넓은 자간 때문에 두 줄 → 한 줄로 바뀌며 페이지 길이가 92px 튀던 것 → 문장 둘을 줄바꿈 없는 덩어리로(CFooter span 2개, 넓은 화면 한 줄 · 좁은 화면 두 줄 고정) · 넓은 화면은 푸터 = 한 화면(min-height 100svh, 문장 위 여백 = 헤더 높이 + α) · z-index 7(끝 사진 띠 .rw 6 보다 위)
- 떠 있는 버튼과 겹침: 홈 「상담」(.fab) ↔ 왜 부드럽지 「OPK 이야기 보기」(아래 줄을 상담 버튼 높이에 맞추고 그 왼쪽에, `body:has(.fab)` 로 홈만) · 저작권 글자(`body:has(.fab|.czp-fixed) .cf2-legal` 오른쪽 여백) · 「연출 이미지」 표시(첫 화면 · 쇼룸 사진은 왼쪽 아래)
- 공간: 설명 한 줄 ↔ 두 줄에 따라 왼쪽 묶음이 16px 튀던 것 → `.rp-desc min-height 3.6em` · 쇼룸 띠가 덮을 때 어두워짐 .7 → .5
- 30년 세 칸: 1/4 이 보여야 나타나 검은 띠가 먼저 보이던 것 → ScrollVars `data-rv-at`(구간별 등장 시점), 세 칸은 0.04
- 헤더: 밝은 화면 위 + 스크롤 뒤에만 뒤를 살짝 흐리고 희게(`.ch::before`, 아래로 풀림) — 본문이 헤더 글자와 겹쳐 보이던 것. 어두운 사진 위(hd-dark) · 맨 위 · 하위 메뉴 열림은 그대로 투명
- 방식 서브탭(MethodTabs): 끝 띠(.sub-rw)나 푸터가 올라오면 접음(.off) + mtabs-stuck 해제 — 탭이 지나간 뒤에도 헤더가 계속 흰 바탕이던 것
- 좁은 화면: 쇼룸 띠 로고 먼저(order -1) · 푸터가 화면 맨 위까지 오면 헤더 접음(CHeader → html.ft-in)
- 브라우저 탭 아이콘이 없었음(favicon 404) → `app/icon.png`(로고를 흰 정사각형에 얹음, 임시)
- 남은 것(안 고침): /doors · /doors/designs 개발 모드 hydration 경고(RevealImgs 가 figure 에 .rv 를 먼저 붙임 — 화면 영향 없음) · 어두운 사진 위에서는 흰 글자끼리 지나가며 겹치는 순간이 여전히 있음

## 11-10 합치기: opk_2026-10-26 메인 + frame(시안 6 「액자」)
- **배포됨 (11-10, 커밋 안 한 작업본 그대로)**: https://<배포 주소 비공개> — 다시 배포: 4800 dev 끄고 .next 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` → .next 지우고 dev 재시작
- 이 폴더 = Desktop/opk/frame 작업본(커밋 541a084 + 커밋 안 한 11-06 서브 개편)을 그대로 복사해 시작. 브랜치 `opk-2026-11-10`, 로컬 4800, 워커 이름 `opk-2026-11-10`(아직 배포 · 커밋 안 함)
- 홈 맨 위에 1026 메인(한샘몰식 풀페이지) 슬라이드 3장: `components/r/TopSlides.tsx` + `top-slides.css`(1026 components/home.css를 `.ts-` 접두로 옮김). 데이터는 `content/home.ts`, 쓰는 장은 TopSlides의 `KEYS`(지금 hero · space · ways)
- 페이지 맨 위(scrollY 0)에서만 휠 · 방향키 · 터치 한 번에 한 장. 3장째에서 더 내리면 보통 스크롤로 frame 홈(RHero 액자부터). 다시 맨 위에서 위로 굴리면 거꾸로 넘김
- 슬라이드가 화면에 있는 동안 frame 헤더(.ch)는 숨김(html.ts-on), 1026 큰 로고 헤더가 보임. 그 헤더의 전체 메뉴 버튼은 frame 메뉴(.ch-burger)를 엶
- 그 아래 frame 홈 · 서브페이지는 손대지 않음
- 11-10 PM 요청 추가: 슬라이드 3장째 → 액자 첫 화면(Close softly)까지 같은 1초 움직임으로 한 번에(위로는 반대로, TopSlides glide) · 첫인사 세로 자리에 앉으면 history-methods.webp 로 바뀜(RHero endPhoto) · 첫인사 OPK 글자 → 로고 · 「회사 소개」 버튼 삭제 · 왜 부드럽지 행간 중간값 · 공간 번호 굵게 · 선 삭제 · 쇼룸 띠 가운데 정렬로 다시 짬 · 30년 세 칸 제목 · 8 WAYS 굵게 · 카드 글자 키움 · 홈에서 헤더 로고 누르면 맨 위 첫 장으로(opk:top 이벤트)
- 11-10 추가 2: 쇼룸 띠 44vh + 오시는 길 56vh = 한 화면 · 첫인사 SINCE 1996 뺌(로고만) · 8 WAYS 자간 -0.045em · Close softly 700 · 슬라이드 · 푸터 로고 = opk-logo-light.png(초록 반원) · 초록 포인트(home-r.css 맨 끝: 표지 · 번호 · 지금 단계 · 점 · 쇼룸 세로선 등)
- 11-10 서브 5차 (로컬): /doors = DoorsList(탭) 빼고 메인 RMethods 카드 줄(.sub-rm, 큰 영문 숨김) + 고르는 법 안내 줄(.dguide) · 메인 8가지 카드도 올리면 흰 막 + 평면 그림(DoorPlan) · /doors/[method] 위에 8가지 서브탭(MethodTabs, sticky, 누르면 탭 줄 자리 유지 — SmoothScroll 이 window.__keepTab 확인) · 회사 연혁 다이내믹(.htl data-rv) · 주의: 메뉴 DOOR_VIEWS 의 ?space= · ?view=designs 링크는 DoorsList 를 빼서 지금은 거르지 않음
- 11-10 서브 4차 (로컬): CTA 앞 구간 고정 · 어둡게 끔(PM: 불편) — SubFx pin/dim 남아 있지만 호출 안 함 · 도어 목록 카드: 평면 움직임 그림(DoorPlan)을 사진 안으로, 올리면 사진 전체 흰 막(58%) + 가운데 그림 + 계속 움직임, 배지는 막 위 · 카드 글자 키움 · 도어 메뉴 세 관점(CHeader DOOR_VIEWS: 방식으로 · 공간으로 /doors?space= · 디자인으로 /doors?view=designs, DoorsList 가 주소 읽음) — 메가 메뉴 · 초록 전체 메뉴 둘 다 · 분해 그림 작게 + 디테일(나사 · 끝마개 · 롤러 축 · 완충 피스톤 · 유리 두께 · 8mm 치수 · 이름표) · 부품 목록 글자 키움 · 나눔 구간 위아래 여백 · 문단 간격 2px · 큰 영문과 제목 사이 여백 · 제목 왼쪽 들여 맞춤 · 오시는 길 실제 지도(구글 임베드 흑백)
- 11-10 서브 3차 (로컬): 서브 첫 사진 덮기는 깨져서 끔(SubHero b=null) · 페이지 끝 CTA = SubBand 가 메인 RShowroom 그대로 렌더(home-r.css 를 sub.tsx 에서 import, .sub-rw) · CTA 앞 구간은 SubFx 가 .sx-pin + top=(화면 높이−높이)로 끝에서 멈춤, CTA 가 올라오는 만큼 --dim 으로 어두워짐(sticky bottom:0 은 미리 끌려 올라와 위를 가려서 쓰면 안 됨) · CTA 아래 여백 0 · 머리 배경 사진(HEAD_BG, 흰 막 그라데이션) · 제목 두 줄 · 위쪽 정렬 · 원리 그림 선 1.6px(non-scaling-stroke) · 분해 그림 흰 상자 없앰 · 사진 넷 윗정렬 + 흰 배경 · 구간 제목 위 초록 점 없앰
- 11-10 서브 2차 (로컬): SubHead 맨 위 큰 영문 한 줄(.subh-word, 마침표 초록, 글자 사이 닫히듯 등장 — en 끝 마침표만 /\.$/ 로 뺌) · SubHero 끝 100svh 동안 다음 구간이 덮으며 올라옴(.sbr-hero-cover, 다음 형제 translate+clip-path) · 흰/미색 구간 번갈아 · 구간 제목 위 초록 점 · SubBand 앞에 로고 + SHOWROOM 띠(.sbr-head) · 도어 목록 방식 카드 올리면 다른 컷(.dl-hover) · 모든 알약 버튼 차오름(c.css) · 전체 메뉴 = 초록 오른쪽 패널(.cm2, 왼쪽 흐린 사진 + 로고, + 펼침) · 페이지 이동하면 맨 위(SmoothScroll)
- 11-10 서브페이지 홈 컨셉 리디자인 (로컬): app/(site)/sub-home.css(레이아웃 맨 끝에 불러옴) + components/g/SubFx.tsx(페이지별 구간 h2 · 목록 · 사진에 .sxr → 화면 들어오면 .sxr-in 흐림 → 또렷). 주의: 클래스 이름 .sf 는 globals.css 옛 푸터(.sf 검은 바탕)와 겹쳐서 쓰면 안 됨 → .sxr. 공통 부품: SubHead 초록 점 표지 · 제목 블러 등장 / SubSecHead · SubSplit(왼쪽 제목 sticky) · SubPhoto(액자 → 꽉) data-rv / SubCards 초록 번호 · 차례 등장 / SubStats 화면 끝까지 미색 띠 · 숫자 초록 / SubBand Visit OPK 초록 점 · 상자 통으로 / SubPager 가는 긴 화살표. 연필 선 잔재 → 1px 선, 배지 초록 선 알약, 큰 단계 숫자 초록. 서브 위치 표시 줄 숨김 · 엔터프라이즈도 공통 헤더(CHeader ent=false) · 상담 버튼 PC 올리면 열림
- 11-10 추가 8 (로컬): 헤더 가운데 메뉴 중앙 정렬 · 메가 메뉴(CHeader MEGA: 이름 · 목록 · 사진 카드 · 바로가기, 가운데로 모음) · 슬라이드 하위 상자 브랜드/쇼룸도 글자 왼쪽 기준 · 쇼룸 띠 요소 차례 등장 · 오시는 길 상자 통으로 등장 · .rw-drop 없앰 · 푸터 문장 마침표 초록 + 닫히듯 등장, CTA 흰 알약(c.css 맨 끝) · 공간 제목 고정(.rp-head) · 사진 아래 가는 좌우 화살표(.rp-arrows, goStep) · 설명 두 줄 balance · 슬라이드 왼쪽 · 아래 여백 넓힘. 로고 → 맨 위 이동 수정은 PM이 실행 취소함(아직 안 고침)
- 11-10 추가 7 (배포 뒤, 로컬만): 문 8종 AI 제품 사진 19장 → public/media/doors-ai (+ thumb/doors-ai), content/site.ts cardImage 교체 · cardHover(카드 올리면 다른 컷) · methodShots(방식별 전부) → 홈 8가지 카드 + /doors/[method] 「OO 제품 사진」 줄 · 슬라이드 메뉴 올리면 하위 메뉴 상자(.ts-drop)
- 11-10 추가 6: 주의 — @property 로 등록하는 변수 이름은 사이트 공통 변수와 겹치면 안 됨(--c 를 숫자로 등록했다가 .btn2 색 --c 가 깨져 버튼 테두리 사라짐 → 8가지는 --mc). ScrollCue 는 첫인사 화면 끝까지 · 상담 배지 textPath textLength=288 · 「8 Ways to Open」 대소문자 · 공간 영문 표지(.rp-en) 숨김 · 푸터 로고 52~72px
- 11-10 추가 5: Lenis(components/r/SmoothScroll, 사이트 레이아웃) — TopSlides 휠은 capture 단계에서 먼저 받아 처리하면 e.__opk 표시 → Lenis virtualScroll 이 건너뜀, glide 는 lenis.scrollTo(lock). 위로 관성이 슬라이드~액자 사이로 들어오면 바로 맨 위로(onScrollGate) · 8가지는 스크롤 대신 화면 진입(data-rv) 때 @property --mq/--c 전환으로 모임 · 스크롤 표시 = ScrollCue(화살표 두 개, fixed, difference, 액자 넓어지면 사라짐) · 30년 세 칸 평소 영문 → 올리면 한국어 제목 + 다른 사진 · 8 WAYS 의 8 초록 · 설명 글 키움 · SHOWROOM 자간 .1em
- 11-10 추가 4: .rw z-index 6(공간 위로) · 푸터 문구 — OPK 뺌, 로고 40px, 큰 영문 500 · 첫인사 손글씨(Mrs Saint Delafield) 없앰 → 「Close softly」 글자 사이 좁혀지며 등장 + 초록 점(.ri-close · .ri-dot) · 프리로더 표지 자간 · 30년 첫 줄 300 + 문장 전체 Pretendard · 8가지 화면 큰 글자 · 카드 · 설명 줄 한 덩어리 가운데 정렬(설명 줄 위 가는 선)
- 11-10 덮기 2: 왜 부드럽지(data-tail 85, 높이 +170svh) → 공간(.rp data-cover · data-head 85 · margin-top -185svh · z-index 5) 같은 CoverFx
- 11-10 추가 3: 「덮기」 8가지(A) → 왜 부드럽지(B) = components/r/CoverFx.tsx([data-cover] · [data-cover-stage], DIST .85 · FOLLOW .14 · easeInOutCubic) + .rm data-tail=85(설명 줄 무대 안으로) + .rs data-head=85 · margin-top -185svh(넓은 화면만). ScrollVars에 data-head 추가. 주의: ScrollVars가 tail 구간에 --q 를 써서 8가지 모임 변수는 --mq 로 바꿈 · 프리로더 로고 k 반원 초록(linearGradient) · Close softly 500 + 화면 들어올 때 블러 등장(.intro-in) · 30년 문장도 같은 블러 등장(data-rv) · 영문 큰 글자 500 통일 · 쇼룸 띠 OPK → 로고, 위 SHOWROOM 표지 · 물방울 홈 없앰 · 공간 번호 #6eb92b · 왜 부드럽지 배경 #f1eee6 · 뱃지 자간 줄임
- 11-10 소비자 관점 정리: 슬라이드 = hero · signature · custom(아래와 안 겹치게) · 액자 히어로 제목 「열고 닫는 순간까지, 부드럽게 만든 문」(슬라이드 1장과 중복 제거) · 왜 부드럽지 큰 줄 한국어(영문은 작게), 높이 70→50vh/단계 · 첫인사 360→300vh, 30년 220→180vh, 8가지 240→200vh(앞 여백 없앰) · 쇼룸 「오시는 길」 · 작은 설명 글 키움(home-r.css 맨 끝). 전체 길이 19,000→16,560px

---

# OPK 코리아 웹사이트 — 2026-10-28 버전 (현재 작업 폴더)

## 11-06 서브 개편 이식 (시안 13 「카드 넘기기」 fd64b33 → 이 시안 6 「액자」, 커밋 안 함)
- PM 결정: 페이지 구성 · 섹션 · 문구 · 기능은 13번처럼, 모양은 이 시안 결. 홈(`app/(site)/page.tsx` · components/r)은 손대지 않음. 언어팩 없음(한국어만)
- 페이지(16): /brand · /brand/company · /brand/care · /doors(+ 맞춤 찾기 #finder) · /doors/[method] · /doors/[method]/[design] · **/doors/compare(새)** · /showroom · /showroom/consult · /enterprise · **/enterprise/partners · /enterprise/system · /enterprise/master(새)** · /enterprise/resources · /enterprise/contact · /privacy. 페이지 파일은 13번 것을 옮기고 겉 클래스만 바꿈(`sub sm` → `sub`, `sm-sec` → `px-sec`)
- 데이터: `content/site.ts` = 13번 site.ts 그대로(이 시안 것의 상위 집합 — 바뀐 문구 · 새 키 전부, 홈 키도 그대로 있음)
- 기능 부품(13번에서 가져옴, components/site): FitCheck · CompareMethods · CompareToggle · CompareTray(레이아웃) · CompareBoard · compareStore · ConsultPrep · DetailBar · FeelIcon · BrandSections · ShowroomSections · EntSections · SysTabs · ResourceList · DoorPlan(클래스 `.dp` → `.dpl`, DoorPreview `.dp` 와 겹쳐서) · ConsultForm/PartnerForm(쿼리는 브라우저에서) · Customize* · MethodMedia, components/c: DoorFinder · DoorsList, components/g: GReveal(`[data-rv]` 등장, 홈에선 쉼) · GCount
- 이 시안 결로 새로 쓴 것: `components/site/SubBtn.tsx`(SubCta = 검정 채움 .btn2 · SubLink = 선 .btn2) · `sub.tsx`(SubSecHead · SubCards cmp · SubBox 열고 닫기 · SubBand 「, 」 줄바꿈 추가, 모양은 그대로) · `SubHead.tsx`(CTA 규칙: /enterprise… 파트너 문의, 그 밖 상담 신청, 상담 · 문의 · 개인정보 페이지 제외)
- CSS: `app/(site)/sub-port-parts.css` = 13번 c.css 11/05 규칙을 **스크립트로 뽑아 이 시안 토큰으로 바꾼 것**(초록 → `--px-acc`, 둥근 회색 상자 → 흰 바탕 1px 선 · 각진 모서리, 글꼴 → --font). 손으로 고치지 말고 덮을 것은 `sub-port.css`(이 시안 공통 · 버튼 · 헤더 · 초록 줄이기)에. 다시 뽑는 스크립트는 세션 scratchpad `p6-mkcss.js`였음(필요하면 같은 방식으로 다시 작성)
- 헤더 `CHeader.tsx`: 도어 하위 = 방식 8개 + 「방식 이름이 낯설다면」(/doors#finder), 엔터프라이즈 하위 6. 경로가 /enterprise… 면 B2B 헤더(로고 옆 Enterprise · 가운데 파트너 · 시스템 & 하드웨어 · 자료실 · OPK 마스터 · 오른쪽 소비자 사이트로 + 파트너 문의, 하위 펼침 없음). 전체 메뉴 아래 홈 · 개인정보처리방침 · 상담 시간. 푸터 아래 링크 3개
- 떠 있는 상담 버튼(ConsultFab)은 13번처럼 홈에서만(서브는 비교함 · 모바일 상담 바와 겹치지 않게)
- 깨진 앵커 정리: /brand 「문 한 짝은 네 가지로」 구간에 `id="system"` → `/brand/system` 리다이렉트 · /experience 링크가 맞게 감
- 남은 것: 13번의 메가 메뉴(사진 · 평면도 카드 패널)는 이 시안 헤더 결(한 줄 하위 메뉴)로 대신함 · 그림(체감 · 원리 · 엔터프라이즈 장면) 안의 초록은 남김 · 옛 미사용 부품(CompareDesigns 등)은 그대로 둠 · 홈 전용 키 외 옛 문구는 13번 기준으로 바뀜

> 이 폴더는 `opk_2026-10-27`(커밋 8fc4e73, https://<배포 주소 비공개>)을 그대로 복사해 시작한 새 버전입니다.
> 아래 「예전 기록」은 10-26 이전 내용이라 지금 구조와 다릅니다. **이 맨 위 구간이 현재 기준.**

## 이 버전 설정
- 브랜치: `opk-2026-10-28` (원격 `designoneon-rgb/korea`, 아직 push 안 함)
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-28` → 배포하면 https://<배포 주소 비공개>
- 로컬: `start-main.bat` → http://localhost:3300 (10-27 버전은 3200을 쓰므로 둘 다 켤 수 있게 3300)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어

## 홈 리뉴얼 (10-28) — 센트레빌 아스테리움 거제 · 일광 THE S 메인 참고
- `app/(site)/page.tsx` + `app/(site)/home-r.css`, 부품 `components/r/*`. 스크롤 값은 `ScrollVars`(페이지 맨 끝에 둠)가 `[data-sp]`에 `--p`, `data-steps`가 있으면 단계 이벤트, `[data-rv]`에 `.in`
- 순서: RHero(액자 → 꽉 찬 사진, 다 넓어지면 html.rh-over로 헤더 투명) → RIntro(세로 흑백 사진 · 손글씨 서명 Mrs Saint Delafield) → RHistory(흐림 → 또렷한 문장 · 세 칸) → RMethods(흩어진 카드가 「8 WAYS TO OPEN」으로 모임) → RSmooth(돌아가는 영문 목록 + 사진 띠) → RSpaces(비스듬히 펼쳐지는 사진) → RShowroom(종이 결 띠 · WHERE TO FIND US)
- 10-27 홈 백업: `_assets/legacy-pages/home-1027.page.tsx.txt` (components/c 부품은 그대로)
- 모바일은 CSS만 있고 실제 폰 크기 확인은 아직
- 프리로더 `components/r/Preloader.tsx` + `app/(site)/preloader.css` (사이트 레이아웃): 로고(`logoPath.ts`, ® 뺀 o·p·k)를 연필선으로 그림 → 채움 → 흰 막이 위로. 페이지를 새로 불러올 때마다, 최소 2.4초 · 최대 6초
- 홈 버튼은 `components/r/Btn.tsx`(.btn2, line · fill · light) — 연필 알약 대신. 서브페이지 버튼은 아직 연필 알약
- 홈 포인트 색 = 로고 초록 `#6EB92B`(--accent), 글자용 `#4A8A1A`(--accent-ink)
- 홈 큰 제목들은 PM 요청으로 700(Bold). 손글씨 서명 외에는 국문 · 영문 모두 Pretendard

## 현재 구조 (10-27 새 디자인 — 천만문화재단 chunman.or.kr · makervil.com/en/about 참고, 연필 손그림 컨셉)
- 레이아웃 `app/(site)/layout.tsx`: CHeader · CFooter · ConsultFab · RiseIn(홈 제외) · RevealImgs · SketchTilt. CSS는 `app/(site)/c.css`(새 디자인) + `pencil.css`(생성됨, `_assets/scripts/make_pencil_css.js`). `app/globals.css`는 예전 것
- 홈 `app/(site)/page.tsx`: HomeHero(사진 위 영문 띠 · 스크롤로 사진 4장) → DoorStage(문 8개 아코디언 띠) → SmoothProcess(「30년 동안,」 고정 구간 · 연필 진행선) → StackRows(「왜 이렇게 부드럽지?」 쌓이는 칸 · 부품 손그림 HardwareSketch) → 공간 카드 → Paths(3칸)
- 서브: brand(OPK 이야기) · brand/company · brand/care · doors · doors/[method] · doors/[method]/[design] · showroom · showroom/consult · enterprise · enterprise/resources · enterprise/contact · privacy. 공통 부품 `components/site/sub.tsx`
- 버튼: 연필 손그림 알약 세 조각(--pp-*), 테두리 버튼 호버는 검은 바탕 반전
- 큰 문장: `components/c/WordRise.tsx` 낱말 올라오기
- 카드 사진: `components/site/thumb.ts` → `public/media/thumb/`(가로 1000 webp, `node _assets/scripts/make_thumbs.js`로 다시 만듦). 원본 압축 `_assets/scripts/compress_images.js`

---

# 예전 기록
# OPK 코리아 웹사이트 — 작업 인계 (Cowork → Claude Code)

## 프로젝트
- Next.js 15 App Router, 프리미엄 슬라이딩 중문 브랜드 사이트 (PRD v4 기반). PM: 지훈
- 실행: `start-main.bat` → http://localhost:3200 (.next 정리 후 dev, 로그 start-main.log)
- 데이터: `content/site.ts` ((가) = 임시값). 스타일: `app/globals.css` 하나에 전부
- 레퍼런스: lironmoran-interiors.com (전환·메뉴), vladprozapas.com (3D + 스크롤)

## 이미 구현된 것
- `components/site/PageTransition.tsx`: 검정 띠 3줄 계단식 전환, 메뉴 안 링크는 글자가 내려간 뒤 이동, 새 페이지 요소 rise-in (html.pt-hide로 깜빡임 방지)
- `components/site/MenuDrawer.tsx`: 띠 3줄로 열고 닫는 전체 메뉴, 호버 시 글자별 축으로 동시에 뒤집힘(호버 중 유지), 숫자 롤링
- `components/site/Header.tsx`: elementsFromPoint로 아래가 어두우면 투명 헤더(.sh-dark) + 흰 로고
- `components/site/DoorsBrowser.tsx`: /doors — 휠 세로 스크롤 → 가로 이동, 와이드 카드 / 이름 보기
- 세리프체 사용 안 함 (--serif도 Pretendard)
- `/experience` (`components/site/X3DHome.tsx`): 3D 스크롤 프로토타입. three r128 CDN, `public/models/opk/leaf.gltf.json`, `furniture.gltf.json` (원본: `_assets/OPK 무빙 시스템 3.zip`). 문 3짝이 열리며 카메라가 개구부를 지나 들어가는 흐름. 공간은 코드로 만든 임시

## 다음 할 일
1. ✅ (2026-10-26) /experience 공간을 Blender 모델로 교체 — `public/models/opk/room.glb` (원본 `_assets/opk-room.blend`, Room 컬렉션만 GLB로 내보냄). 카메라는 뒤돌기 → 올려다보기 2단계로 분리. 남은 것: 조명 톤(전체가 약간 밝고 평평함), 바닥 질감 텍스처
2. 🔶 (2026-10-26) 대상은 **브랜드 페이지(/brand)** (홈 / 아님 — PM 확인). dappled.com.au 방식: `components/site/BrandWorld.tsx` = 페이지 뒤에 고정된 3D 공간 하나, 섹션의 `data-cam` 이름(KEYS)마다 카메라 자리. 일곱 장(01 약속 ~ 07 초대, 왼쪽 목록 `BrandNav.tsx`): 현관 → 문1 열림 → 거실 → 오른쪽 벽 **문2** 열림 → 스튜디오(벽 #f4f5f6) 벽의 「opk」 로고(무빙 시스템 SVG를 입체로) → **o가 입자로 흩어져 바퀴로** → 방이 바탕색으로 녹고 무빙 시스템이 이어받음 → 돌아오면 o 자리에 진짜 바퀴가 돎 → 뒷걸음질, 문2가 끝에서 천천히 닫힘 → 창가 → 창밖 빛. 카메라는 뒤돌지 않음(PM 요청). **이음매**: 입자 전환 끝에 카메라가 벽 로고를 무빙 시스템 로고(.logo 폭 min(76vw,620px), 가운데에서 위로 8%)와 같은 화면 위치·크기로 맞추고 입자가 진짜 바퀴가 됨 → 무빙 시스템 stage는 화면에 고정되기 전까지 opacity 0이라 밀려 올라오지 않고 같은 그림으로 바뀜 → 무빙 시스템은 `movingSystemEngine.ts`의 `P0=0.03`(o 자리에 바퀴가 앉은 순간)부터 시작. ※ port-ms.js로 엔진을 다시 만들면 P0 수정이 사라지니 다시 넣을 것. 카드는 어두운 유리 `.bw-panel`, 장 제목 `.bw-cap`. 점묘화 시도는 PM이 철회 → 제거함. 공간 원본 `_assets/opk-room.blend`(문2 구멍 · 스튜디오 포함). **실사화(2026-10-26)**: 바닥·벽·천장·스튜디오는 Poly Haven CC0 스캔 재질(`public/models/opk/tex/oak.jpg` 1.7m 반복, `plaster.jpg` 3m 반복, 원본 `_assets/textures`) × Blender Cycles로 구운 빛 지도(`public/models/opk/lm/*.jpg`, 원본 PNG `_assets/lightmaps`, 저장식 (빛/6)^(1/2.2), three에서 LM_GAIN). 이 면들은 MeshBasic이라 실시간 조명을 안 받음. 굽기용 조명·소파는 blend의 BakeOnly 컬렉션(내보내지 않음). 공간을 고치면 다시 구워야 함. **렌더 프레임(2026-10-26)**: 01~04장(현관→스튜디오 로고 앞)은 `_assets/opk-render.blend`(Cycles, 석재 타일·회벽·진짜 유리·Poly Haven 소품, 카메라·문 애니메이션=KEYS와 동일, 301프레임)을 `public/models/opk/seq/f_0000~0300.webp`(1280×720)로 렌더해 `frameSequence.ts`로 스크롤 재생. 다시 렌더: `blender -b _assets/opk-render.blend -E CYCLES -a` (1920×1080, 장당 ~30초). 창밖은 R_Backdrop 반구에 Canary Wharf 파노라마(CC0). 스크롤이 멈추면 8프레임 안의 4K 정지 이미지(`public/models/opk/seq4k/k_####.webp`, `_assets/render_stills_4k.py`로 렌더)로 자리를 잡고 바꿔 보여 줌. 로고 앞에서 입자 전환 시작과 함께 실시간 3D로 넘어감. 05~07장은 아직 실시간 3D. 남은 것: 모바일 확인
3. ✅ 「OPK 무빙 시스템」을 /brand #system에 넣음 — `components/site/MovingSystem.tsx` + `movingSystemEngine.ts` · `movingSystemMarkup.ts` · `moving-system.css` (ZIP의 index.html을 변환, 변환 스크립트는 세션 scratchpad의 port-ms.js였음). 모델은 `public/models/opk/moving/`. ZIP에 없는 마지막 프레임 시퀀스(space/*.webp)는 원본에서도 꺼져 있어 영향 없음
4. ✅ 3페이지를 /brand 한 페이지로 합침 (#story · #system · #care · #company). 예전 주소는 next.config redirects로 해당 섹션으로. 메뉴·링크 전부 `/brand#...`로 바꿈. PageTransition이 다른 페이지에서 올 때 해시 섹션으로 스크롤. 예전 페이지 원본은 `_assets/legacy-brand/`

## Blender MCP (Python 3.15 PC라 3.13 지정 필요)
claude mcp add blender -- uvx --python 3.13 blender-mcp
Blender: N 패널 → BlenderMCP → Connect

## 2026-10-26 추가 작업
- 홈(/) · 도어(/doors · 방식 · 디자인) 사진: `_assets/incoming/Door_AI_generated`(AI 연출)에서 골라 `public/media/home`, `public/media/doors`. Real-ESRGAN(`C:\Users\<user>\Tools\realesrgan`, `_assets/upscale.bat` — 자동 실행은 권한 차단, PM이 직접 실행)로 4배 → 2배 크기 JPG. 4배 원본 `_assets/upscaled`
- 헤더 · 홈 · 푸터는 화면 양 끝까지 (`--edge`)
- 쇼룸(/showroom)과 도어 방식 페이지(/doors/[method]) 아래쪽을 lironmoran.com/about 스타일 와이드 레이아웃으로 (`components/site/wide.tsx`, CSS `.wd-*`). 예전 페이지 `_assets/legacy-pages`
- 와이드 페이지(.wd)와 도어 목록은 흰 바탕으로 (PM: 밝은 페이지가 어울림). 한국어 타이포는 토스(toss.im) 기준 — 섹션 제목 32~56px · 700 · 자간 -2% · 줄간격 1.38. 와이드 페이지 안의 신청서(상담 · 파트너 문의)는 번호 줄 목록 스타일(밑줄 입력)
- 엔터프라이즈 자료실 · 파트너 문의, 쇼룸 상담 신청도 와이드로. 예전 페이지 `_assets/legacy-pages`
- 일광 THE S(일광더에스.kr) 벤치마킹(폰트 제외): `WdIndex.tsx`(HISTORY식 가운데 큰 항목 + 열리는 사진 띠), `wide.tsx`의 WdSplit(PREMIUM식 좁은 세로 사진 · 짧은 글 · 큰 영문), WdTimeline(OVERVIEW식 사진 위 세로선 단계), WdOverlay(CONTACT식 사진 위 흰 카드). 쇼룸 · 도어 방식 · 엔터프라이즈에 적용
- 브랜드(/brand): 와이드 블록 버전은 PM 요청으로 되돌림(렌더 완료 후 다시 손보기로). 와이드 버전 백업 `_assets/legacy-pages/brand-wide.page.tsx.txt`
- 모든 와이드 페이지 첫 화면 = WdHero(사진 + 얇은 큰 영문 + 짧은 한국어), 끝 = WdCta(사진 + 흰 제목 + 버튼 2개). /doors 공간으로 찾아보기 = WdIndex + 방식 링크

- 13인치 노트북(1280×800 · 1366×768 · 1440×900) 점검: 홈(액자 · 30년 · 8가지 방식 · 왜 부드럽지 · 공간 · 쇼룸)과 서브페이지 모두 겹침 · 잘림 없음 → 코드 변경 없음. 배포 opk-2026-10-28 version 89e024c3-896c-46ca-a25d-07c805b5d97c
