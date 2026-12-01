# OPK 코리아 웹사이트 — 2026-10-28 v3 버전 (현재 작업 폴더)

> 이 폴더는 `opk_2026-10-28_v2`(커밋 8c2b5a3, Mars Branding 컨셉, https://<배포 주소 비공개>)를 그대로 복사해 시작한 새 시안입니다.
> **이 맨 위 구간이 현재 기준.** 그 아래 「v2」 구간이 지금 코드 상태(Mars 컨셉)의 설명이고, 더 아래는 예전 기록입니다.

## 이 버전 설정
- 브랜치: `opk-2026-10-28-v3` (원격 `designoneon-rgb/korea`, 아직 push 안 함)
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-28-v3` → **배포됨(10-28, NICE 그리드 컨셉, 버전 9f3d27b9)** https://<배포 주소 비공개> (v2 · 10-28 · 10-27 주소는 그대로 남음). 커밋 d6ca85d · push 완료(브랜치 `opk-2026-10-28-v3`)
- 로컬: `start-main.bat` → http://localhost:3500 (v2는 3400, 10-28은 3300, 10-27은 3200 — 동시에 켤 수 있게)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어
- 화면 확인: Claude in Chrome 확장은 localhost에 못 붙음 → `node _assets/scripts/shot.mjs <url> <저장 앞부분> 1568 880 "0|900|js:..." 7000` (헤드리스 크롬 + CDP, 프리로더 때문에 처음 7초 대기). 폰은 폭 390 높이 844
- 레퍼런스 사이트는 Claude in Chrome으로 열어 보고, 로딩 화면이 멈추면 JS로 숨긴 뒤 캡처

## NICE 그리드 컨셉 (10-28 v3, nice.co.kr 참고) — 홈 + 공통 틀 먼저, 서브페이지 본문은 다음 차례
- PM 결정: 흰 바탕 · 홈 + 공통 틀 먼저 · 세로 초록 띠 빼고 초록 #6EB92B는 포인트만
- 격자: 양옆 여백 `--gm`(10vw, 900px 이하 20px) + 가운데 4칸(폰 2칸). 세로 1px 선 `.g-lines`(레이아웃, 화면 고정, mix-blend difference라 흰 바탕 · 사진 · 검정 위 모두 보임). 본문 줄은 `.g4` + grid-column. 틀 CSS `app/(site)/g.css`(sub-m.css 뒤, v2 띠 변수 0으로 끔 · 서브페이지 `--sx`도 `--gm`으로 → 서브 본문도 바깥 선에 맞음)
- 헤더 `components/g/GHeader.tsx`: [왼쪽 여백 = 로고 | 4칸 = 도어 · 브랜드 · 쇼룸 · 엔터프라이즈 | 오른쪽 여백 = 초록 「상담 신청」 칸], 위 작은 줄. 올리면 칸마다 하위 메뉴가 같은 칸 아래로 펼침, 지금 묶음 = 초록 네모 점. 내리면 숨고 올리면 나옴. 왼쪽 아래 1칸 선 위 네모 ↓/↑ 버튼. 폰: 로고 | 메뉴 → 목록 판
- 푸터 `components/g/GFooter.tsx`: 검정 판, 1~2칸 흰 로고 · PARTNER CONTACT, 3~4칸 사이트 지도 표, 아래 회사 정보 | 개인정보처리방침(초록)
- 버튼 `Btn` = [글자 | →] 1px 네모 두 칸(외부 링크는 ↗). 프리로더 = 격자 6칸 검은 판 + 초록 막대 + 큰 % → 칸마다 위로 걷힘 → 홈 첫 화면 흰 칸들이 이어서 걷힘
- 홈 `app/(site)/page.tsx` + `home-g.css`: 첫 화면(영상 판 = 왼쪽 끝~4칸 끝, 큰 영문 두 줄 계단 + 3~4칸 한 줄, 아래 초록 십자 표시) → 큰 문장 | 설명 + 숫자 4칸(GCount 올라가기) → 칸 조각 사진이 모여 한 장(data-sp --p, 컨테이너 단위 cqw) → 두 번째 문장 → `GSlides`(2~3칸 상자에서 화면 가득 넓어진 뒤 문 방식 4가지 사진이 아래서 덮음, 영문 두 줄 계단 · 한글 이름 2칸 · 설명 3칸, 오른쪽 여백 점) → 「왜 부드럽지」 4칸 → 직접 만드는 4단계 사진 칸(짝수 칸 아래로) → Showroom(NICE NEWS 자리, 줄 목록) → CONSULT 줄(STOCK 자리) 
- 백업: v2 홈 · 레이아웃 · 프리로더 · 버튼 `_assets/legacy-pages/v3/*-v2.*.txt`. MShell · MFooter · m.css는 그대로(레이아웃에서만 뺌, 버튼 · 서브 스타일은 m.css에 남아 있음)
- 서브페이지(같은 날 이어서): 공통 부품만 바꿔 전 페이지 적용, 모양 `app/(site)/sub-g.css`(g.css 뒤, 새 이름 sg-*라 예전 sbx-* 규칙과 안 섞임). `.sub` 바깥 여백 0 + 줄마다 `.g4`
  - `SubHead` = 경로(1~2칸) · 같은 묶음 목록(3~4칸, 지금 = 초록 점) → 아주 큰 영문 → 한글 제목 1~2칸 | 설명 · 상담 버튼 3~4칸 → meta 칸마다
  - `SubPhoto word` = `c/SubHero`: 2~3칸 상자에서 화면 가득 넓어지고 1칸 아래 큰 영문(홈 슬라이드 문법). word 없으면 1~4칸 사진
  - `SubSecHead`(새, 제목 1~2칸 · 설명 3칸 · 버튼 4칸) · `SubStats` 칸마다 숫자(정수면 GCount) · `SubSplit` 제목 1~2칸(따라 내려옴) + 1칸 세로 사진 | 내용 3~4칸 · `SubBox` 열면 dt 3칸 | dd 4칸 · `SubCards` 칸마다 카드 · `SubPager` 이전 1~2칸 | 다음 3~4칸 · `SubBand` 홈처럼 어두운 사진 판(왼쪽 끝~4칸 끝)
  - 예전 부품(도어 목록 · 자료실 표 · 신청서 · 약관)은 여백 · 위 굵은 선만 맞춤, 신청서는 1칸 안내 | 2~4칸 신청서
  - 등장: `components/g/GReveal.tsx`([data-rv] → .in, 페이지 옮길 때마다) — 레이아웃에서 RiseIn 대신
  - 백업: `_assets/legacy-pages/v3/sub-v2.tsx.txt` · `SubHead-v2` · `SubHero-v2` · `method-v2.page`
- 남은 것: 신청서(ConsultForm · PartnerForm) 안쪽 결, 도어 목록 칩 · 탭 결, 폰 세부

---

# OPK 코리아 웹사이트 — 2026-10-28 v2 버전 (Mars 컨셉, 바로 앞 버전 기록)

> 이 폴더는 `opk_2026-10-28`(커밋 541a084, https://<배포 주소 비공개>)을 그대로 복사해 시작한 새 버전입니다.
> 그 아래 「10-28」 구간은 바로 앞 버전 기록이라 일부(헤더 rh-over · 초록 포인트 · 연필 버튼 등)는 아래 「10-28 이후 바뀐 것」으로 대체됨.

## 이 버전 설정
- 브랜치: `opk-2026-10-28-v2` (원격 `designoneon-rgb/korea`에 push함)
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-28-v2` → **배포됨(10-28, Mars 컨셉)** https://<배포 주소 비공개> (10-28 · 10-27 주소는 그대로 남음)
- 로컬: `start-main.bat` → http://localhost:3400 (10-28은 3300, 10-27은 3200 — 동시에 켤 수 있게)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어. 화면 확인: Claude in Chrome 확장은 localhost에 못 붙음 → 이 PC 크롬을 헤드리스 + CDP로 띄워 캡처(프리로더 때문에 7초쯤 기다린 뒤)

## Mars Branding 컨셉 (10-28 v2, marsbranding.com/expertise/branding 참고) — 홈 + 공통 틀 먼저, 서브페이지 본문은 다음 차례
- PM 결정: 이 v2 폴더에 바로 · 홈 + 공통 틀 먼저 · 포인트 색은 OPK 로고 초록 #6EB92B(Mars 라임 대신)
- 틀 `components/m/MShell.tsx` + `app/(site)/m.css`: 오른쪽 세로 초록 띠 4개(도어 · 브랜드 · 쇼룸 · 엔터프라이즈, `components/m/sections.tsx`에 선 아이콘), 지금 묶음의 띠는 왼쪽 + ← 홈. 띠를 누르면 초록 판이 화면을 덮었다가 새 페이지에서 왼쪽 띠로 접힘. 위 1px 상자(로고 | 메뉴, 오른쪽 ↗ 상담 신청) — 내리면 숨고 올리면 나옴. 메뉴 = 초록 판. 900px 이하는 띠 없음. 본문 여백은 `--sl` · `--sr`(html:has(.ms-cur))
- 버튼 `components/r/Btn.tsx`(.btn2) = [↗ | 글자] 1px 네모 두 칸. 서브페이지 알약 버튼 · 칩도 모서리 0
- 프리로더: 위 로고 자리 1px 상자에 검은 칸 + 00%~100% → 흰 막이 위로
- 푸터 `components/m/MFooter.tsx`: 검정 판 큰 「상담 신청」 + 화면 끝까지 초록 판(큰 메뉴 · ↗ 큰 상자 · 회사 정보 · 큰 연락 줄)
- 홈 `app/(site)/page.tsx` + `home-m.css`: 큰 세 줄 위로 롤러 선 그림이 떨어져 쌓임(`components/m/MLines.tsx` MFall, 마우스로 밀림) → 「OPK Korea」 + 바로가기 → 검정 띠 안 도는 롤러(MRollers) → 큰 두 줄 + 소개 → 「왜 부드럽지」 열고 닫는 목록 → 1px 상자 줄 문 방식 카드 4개 + 검정 전체 보기 줄 → 파주 쇼룸(Mars 고객 후기 자리)
- 백업: 10-28 홈 `_assets/legacy-pages/home-1028.page.tsx.txt`, 레이아웃 `layout-1028.tsx.txt`, 프리로더 · 버튼 `_assets/legacy-pages/v2/*-1028.*.txt`. CHeader · HeaderTone · CFooter · ConsultFab은 레이아웃에서만 뺌(파일 그대로)
- 서브페이지(같은 날 이어서): `app/(site)/sub-m.css`(m.css 뒤) + 공통 부품만 바꿔 전 페이지에 적용. `SubHead` = 큰 영문 + 두 줄 목록 → 검정 롤러 띠 → 큰 한글 제목 · ↗ 상담 신청 · 1px 정보 칸(경로는 왼쪽 띠가 대신해 안 그림). `SubBox` = 열고 닫는 줄(details, 글만 있으면 닫힘 · rows 있으면 열림). 숫자 줄 · 카드 · 도어 목록 = 1px 칸 격자, 이전 · 다음 = 큰 글자 두 칸, `SubBand` = 홈 문 방식 카드 같은 1px 상자 줄(.mbd) + 검정 「파주 쇼룸 안내」 줄. 제목 굵기 500. SubHero 사진 위 영문은 숨김(머리에 있어서)
- 남은 것: 신청서(.cf) 글자 굵기 · 입력칸 결, 모바일 세부 확인

## 10-28 이후 바뀐 것 (이 폴더에 들어 있음)
- 헤더: 바탕 투명, `components/c/HeaderTone.tsx`가 헤더 아래 바탕색 밝기를 재서 `html.hd-dark`(흰 글자) 토글. ※ 스크롤하면 헤더가 사진 · 글 위에 겹쳐 잘 안 읽히는 문제 남음 (PM에게 반투명 바탕 / 내릴 때 숨기기 중 선택 물어본 상태)
- 글꼴: 영문 · 숫자 Satoshi(`public/fonts/satoshi`, 300~900) → 한글은 Pretendard로 이어짐 (`--font` in c.css). 영문 큰 글자는 400. 손글씨 서명만 예외
- 초록 포인트 제거 (제목 · 번호 모두 검정 #151715)
- 홈: 첫 화면 사진이 줄어들어 첫인사(RIntro) 세로 사진 자리로(`RHero` intro 슬롯, 넓은 화면만) · 공간 구간 배경 흰색 · 쇼룸 띠가 공간 구간을 덮으며 올라옴(RSpaces `data-tail`, `--q`로 어두워짐) · 오시는 길 상자 넓게 · 가운데 · 배경 사진 고정
- 서브페이지 리디자인: `app/(site)/r-base.css`(c.css 뒤에 불러옴) — 공통 버튼 .btn2, 연필 선 변수를 1px 선으로 바꿈, 연필 알약 → 1px 알약, 회색 바탕 제거. `SubHero` = 액자 → 화면 끝까지, `SubBand` = 고정 사진 위 흰 상자(.sbr-band), 도어 카드는 손그림 대신 사진

---

# OPK 코리아 웹사이트 — 2026-10-28 버전 (현재 작업 폴더)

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
