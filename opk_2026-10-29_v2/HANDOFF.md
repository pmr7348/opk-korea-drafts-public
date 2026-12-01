# OPK 코리아 웹사이트 — 2026-10-29 v2 버전 (현재 작업 폴더)

> 이 폴더는 `opk_2026-10-29`(선과 점 컨셉 · 홈 풀페이지 큐브 · 서브 옆 큐브, https://<배포 주소 비공개>)를 그대로 복사해 시작한 새 시안입니다.
> **이 맨 위 구간이 현재 기준.** 그 아래 「10-29」 구간이 지금 코드 상태의 설명이고, 더 아래는 예전 기록입니다.

## 이 버전 설정
- 브랜치: `opk-2026-10-29-v2` (원격 `designoneon-rgb/korea`, 10-29 커밋 · push 완료). 시작 커밋에 10-29에서 커밋 안 됐던 작업(선과 점 리디자인 · LFull · LCube · LGlobe 등)이 함께 들어감
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-29-v2` → **배포됨(10-29, 고리 회색 판 = 최종, 버전 cde78591)** https://<배포 주소 비공개>
- 비교용 고리 검정 판(워커 opk-2026-10-29-v2-black)은 PM 확인 후 회색을 최종으로 정하고 워커 삭제함(10-29). 다시 만들려면 home-mo.css `.mdr-svg use` · `.mdr-svg.lit use` fill 을 var(--ink) 로. 커밋 · push는 아직
- 10-29 PM(배포 뒤): 홈 「여덟 가지 방식」 처음 패턴 — PC 고리 크기 0.9H→1.06H, 위 -3%에서 시작(둥근 위 모서리 바로 밑까지 채움, 살짝 잘림), 좌우로 밀어냄(안쪽 끝이 예전보다 폭 3% 바깥 · 가운데 폭 12%는 항상 비움). 가운데 제목 크게 · 굵게(clamp 30–50px, 700). 재배포함(버전 204818c8)
- 10-29 PM: 홈 첫 화면 제목(.moz-h) 행간 1.16 → 1.3
- 10-29 PM: 홈 「여덟 가지 방식」 왼쪽 사진(.mdr-ph) — 화면 높이 860 이하 150px로 작게, 720 이하는 숨김(낮은 노트북 화면에서 사진이 아래 화살표 바를 덮던 것)
- 10-29 PM: 홈 「여덟 가지 방식」 처음 패턴 2차 — 고리 크기 0.82배로 작게(ringK, 자리 · 위아래 꽉은 그대로), 좌우로 더 밀기(폭 3% → 7%, 가운데 폭 20% 이상 비움)
- 10-29 PM: 「여덟 가지 방식」 01 · 02 도 세미 3D 로 되돌림(PM: 쓰는 게 더 예쁨) — 01 레일 셋(깊이 셋) · 초록 = 천장 판, 02 room + 앞뒤 짝 깊이 다름, 카메라 01 yaw 24 / 02 yaw -24 (flatRoom 삭제)
- 10-29 PM: 위 변경(제목 행간 · 사진 높이 대응 · 패턴 2차 · 01 · 02 세미 3D) 재배포(버전 1118825a)
- 10-29 PM: **언어팩 (한국어 · 영어 · 중국어 간체)** — 주소: 한국어 `/…` · 영어 `/en/…` · 중국어 `/zh/…`. 헤더 Menu 왼쪽 + 메뉴 안에 「KO · EN · 中文」(같은 페이지의 다른 언어로)
  - 구조: 한국어 원본은 그대로, `scripts/i18n-gen.cjs` 가 app/(site) 에서 쓰이는 파일 56개를 언어마다 복사(app/en · app/zh · i18n/gen/…)하며 한글 글을 `i18n/dict.json`(한국어 → en · zh, 657개)으로 바꿈. 모든 페이지 정적 그대로(Cloudflare CPU 걱정 없음)
  - `npm run dev` · `npm run build`(= opennext 빌드) 앞에서 자동 생성. 생성물은 손대지 말 것(.gitignore). **한국어 글을 고치거나 새로 쓰면** `npm run i18n` → `i18n/missing.json` 에 빠진 글이 나옴 → dict.json 에 en · zh 추가(없으면 한국어 그대로 나옴)
  - 바뀐 원본: app/layout.tsx → app/(site)/layout.tsx 로 합침(언어마다 root 레이아웃, `<html lang>` 다름, 예전 파일 _assets/legacy-pages/v6/root-layout-1029.tsx.txt), `lib/lang.ts`(LANG · withLang), `i18n/LangLink.tsx`(복사본의 next/link → 주소 앞 /en · /zh), `i18n/nav.ts`(복사본 usePathname → 앞 /en · /zh 뗀 주소)
  - 중국어: Noto Sans SC(--f-sc, 중국어 페이지에서만 받음), keep-all 끄고 글자 단위 줄바꿈. 방식 짧은 이름은 「도어 · Door」 떼기
  - 배포함(버전 490d6150). 빌드 중 Google 글꼴 받기가 한 번 실패(next/font, 네트워크) → 다시 돌리니 됨
  - 번역은 AI 초벌 — 확인 필요: 영문 회사명 「OPK Korea Co., Ltd.」, 주소 중국어 표기(도로명은 로마자 Odo-ro 33), 「독일 법인」=German subsidiary, 「내년 1월(계획)」 같은 상대 날짜
- 10-29 PM: /showroom/consult Error 1102(Cloudflare CPU 한도) 고침 — searchParams 로 매번 서버 렌더(ƒ)하던 걸 정적(○)으로, ?door · ?opts 는 ConsultForm 이 브라우저에서 읽음. 이제 모든 페이지 정적. 재배포(버전 6e60c2b1)
- 로컬: `start-main.bat` → http://localhost:3800 (10-29는 3700, 10-28 v4는 3600 — 동시에 켤 수 있게)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어
- 화면 확인: `node _assets/scripts/shot.mjs http://localhost:3800/ <저장 앞부분> 1568 880 "0|900|js:..." 7000`

## 10-29 v2 작업 기록
- **10-29 PM 요청: https://motoya-united.co.jp/ 메인 페이지를 레퍼런스로 홈을 새로** (이전 선과 점 홈 백업 `_assets/legacy-pages/v6/home-1029.page.tsx.txt`, 레퍼런스 캡처는 세션 임시 폴더라 남지 않음)
  - 파일: `app/(site)/page.tsx` + `app/(site)/home-mo.css`, 부품 `components/mo/` (MoHeader · MoHero · MoZoom · MoWall · MoDoors · MoScatter · Paren · data.ts · logo.ts)
  - ⚠ 클래스 앞머리는 `mo*`(moh · mohero · moz · mow · mod · mos · mon · moc · mof) — `.mh` `.ms` `.mf` `.md` `.mhero` 는 예전 m.css · globals.css · home-l.css 와 겹쳐서 바꿈
  - 홈에서만 `html.mo-on`(MoHeader 가 붙임) → 레이아웃의 LHeader · LFooter · 낟알 · 좌표 커서 숨김, 흰 바탕. 서브페이지는 아직 10-29 선과 점 그대로
  - 순서: ① 첫 화면(왼쪽 굵은 「한 번 달면, 더는 신경 쓰지 않는 문.」 + 오른쪽 둥근 사진이 5.2초마다 옆으로 넘어감, 오른쪽 아래 쇼룸 탭 고정) ② 로고 줌(620svh 고정: 원본 로고 SVG 「o」 속 구멍 안에서 사진 + (괄호 말)이 흐르다 카메라가 빠지며 opk 로고 전체 → 아래 한 문장. 레퍼런스의 「MOT( )YA」 괄호 자리 = o 구멍(아래가 트인 원 = 문 열린 자리). viewBox 를 매 프레임 바꿔 확대, 흰 덮개 mask 에 o 구멍만 뚫음) ③ 브랜드 말 벽(왼쪽 「opk (괄호 말)」 줄이 흐르고 아래 줄은 글자가 지워져 ■, 스크롤하면 다시 쳐짐 / 오른쪽 브랜드 글 고정) ④ 여덟 가지 방식 색 카드 쌓기(sticky, 다음 카드가 덮으면 앞 카드가 위로 밀리며 기울고 흐려짐, 카드 안 사진 3장 넘김, 오른쪽 끝 번호 바퀴) ⑤ 긁힌 검은 구간(속도 다른 사진들 + 가운데 고정 「(한 번 달면 …)」) ⑥ Notice(쇼룸 준비 중 · 2027 런칭(계획) · 방식 3종 추가 예정 — 날짜 지어내지 않음) ⑦ 검은 바탕 쇼룸 · 엔터프라이즈 카드 + 흐르는 사진 타일 ⑧ 흰 푸터(사이트 지도)
  - 방식별 색 · 괄호 말은 `components/mo/data.ts` 의 KW (예: 퍼펙트 슬라이딩 = (겹쳐 열리는) 노랑)
  - 900px 이하: 사진 위 · 문장 아래, 카드는 세로, 번호 바퀴 · Brand 링크 숨김
- 10-29 PM: 첫 화면 → 사진 구간이 끊긴다(원본은 첫 화면 사진 줄이 점점 멀어지며 그대로 갤러리가 됨) → **첫 화면을 MoZoom 안으로 합침**(MoHero 삭제). 첫 화면 = 사진 평면의 가운데 줄을 크게 당겨 본 상태, 스크롤 0~20% 동안 카메라가 빠지며 사진이 작아지고 사이 칸이 벌어지며 (괄호 말)이 커지고, 위아래 줄이 들어옴. 슬라이드는 가운데 줄이 한 칸씩 옆으로(맨 위에 있을 때만, 7칸마다 같은 그림 자리로 몰래 되돌림). 구간 높이 760svh(폰 640) → 10-29 PM 560svh(폰 480)
- 10-29 PM: 첫 화면 제목 = 앞 사진 끝 ~ 가운데 사진 사이 빈칸의 36% 지점(JS 계산, 폭 바뀌어도 따라감)
- 10-29 PM: 괄호 띠 색 뺌(너무 닮아서) → 괄호 말의 *별표* 부분만 로고 초록 #6cbd45 (data.ts kw 예 "천장 홈 *18mm*", Paren.tsx Hi, 벽 구간 타이핑도 유지). 방식 카드 바탕색은 아직 그대로
- 10-29 PM: 괄호 안 3D 부품 — 줌 구간 세 칸에 하나꼴로 글자 대신 투명 PNG(롤러 분해도 · 롤러 · 레일+댐퍼, `public/media/thumb/generated/*-cut.webp` sharp 로 잘라 줄임)
- 10-29 PM 잔손질: 갤러리 줄 간격 넓힘(데스크톱 max(.4H, 사진높이+.12H)) · 괄호 안 3D 는 같은 폭 칸(4.6em + 양옆 .45em) · 사진 비율 3:2 → 1.72:1(첫 화면 사진 위아래 덜 길게, JS h 와 CSS aspect-ratio 같이) · 로고 「o」를 원 두 개 + 아래 틈으로 다시 그림(트레이스라 확대하면 왼쪽이 각졌음, logo.ts)
- 10-29 PM: 어두운 사진 구간(MoScatter)을 줌 바로 아래로 옮김 + 가운데 괄호 한 문장 → **브랜드 글 흰 카드**(1996년… · 로고 · OPK 이야기). 그래서 브랜드 말 벽(MoWall)은 오른쪽 글 칸을 빼고 「opk (괄호 말)」 12줄만 화면 전체 폭, 어두운 구간 위로 둥글게 덮으며 시작. 순서: 첫 화면·줌 → 어두운 사진+브랜드 글 → 말 벽 → 방식 카드 → Notice → 쇼룸·엔터프라이즈 → 푸터
- 10-29 PM: 브랜드 글 = 흰 카드 → 카드 없이 큰 흰 글자 + mix-blend-mode: difference(.mos-pin 에 걸어야 사진과 섞임), 끝 줄 「한 번 달면…」 뺌, 어두운 구간 위 라운드 뺌
- 10-29 PM: 「opk (괄호 말)」 줄 벽(MoWall, 삭제) → **고리 구간 `MoRings`**: PM 이 준 패턴 `Downloads/SVG/Asset 1.svg`(로고 「o」 373개, 왼쪽 빽빽 → 오른쪽 흩어짐)을 `components/mo/rings.ts`(path + getBBox 가운데)로 옮겨 양쪽 끝에(오른쪽은 좌우 뒤집음), 가운데 괄호 말이 한 개씩 쳐졌다 지워짐(■ 깜빡, 별표는 초록). 스크롤하면 고리마다 다른 속도 · 방향으로 돎. 로고 그림은 `components/mo/Mark.tsx` 로 뺌. 폰은 패턴 위 · 말 · 패턴 아래
  - 등장(PM 1번 안): 화면 72% 선에 닿으면 한 번 — 틈을 모두 아래로 맞춘 채 바깥 빽빽한 쪽부터 커짐(~1초, 살짝 넘쳤다 돌아옴) → 1.35초부터 하나씩 제자리 각도로 풀림(~1.1초). 틈 방향은 헤드리스 크롬 isPointInFill 로 재서 rings.ts 4번째 값. 동작 줄이기면 등장 생략
- **10-29 PM: 고리 구간 + 색 카드 구간 → `MoDoorRings` 하나로** (MoRings · MoDoors 삭제, 색 카드도 사라짐): 화면 고정(높이 (1.35 + 8×.9)×100svh)
  - 처음 = 고리 패턴 양쪽 + 가운데 「Doors / 문이 열리는, 여덟 가지 방식」(괄호 말 타이핑은 뺌 — 위 브랜드 글과 메시지가 겹쳐서). 등장 = 틈 아래로 맞춰 커짐 → 풀림
  - 스크롤하면 방식마다 고리 746개(패턴 ×2)가 휘어 돌며 날아가 오른쪽에 문 정면 도면(`components/mo/doorShapes.ts` — 선 · 빗금 · 점선 · 화살표를 고리 간격으로 찍음, 틈은 모두 아래), 남는 고리는 작아져 사라짐. 왼쪽 = 01/08 + 진행선 · (괄호 말) 문으로, 집이 달라집니다. · 이름 · 한 줄 · 작은 사진 · 자세히 보기 · 문 방식 전체(글은 고리가 40% 모였을 때 바뀜)
  - `rings.ts` 는 이제 [가운데 x, y, 반지름, 틈 방향] + 고리 한 개 모양 RING_D(<use> 로 찍음). 원본 SVG 는 `_assets/svg/rings-asset1.svg`
  - 폰: 도면 위 · 글 아래(사진 숨김), 처음 패턴은 위 왼쪽 · 아래 오른쪽
  - 10-29 PM: 고리 움직임을 시간 비행 → **용수철**(스크롤은 목표만, 고리는 매 프레임 끌려감, 고리마다 세기 다름, 목표 바뀔 때 옆으로 튕김 + 한 바퀴) — 다다다 굴려도 멈칫 없음. 도면 칸 한 번 더 줄임(x .52W · y .29H · .34W × .42H)
  - 10-29 PM: **풀페이지 한 장씩**(weder.kr 참고) — 구간이 고정된 동안 휠 · ↑↓ · PageUp/Down · Space · 스와이프 한 번 = 한 장(1초 스르륵). 넘기는 중 새로 굴린 휠은 최대 2장까지 받아 이어서 넘김(다다다), 트랙패드 관성은 무시(새 입력 = 180ms 쉼 · 띄엄띄엄 큰 값(마우스 한 칸) · 다시 커진 값). 처음 장에서 위로 · 08 에서 아래로는 놓아 줌. 자동 넘김도 같은 goTo 사용
  - 10-29 PM: 01 · 02 는 정면 평면(카메라 0°), 03 부터 카메라가 부드럽게 돌아 세미 3D(평면일 땐 흔들림 없음) — 더 극적이게. 괄호 말(줌 갤러리) 글자 볼드
  - 10-29 PM: **전체 Lenis**(components/mo/MoLenis.tsx, lenis@1.3.4, window.__lenis) — 메뉴 열면 stop, 고리 구간 스크롤 잡기는 scrollTo immediate + stop/start, 페이지 옮기면 맨 위, 동작 줄이기면 끔
  - 10-29 PM: 서브페이지 머리 왼쪽 위 모서리에 고리 패턴(RingCorner, 옅은 회색 · 몇 개 초록, 폭 26vw(최대 460) 모서리부터 오른쪽 아래로 둥글게 사라짐 — 경로 · 영문 라벨 뒤까지 깔리는 버전이 PM 확정. 화면 고정은 시도 후 취소)
  - 10-29 PM: **서브 버튼 규칙** — 주요 행동(상담 · 방문) = 괄호 버튼, 나머지 이동(구간 링크 · 예전 Btn) = 밑줄 글자 링크 .sm-link / .btn2 덮어쓰기. 서브에선 검은 원 버튼 안 씀
  - 10-29 PM: **서브 버튼 통일(완료)** — doors 끝 CTA 짝 「( 쇼룸 방문 · 상담 신청 o )  쇼룸 안내 →」 두 모양만. 공용 `components/site/SubBtn.tsx`: SubCta(괄호, href 없으면 보내기 button) · SubLink(밑줄 →, external ↗). 바꾼 곳: 예전 Btn 4곳 → SubLink, 지도 링크 2곳 → SubLink external, 신청하기 · 문의 보내기 · 완료 화면 · 구성 요약 「이 구성으로 상담 신청」 · 「나만의 문으로 바꾸기」(OpenCustomize) → 괄호 버튼. SubHead · SubBand · SubSecHead 도 SubBtn 사용. 보내기 버튼은 입력 칸 줄에 맞춰 왼쪽 정렬(.cf-submit padding-left 230). 그대로 둔 것: 필터 칩 · 탭 · 개인정보 글 링크 · 떠 있는 「맞춤 옵션」/닫기
  - 10-29 PM 정정: PM 뜻은 「두 버튼 다 오른쪽 모양으로」 → 서브 버튼은 밑줄 글자 링크(.sm-link) 한 모양만. SubCta 도 sm-link 로 그림(보내기 button 포함), OpenCustomize 도. 괄호 버튼(.mft-cta)은 푸터에만 남음
  - 10-29 PM: CTA(SubBand) 제목은 첫 쉼표에서 두 줄, 버튼은 주 = 괄호 버튼(.mft-cta.sm-cta) · 보조 = 밑줄 글자 링크(.sm-link)
  - 10-29 PM: 신청 버튼 — .cf-submit 은 칸, 실제 버튼 .cf-submit .btn 을 꾸밈(예전 연필 그림 버튼이 겹쳐 보였음), 폼 표 · 구간 줄의 예전 연필 선도 끔
  - 10-29 PM: 서브페이지 머리 「상담 신청」 = 푸터와 같은 괄호 버튼(.mft-cta.sm-cta, 「상담」 초록 · 작은 고리). MoZoom 은 화면이 사라진 뒤 남은 프레임이 그리지 않게 dead 가드(페이지 이동 시 setAttribute null 오류)
  - 10-29 PM: 서브페이지 머리 제목(.sm-h1) 끝에 초록 마침표(::after) — 홈 첫 화면과 같은 규칙, 제목 문자열엔 마침표 쓰지 말 것
  - 10-29 PM: 푸터 문장 아래 괄호 CTA 「( 쇼룸 방문 예약 → )」(.mft-cta, 화살표 대신 작은 고리 · 올리면 고리가 반 바퀴, 괄호가 벌어지고 글자만 초록 — 초록 띠 없음, 「방문」 초록은 흰 푸터에서만) → /showroom/consult
  - 10-29 PM: 문 여닫기는 방식이 바뀌는 순간 바로 시작(첫 .4초 쉼 건너뜀) — 고리가 모이는 동안 · 카메라가 도는 동안에도 문이 움직임
  - 10-29 PM: 고리 구간 처음 패턴은 회색 #c4c7c2(검정이 너무 셈), 도면(lit)으로 넘어가면 조금 진한 회색 #8a8e88
  - 10-29 PM: **초록 고리** — 처음 패턴은 가운데 쪽 흩어진 고리 8개(= 여덟 가지 방식, GREEN0), 도면은 방식마다 핵심 부품(doorShapes 의 accent part)에 앉는 고리만 초록: 01 천장 레일 · 02 앞 짝 손잡이 · 03 가운데 두 손잡이 · 04 벽 속 자리 · 05 천장 걸이 · 06 접히는 경첩 · 07 회전 축 · 08 경첩 (손잡이 · 경첩선은 문짝과 같이 움직임). 왼쪽 글에 「● 초록 = …」(ACCENT_LABEL)
  - 10-29 PM: 첫 화면 제목 마지막 마침표만 로고 초록(.moz-dot)
  - 10-29 PM: **서브 남은 부품** — app/(site)/sub-mo-parts.css(레이아웃에서 sub-mo.css 다음): 예전 Btn → 검은 원 화살표, 문 목록(큰 탭 · 알약 칩 · 둥근 카드, 예전 지그재그 끔), 폼 겉(왼쪽 안내 따라옴 | 폼) · 신청 폼(둥근 입력칸 · 알약 라디오/칩 · 검은 둥근 신청 버튼, 예전 밑줄 입력 !important 이김), 디자인 비교(예전 .staged-mark 가 큰 원으로 사진 덮던 것 고침), 자료실 표(초록 번호 · 알약 분류), 개인정보 본문
  - 10-29 PM: **서브페이지는 흰 바탕으로 끝** — SubBand(CTA) · SubPager 흰 바탕, 푸터는 경로가 / 가 아니면 .mft.light(흰 → 아주 옅은 회녹 · 글자 검정) + LGlobe grey(회색 점). 홈만 검정 → 초록 · 흰 점
  - **10-29 PM 서브페이지 = 홈 결로** — 레이아웃이 MoHeader · MoFooter 를 모든 페이지에(홈 page.tsx 에선 뺌), 예전 LHeader · LFooter · LCursor · LDust · LReveal · LCube · 낟알 뺌. home-mo.css · 새 sub-mo.css 를 레이아웃에서 불러옴(:root 에 --mo-* 값)
    - SubHead(작은 경로 · 같은 묶음 탭 = 작은 고리 + 지금만 괄호 · 초록 번호 / 영문 라벨 / 굵은 큰 한글 제목 / 설명 + 상담 신청 원 화살표 / 정보 줄 = 노티스 결) · sub.tsx 블록(SubPhoto 둥근 넓은 사진 + 큰 영문 difference · SubStats 큰 숫자 + 선이 그어짐 · SubSplit 따라오는 제목 | 글 · SubBox FAQ 결 · SubCards 둥근 카드 + 초록 원 화살표 · SubBand 검은 띠(푸터로 이어짐) · SubPager 문 도면 아래 바처럼 좌우 반)을 새로, 클래스 sm-*. 페이지 겉 = "sub sm"
    - 예전 것 백업: _assets/legacy-pages/v6/SubHead-1029 · sub-1029 · layout-1029. 예전 CSS(c · g · e · l · sub-*) 는 아직 문 목록 · 상담 폼 · 비교 등이 써서 남김(그 부품들은 아직 예전 결) — sub-mo.css 에서 이미지 점 무늬 · 흑백 · 종이 바탕 · 제목 굵기 · sg-grid4 등을 덮어씀
  - 10-29 PM: **메뉴 판 = urban-home 결** — 왼쪽 43% 사진(gallery-wide, 어둡게) + 흰 로고 | 오른쪽 짙은 초록 #23441a 줄 목록(작은 고리 · 하위 메뉴가 있는 줄은 줄 전체가 FAQ 처럼 펼침 버튼, 펼친 줄 초록 · + → −, 줄이 차례로 들어옴), 아래 개인정보 · 상담 시간 · 저작권. 영문 큰 제목 · 세로 영문 없음. 열리면 가운데 로고 숨김, 닫기 = 흰 원. 폰은 사진 없이 초록만
  - 10-29 PM: FAQ 답 아래 여백 — margin 이 details 밖으로 빠져 padding 으로
  - 10-29 PM: **노티스가 문 도면 화면을 덮으며 올라옴** — .mdr 330svh(마지막 한 화면 = 덮는 몫), .mon margin-top -100svh · z-index 3, 덮이는 동안 문 화면 --cv 로 6% 작아지고 65% 어두워짐. 패턴 → 01 기준은 화면 높이 .39 내림(px 기준으로 바꿈)
  - 10-29 PM: 어두운 사진 구간 — 사진을 가운데 글(약 30 ~ 70%) 밖 양옆으로, 몇 장만 끝을 스침. 공장 사진 → two-panel-sliding-4. 그중 두 장(오른쪽 위 two-panel · 왼쪽 가운데 pocket)은 g: l/r 로 화면 폭과 상관없이 글 줄 끝(가운데 ± 200px)에 살짝 닿음
  - 10-29 PM: 푸터 큰 글자 「Doors that move.」 뺌(저작권 줄 위 여백으로 대신)
  - 10-29 PM: 노티스 · FAQ 등장 — MoInView 가 .mon-col 에 .in(화면 85% 선), 제목 · 쇼룸 소식이 올라오고, 구분선(가상 요소)이 왼쪽부터 그어지며 줄이 .09초씩 차례로 떠오름, FAQ 칸은 .18초 늦게
  - 10-29 PM: 노티스 · FAQ · 푸터 내용 최대 폭 통일 --mo-max 1800px(1640 은 너무 좁음)(--mo-side 로 좌우 여백 계산). 푸터 색 = 포인트 초록에서만(검정 16% 유지 → 아주 짙은 초록 #22381c, 초록 빛 번짐, 큰 글자도 초록 20%)
  - 10-29 PM 푸터 3차: 선 지구본(밤티) 뺌 → **점 세계지도 LGlobe 를 dark 옵션으로**(육지 밝은 점 · 바다 옅은 흰 점 · 핀 선 흰색, 독일 OPK Europe ↔ 파주 OPK 코리아 초록 호), 윗부분이 위 검은 구간에 걸치고 아래로 마스크 페이드. LGlobe 에 dark · className prop 추가(기존 쓰임 없음), .lglobe 기본 CSS 는 home-mo.css 에
  - 10-29 PM 푸터 2차(PM: 위 구간과 자연스럽게): 바탕 = #0d0d0d 로 시작해 14% 까지 검정 유지 → 아래로 푸른 회색 · 연보라. 지구본 = 떠오르는 행성(가운데가 아래, 윗호가 푸터 위 검은 노티스까지 ~9vw 올라옴, z-index 2), 점 무늬 판은 뺌(큰 화면에서 뿌연 판 + 아래 일자 잘림), 선만 · 아래로 갈수록 옅어짐, 테두리 호는 조금 진하게
  - 10-29 PM: **쇼룸 · 엔터프라이즈 사진 타일 구간(.moc) 삭제**, 푸터 → `components/mo/MoFooter.tsx`(toss.im 푸터 결): 검은 노티스에서 이어지는 푸른 회색 · 연보라 그라데이션, 위에 걸린 큰 선 지구본(경선이 천천히 돎 · 둘레만 점 무늬 · 파주 초록 점 맥박), 왼쪽 TAGLINE 두 줄, 오른쪽 메뉴 4열 + (주)오피케이코리아 · 상담 시간 · 쇼룸 주소 · 링크, 맨 아래 반투명 큰 「Doors that move.」(토스 「All in one App」 문구는 안 따라 함). 예전 .mof 푸터 CSS 지움
  - 10-29 PM: 노티스 · FAQ 위 여백 190px, 제목 작게(최대 72px), Notice 도 FAQ 와 같은 한 줄(번호 · 제목 · 때 · 화살표, 꼬리표 · 설명 뺌), 5줄로 — 추가 2줄 「문이 열리는 8가지 방식을 소개합니다」(/doors) · 「쇼룸 방문 상담을 신청할 수 있습니다」(/showroom/consult), 때는 「지금」
  - 10-29 PM: **노티스 | FAQ 좌우 두 칸** — 왼쪽 Notice 줄 목록(번호 · 꼬리표+때 / 제목 / 설명 · 화살표), 오른쪽 FAQ 5개(details name 으로 하나만 열림, + → −, 열린 질문 초록). FAQ 답은 site.ts smoothStory · careSteps · showroom 문장 그대로, 질문 문구만 새로 씀(PM 확인 필요). 폰은 위아래
  - 10-29 PM: **노티스** = 큰 「Notice」(최대 200px, 오른쪽 아래 쇼룸 소식) + 화면 폭 줄 목록(번호 초록 · 알약 꼬리표 · 때 · 큰 제목 · 설명 · 화살표, 위아래 가는 선, 올리면 줄이 밝아지고 안쪽으로 들어오며 화살표 초록). 카드 · 사진은 뺌. 폰 = 번호 · 꼬리표 · 때 / 제목 / 설명
  - 10-29 PM: 어두운 사진 구간 300 → 200 → 160svh(폰 220 → 150 → 125), 사진 크기 ×.8 · 패럴랙스 ×.7
  - 10-29 PM: **서브 메뉴** — 위 바 바로 아래 한 줄에 방식 8개(작은 고리 + 「01 퍼펙트 슬라이딩」, 「도어」 뺀 이름). 지금 방식 = 굵은 괄호 + 초록 번호 · 초록 고리, 올리면 진해지고 고리가 반 바퀴. 누르면 바로 그 방식으로(jump). 바와 함께 나타남, 폰은 옆으로 밀어 봄
  - 10-29 PM: 방식 글 묶음 = 화면 안쪽(left clamp(30px, 9vw, 180px)) · 위아래 바 사이 세로 가운데, 「문 방식 전체」 링크 뺌 (폰은 그대로 도면 아래)
  - 10-29 PM: 처음 한 번, 위에서 내려와 고리 구간이 화면에 붙으면 고리가 다 나타날 때까지(등장 시작부터 1.1초 — 등장도 빠르게: 커짐 ~1.1초, 풀림 1초부터 ~.9초) 스크롤을 잡아 둠(휠 · 터치 · 스크롤 키 막고 구간 맨 위로 되돌림). 아래에서 올라오거나 이미 지나 있으면 안 잡음
  - 10-29 PM: 레터박스 바는 고리가 출발하는 그 순간 켬(lit 상태, 글보다 먼저). **노티스부터 아래(쇼룸 · 엔터프라이즈 · 푸터) 모두 검은 바탕 #0d0d0d**(바와 같은 색, 둥근 모서리 · 겹침 뺌), 노티스 카드 #1a1a1a · 태그 흰색 · 로고 흰색, 셋 다 data-tone=dark(헤더 흰색)
  - 10-29 PM: **영화 레터박스** — 01 로 넘어가면 위(12vh) · 아래(14vh) 검은 바가 1초 동안 미끄러져 들어옴(패턴으로 올리면 빠짐). 아래 바 = 좌우 반씩 이전 · 다음 버튼(긴 화살표, 올리면 초록 + 화살표가 그쪽으로 밀림), 둥근 화살표는 뺌. 위 바는 data-tone=dark → 헤더 흰색(MoHeader 가 transitionend 에도 다시 확인)
  - **10-29 PM 최종: 방식끼리 스크롤 넘김 · 풀페이지 · 자동 넘김 전부 뺌** — 구간 230svh, 화면 고정. 화면 절반 넘게 들어오면 패턴 등장, **패턴 → 01 은 스크롤**(구간 30% 넘게 내리면 모이고 올리면 다시 패턴, 화살표로 고른 방식을 기억), 방식끼리는 오른쪽 아래 큰 원 화살표 둘(이전 · 다음, 올리면 초록) · ←→ 키로만 한 장씩(08 다음 01). 아래 「풀페이지」 · 「반 박자」 기록은 그 전 시도
  - 10-29 PM 손질: 반 박자 늦음 → 넘기는 중엔 스크롤 위치 대신 넘길 장(step)을 바로 목표로(입력 즉시 고리 출발), 스크롤은 빠르게 출발 .8초, 용수철 더 세게(ω 9.5 ~ 14), 글 .2초 뒤. 「01 갔다 바로 02」 → 구간에 막 고정된 .45초 휠 흡수 + 넘기는 중 추가 입력은 절반 지난 뒤 새 손짓만 1장까지. 01 · 02 는 바닥판 · 깊이 없는 처음 정면 도면(flatRoom, z 0)
  - 10-29 PM: **세미 3D** — doorShapes.ts 를 3D 선(x · y · z 깊이)으로 바꾸고 project()로 비스듬히 투영(기본 yaw -20° · pitch 12°, 포켓 30°/14°, 피벗 · 여닫이 -30°/18°, 폴딩 -26°/14°, 카메라가 ±4° 천천히 흔들림, 가까운 고리는 조금 크게). 바닥 · 천장 = 깊이 있는 판(가는 점선), 슬라이딩은 레일마다 다른 z, 포켓 = 두께 있는 벽, 피벗 · 여닫이 = 실제 3D 회전 + 바닥 호, 폴딩 = 앞뒤 지그재그로 실제 접힘
  - 10-29 PM 추가: ① **열리는 모션** — 도면을 닫힌 모습으로 다시 그리고 문짝 부품마다 move(dx 밀림 · rot 축 회전(정면 원근) · fold 접힘 · clip 벽 속 숨김), 다 모이면 .4초 쉬고 1.4초 열림 → .8초 멈춤 → 1.6초 천천히 닫힘(끝에서 느려짐) 반복 ② **가만히 두면 다음 방식으로** — 한 바퀴(4.6초) 뒤 사용자 입력이 2.5초 없고 구간이 고정 중이면 1.3초 자동 스크롤(휠 · 터치 · 키 · 클릭하면 바로 멈춤, 08 에선 안 넘김) ③ **반자동 전환** — 스크롤은 몇 번째인지만 정하고 고리 비행은 바뀐 순간부터 1.5초 시간으로 끝까지(지금 그려진 자리에서 출발) ④ 도면 칸 작게(데스크톱 x .47W · y .25H · .43W × .52H)
- 10-29 PM: 첫 그림(스크립트 전)에 예전 헤더 · 종이 바탕 · 큰 로고가 잠깐 보이던 것 → 홈 판별을 `html:is(.mo-on, :has(.mo))` CSS 로, 줌 사진층 · 로고는 `.moz-stage.ready` 전엔 숨김
- 10-29 PM: 첫 방문 로딩 화면(LLoader) 레이아웃에서 뺌 → `.site-main` 1.6초 페이드인(l2.css), 첫 화면 제목 올라오기는 .45초부터

---

# OPK 코리아 웹사이트 — 2026-10-29 버전 (이전 버전)

> 이 폴더는 `opk_2026-10-28_v4`(편집 디자인 컨셉 — Satoshi · Instrument Serif, 글줄 사이 사진, https://<배포 주소 비공개>)를 그대로 복사해 시작한 새 시안입니다.

## 이 버전 설정
- 브랜치: `opk-2026-10-29` (원격 `designoneon-rgb/korea`, 아직 push 안 함). 시작 커밋에 v4에서 커밋 안 됐던 작업(편집 디자인 홈 · 서브, 사진 업스케일 · 썸네일)이 함께 들어감
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-29` → **배포됨(10-29, 선과 점 컨셉, 버전 4e71085d)** https://<배포 주소 비공개>. 커밋 · push는 아직
- 로컬: `start-main.bat` → http://localhost:3700 (10-28 v4는 3600, v3는 3500, v2는 3400 — 동시에 켤 수 있게)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어
- 화면 확인: `node _assets/scripts/shot.mjs http://localhost:3700/ <저장 앞부분> 1568 880 "0|900|js:..." 7000` (헤드리스 크롬 + CDP, 프리로더 때문에 처음 7초 대기). 폰은 폭 390 높이 844. js 단계 안에 `|` 쓰면 안 됨(단계 구분자)

## 10-29 작업 기록
- 10-29 PM 요청: seunghyuk.com 처럼 **선과 모션 그래픽** 느낌. 편집 디자인(v4) 위에 얹음 — 글꼴 Satoshi · Instrument Serif 그대로
- 바탕: 거친 연회색 종이 `--paper: #d9d9d7`(e.css, 흰 바탕 자리 모두) + 화면 전체 낟알 `.l-grain`(SVG 노이즈, 살짝 떨림) + 좌표 커서 `LCursor`(작은 네모 십자 + 0540 — 0340, 링크 위에서 커짐, 원래 커서는 그대로)
- 홈 첫 부분이 새 선 · 모션 3구간(`components/l/`, 모양 `app/(site)/l.css`, 모두 canvas + 화면에 보일 때만 돌림):
  1. `LRadial` 가운데 검은 네모에서 문 방식(링크) · 부품 키워드로 선이 자라 뻗음, 마우스가 가까이 오면 선이 휘었다 용수철처럼 복귀, 네모도 마우스를 살짝 따라감 → 스크롤하면 네모가 커져 화면을 덮음
  2. `LTrack` 검은 바탕, 가운데 빛나는 띠 위로 점 수백 개가 레일처럼 흐름(빨리 내리면 빨라짐), 스크롤하면 띠가 문틈처럼 열리고 「Doors that move *quietly.*」
  3. `LConstellation` 문 방식 8 · 부품 이름이 별자리처럼 선으로 이어져 떠다님(마우스 쪽 깊이감), 이름에 올리면 그 선만 밝아짐, 끝에서 바탕이 종이색으로 밝아져 아래 구간으로
- (05) `LDraw` 선 도면 구간: 화면 고정(data-draw-pin), 스크롤로 천장 · 레일 · 롤러 · 유리문 · 댐퍼가 차례로 그려지고 문이 왼쪽으로 열려 댐퍼 앞에서 멈춤
- 그 아래 v4 편집 디자인 구간들(번호만 (03)~(08)로). Why 왼쪽 3D 이미지(soft-close-sculpture-v1.png)는 PM이 넣은 것 — 그대로 둠
- 백업: 10-28 v4 홈 `_assets/legacy-pages/v4/home-v4.page.tsx.txt`
- **10-29 오후 PM 요청: 원본 로고 넣기 + 이전 버전 느낌 걷어내고 「모든 걸 선과 점으로」 다시 디자인** (오전판 백업 `_assets/legacy-pages/v5/*-1029a.*`)
  - 디자인 언어 = 원본 로고(opk 끝이 둥근 선 + 초록 반원 #6cbd45). 글꼴 Satoshi 하나(세리프 섞기 · 알약 · 글줄 안 사진은 l2.css 에서 전부 끔), 작은 대문자 꼬리표 + 중간 크기 제목
  - 틀: `LHeader`(원본 로고 opk KOREA png, 메뉴 앞 점 = 지금 묶음, 아래 1px 선 = 읽은 만큼, [data-tone="dark"] 위에선 흰 로고 · 검정 바탕, Menu = 묶음마다 선 위 점 정거장) · `LFooter`(「● Book a visit ———→」 + 사이트 지도가 한 줄 레일 위 정거장) · `LLoader`(로고 + 선이 그어지고 끝에 초록 점)
  - 사진 = 점: 홈은 `LDots`(진짜 하프톤 캔버스, 밝기 → 점 크기, 왼쪽부터 피어남, 올리면 렌즈처럼 점이 커짐, accent = 초록 점 몇 개, 투명 PNG는 바탕으로 처리) · 서브페이지 img 는 CSS 점 무늬 마스크 + 흑백(올리면 점이 촘촘해지며 사진이 드러남)
  - 홈(`page.tsx` + `home-l.css`): 점에서 뻗는 선(네모 → 점) → 검은 레일 → 연결망 → (03) 1996→2027 연표(`LTimeline`, 한 해 한 점, 지금 = 초록 맥박, 2027 런칭은 계획 = 빈 점) → (04) 방식 목록(`LMethods`, 줄마다 여는 방식 선 도면 — 올리면 밀림 · 접힘 · 회전, 오른쪽 점 사진) → (05) 선 도면 → (06) 왜(세로 선 위 점 4개, 왼쪽 3D 이미지도 점으로) → (07) 만드는 4단계(가로 선 위 정거장 + 점 사진) → (08) 쇼룸(`LMap` 점 격자 위 한 점 + 파문 + 십자선)
  - 서브페이지: 큰 영문 이름 · 탭(점) · 정보 줄(점) · 구간 번호(● 01 — Section) · 숫자 칸(선 + 점) · 칩(밑줄) · 버튼(점 + 선)로 l2.css 에서 덮어씀. 마크업은 그대로
  - 사실 확인 안 된 문구는 넣지 않음(연표 중간 연도 · 서울에서 거리 등 뺌)
- **10-29 오후 2차: 윗부분(점에서 뻗는 선 · 검은 레일 · 별자리 연결망)이 레퍼런스와 너무 닮았다 → 뺌**(파일 LRadial · LTrack · LConstellation 은 남김). 대신 아래 구간들(연표 · 방식 도면 · 점 사진) 결의 첫 화면 `LHero`:
  - 종이색 + 점 격자 바탕 위 퍼펙트 슬라이딩 정면 도면(천장 · 레일 · 18MM · 벽 해치 · 댐퍼 · NO FLOOR RAIL · 문 세 짝, 롤러 = 점, 앞 문 뒤 롤러 = 초록)
  - 화면 고정(230svh) 동안 스크롤로 문이 왼쪽에 겹쳐 열림 — 문마다 다른 용수철(앞 문이 먼저, 나머지가 늦게 따라와 끝에서 천천히), 마우스 좌우로 살짝 밀림
  - 열린 틈으로 뒤 공간(gallery-wide) 점 사진, 아래 치수선이 초록으로 차고 「OPEN 000%」 숫자
  - 그 아래 구간 번호 01~06 으로 다시 매김
- 10-29 로고: 「opk KOREA」 → 원본 「opk」(`/media/opk-logo-dark.png`, 검은 바탕 위 `opk-logo-white.png`) — 헤더 · 푸터
- 10-29 쇼룸 구간 지도: 점 격자(LMap) → **점 세계지도 `LGlobe`**(PM 참고 이미지: 비스듬한 지구 띠 + OPK Europe 독일 법인 ↔ OPK 코리아 파주 쇼룸 초록 호)
  - 육지 = 1° 점 비트맵 `components/l/land.ts`(world-atlas@2.0.2 land-110m, Natural Earth 퍼블릭 도메인 → `_assets/scripts/build_land.cjs` 로 만듦, 날짜변경선 고리 처리), 바다 = 3° 옅은 점
  - 정사영 + 세로 0.5 눌림, 가운데 경도 68°E, 마우스 좌우로 지구가 살짝 돎, 핀 둘레 육지 초록, 호는 두 땅 점 사이 화면 위로 솟는 곡선(시간 따라 그어짐)
  - 4단계 사진은 점 → 흑백 사진(제품 사진은 점이 지저분해서), 선 도면은 더 빨리 그려지게(l.css .ld-l 간격 .35 · 속도 6)
- 10-29 방식 목록: 11줄(공개 8 + 본사 자료 대기 3 「Coming soon」, 링크 없음 · 흐리게 · 점선 문짝), 제목 「Eleven ways」. 오른쪽 칸 = 목록 전체 높이, 점 사진 대신 **큰 정면 도면 `LMethodDraw`** — 줄에 올릴 때마다 선이 새로 그려지고(CSS md-draw) 1.5초 뒤 문짝이 열렸다 닫혔다(Web Animations: 밀림 dx · 접힘/회전 scaleX). 방식마다 문짝 구성 · 주석(NO FLOOR RAIL · PIVOT AXIS · HINGE) 다름
- 10-29 첫 화면 문 뒤: 점 사진(문 뒤에 또 문틀이 겹쳐 보여 복잡) → **선으로 그린 거실**(LHero Room: 창 · 액자 · 펜던트 조명(초록 전구) · 소파 · 사이드 테이블 · 화분 · 러그), 문이 열리는 만큼(--o) 선이 차례로 그려짐
- 10-29 Why 왼쪽 그림: 작게(78%) + 오른쪽 질문 목록 따라 붙어 내려옴(질문 간격 넓힘), 점 결은 세계지도처럼 `LDots look="grid"`(같은 간격 작은 네모, 진하기만) — 첫 화면 문 사진에도 잠깐 썼다가 거실 선 그림으로 바꿈. 거실 선은 굵기 · 진하기 하나(1.1px 검정)로 통일, 소파 앉는 면이 팔걸이와 안 겹치게
- **10-29 홈 풀페이지 + 큐브 전환 `LFull`**(page.tsx 가 섹션들을 감쌈, 모양 `app/(site)/fp.css`, html.fp-on): 섹션마다 100vh 한 장, 휠 · ↑↓ · PageUp/Down · Space · Home/End · 터치로 한 장씩, 넘어갈 때 큐브처럼 회전(1초, 원근 2400px, 바깥 바탕 #2a2c2e). 7면 = 첫 화면 · 연표 · 방식 · 선 도면 · 만드는 과정 · 쇼룸 · 푸터(레이아웃 푸터는 숨김). 오른쪽 점 목록(지금 = 초록, 올리면 이름, 누르면 이동)
  - 지금 면만 보이게(나머지 display:none) → 화면 들어올 때 시작하는 효과(점 제목 · 지도 · 등장) 그대로. 스크롤로 움직이던 첫 화면 문 열림 · 선 도면 · 연표는 면 도착 후 data-fp-p 0→1(PLAY 시간)을 `fpProgress()` 로 읽음
  - 캔버스 크기는 clientWidth/Height 로 잼(큐브가 도는 중 getBoundingClientRect 는 찌그러진 값), LDust 는 면 회전이 끝난 뒤 시작, 트랙패드 관성 휠은 무시
  - 900px 이하 · 동작 줄이기면 끄고 원래 세로 스크롤
  - 넘김 끊김(지지직) 대책: 밝기 filter 애니메이션 → 면 위 검은 막(.fp-shade) 투명도로, 도는 동안 html.fp-moving 으로 캔버스 그리기(loopWhenVisible) · 낟알 · 면 안 CSS 애니메이션 멈춤, 면마다 translateZ(0) + contain: layout paint
- **10-29 서브페이지 (PM: 섹션 위아래 큐브는 X, 큰 메뉴 이동만 옆 큐브, 제목 · 등장 효과는 홈 결로)**
  - LCube (레이아웃): 메뉴 순서(홈 → 도어 → 브랜드 → 쇼룸 → 엔터프라이즈)대로 오른쪽 메뉴면 새 화면 오른쪽에서, 왼쪽 메뉴면 왼쪽에서(html.cube-back). 다른 묶음 링크를 누르면 View Transitions 로 옆으로 도는 큐브(지금 화면 왼쪽으로 접혀 나가고 새 화면 오른쪽에서, 1초, 헤더 제자리). 같은 묶음 안 이동은 큐브 없음. ⚠ 전환 대기 중엔 rAF 가 멈춤 → 완료 알림은 setTimeout 으로(rAF 로 기다리면 교착 → 전환 건너뜀)
  - LDust 대상에 서브 제목 추가(.se-word 큰 영문 · .se-h1 · 구간 제목 · 띠 제목, 큰 글자는 점 간격 3px), 서브 제목의 줄 올라오기(g-tt)는 끔
  - LReveal · LDust 시작 기준: 구간 안 첫 내용(제목 · 첫 글)이 화면 아래 20% 위로 올라올 때(구간 위 여백 때문에 화면 밖에서 미리 끝나던 것 수정), 어두운 띠 제목은 흰 점
  - LReveal (레이아웃): .sub 바로 아래 구간마다 화면에 들어오면 라벨 · 문단 · 목록 · 카드가 차례로 떠오르고(--fi) 사진은 왼쪽부터 걷힘(clip-path, --pk). 한 번만. 큐브 중이면 0.42초 늦게
- 10-29 풀페이지 추가: (1) 휠 — 도는 중 새로 굴린 휠(150ms 넘게 떨어졌거나 잦아들던 값이 1.8배로 다시 커짐)은 기억했다가 다 돌면 한 칸 더(관성 · 한 번 길게는 한 칸) (2) 면 들어올 때 라벨 · 문단 · 목록 · 그림이 차례로 떠오름(LFull ENTER 목록, --fi 순서, .fp-in 은 큐브 38% 때 붙고 나갈 때 뗌) (3) 제목 점 모이기도 면 옮길 때마다 다시(LDust 화면 밖이면 지우고 숨김), 시작은 큐브 38%
- 10-29 LDust 손봄: 출발점을 글자 둘레 구름(가우스)으로 + 캔버스 여백 220px + 먼 점 흐리게(사각형 경계 안 보이게), 풀페이지에선 큐브가 55% 돌았을 때 시작(잴 때만 면 애니메이션을 끝으로 옮겼다 되돌림)
- 10-29 제목 등장 효과 LDust (레이아웃): 홈 제목(.hl-h · .lx-h)이 화면에 들어오면 한 번 — 글자를 캔버스에 그려 2px 점을 뽑고 흩어진 자리에서 모여 글자가 된 뒤 진짜 글자로 바뀜(약 1.8초, 점 수천 개). 자간은 캔버스 letterSpacing 으로 맞춤. 모이는 동안 .dust-wait/.dust-on 으로 진짜 글자 숨김
- **10-29 PM: 「왜 이렇게 부드럽지?」 구간 홈에서 삭제** (점묘 3D 시도 후 PM 결정). 구간 번호 Made in one place = 04, Showroom = 05. 점 구름 부품(LWhyCloud)은 지움, 선 도면 LWhyDraw 파일은 남김
- (삭제 전 기록) 10-29 Why 구간 2차: 위아래 여백 · 질문 간격 크게(세로로 길게), 지금 질문만 진하게(나머지 흐리게, 점 초록). 왼쪽 따라다니는 그림 = **`LWhyDraw` 번호별 원리 도면**(Q1 댐퍼 소프트 스톱 · Q2 연동 벨트 · Q3 천장 홈 18mm · Q4 베어링 롤러) — 번호가 바뀔 때마다 선이 새로 그려지고 1.3초 뒤 움직임(Web Animations, 롤러 회전은 transform-origin 300px 220px)
- 10-29 연표: 화면 높이 45%만 내리면 다 차도록(다 찬 모습이 오래 보이게), 끝 사건(2026 · 2027)이 끝까지 흐리던 것 수정(p×1.12), 위쪽 글 사건의 짧은 선은 위로
- 10-29 Why 구간 질문 제목 한글로(세게 밀어도 쾅 닫히지 않아요 …)
- 10-29 선 도면 LDraw 선이 끝까지 안 그려지던 것: `.ld-l` 의 vector-effect: non-scaling-stroke 제거(pathLength 와 충돌)
- 10-29 점 사진에서 「문만 선명하게」: `LDots` sharp(기본 켬) — 2px 칸으로 다시 재서 가장 어두운 ~7%(최대 0.3) 중 가로 · 세로로 길게 이어진 가는 줄(문틀 · 손잡이 · 레일)만 따로 그려 위에 얹음. 첫 화면 사진은 검은 프레임 문(`/media/doors/perfect-sliding-1.jpg`)으로 바꿈 — 밝은 청동 프레임 사진은 선이 덜 잡힘

---

# OPK 코리아 웹사이트 — 2026-10-28 v4 버전 (이전 버전)

> 이 폴더는 `opk_2026-10-28_v3`(커밋 b67a671, NICE 그리드 컨셉, https://<배포 주소 비공개>)를 그대로 복사해 시작한 새 시안입니다.
> **이 맨 위 구간이 현재 기준.** 그 아래 「v3」 구간이 지금 코드 상태(NICE 그리드 컨셉)의 설명이고, 더 아래는 예전 기록입니다.

## 이 버전 설정
- 브랜치: `opk-2026-10-28-v4` (원격 `designoneon-rgb/korea`, 아직 push 안 함)
- 배포 이름: `wrangler.jsonc` → `opk-2026-10-28-v4` → **배포됨(10-28, 편집 디자인 컨셉, 버전 276d34c0, 재배포)** https://<배포 주소 비공개> (v3 · v2 · 10-28 · 10-27 주소는 그대로 남음). 커밋 · push는 아직
- 로컬: `start-main.bat` → http://localhost:3600 (v3는 3500, v2는 3400, 10-28은 3300, 10-27은 3200 — 동시에 켤 수 있게)
- 배포: dev 서버 끄고 `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후)
- PM 답변은 항상 한국어
- 화면 확인: `node _assets/scripts/shot.mjs http://localhost:3600/ <저장 앞부분> 1568 880 "0|900|js:..." 7000` (헤드리스 크롬 + CDP, 프리로더 때문에 처음 7초 대기). 폰은 폭 390 높이 844

## v4 작업 기록
- 10-28 PM 요청: thinkthingthank.com/contact 같은 **잡지 편집 디자인** 레이아웃, 세리프 · 산세리프 조화, **영문 위주**. 글꼴 = 산세리프 **Satoshi**(public/fonts/satoshi, c.css @font-face) + 세리프 **Instrument Serif**(루트 레이아웃 next/font → --f-is → e.css --serif)
- 틀: `app/(site)/layout.tsx` → EPreloader(흰 판 「opk *korea*」 + 000→100) · EHeader(왼쪽 글자 로고, 오른쪽 영문 메뉴 · 지금 묶음 = 검정 알약, 흰 글자 + mix-blend difference, 「Index +」 = 화면 덮는 목차) · EFooter(아주 큰 「Let’s *talk*」 + ( Book a visit ) · 작은 칸 4개 · 저작권 줄). 세로 격자선 · GHeader · GFooter · 격자 프리로더는 레이아웃에서 뺌(파일은 그대로)
- 섞어 쓰기: `components/e/Mix.tsx` — mix("Doors *that* move") 별표 사이만 세리프 이탤릭(<em class="ser">). ETitle = 줄마다 올라오는 제목(.g-tt). ⚠ 클래스 이름 .sf 는 globals.css 옛 푸터가 쓰고 있어 못 씀(.ser 사용)
- 홈 `app/(site)/page.tsx` + `home-e.css`: 큰 제목 + 오른쪽 작은 설명 → 넓은 영상 위로 세로 사진 겹침(콜라주) → (01) About 큰 문단 → 숫자 4칸(세리프 숫자) → 흐르는 띠 → (02) Methods 차례 목록(EIndex, 올리면 사진이 마우스를 따라옴) → (03) Why so smooth Q&A(왼쪽 사진 따라 내려옴) → (04) Made in one place Fig. 4장(엇갈린 높이 · 스크롤 속도) → (05) Showroom 큰 이름 + 사진 + 정보 표
- 공통 CSS `app/(site)/e.css`(sub-g.css 뒤): 글꼴 변수, .e-cap · .e-label · .e-ko · .e-link · .e-pill · .e-table, 헤더 · 프리로더 · 푸터, 서브페이지는 v3 격자 부품 그대로 + 큰 영문 이름만 세리프 이탤릭으로
- 백업: v3 홈 · 레이아웃 · 루트 레이아웃 `_assets/legacy-pages/v4/`
- 10-28 PM 2차 요청 반영: 더 실험적인 배치 + 띵띵땡 「MAKING [오브제] GOOD / Move [말풍선] Ment [사진]」처럼 **큰 글줄 사이에 사진** → mix 표기 `[[경로|모양]]`(rect · wide · tall · circle · pill, .mp4면 영상, 줄이 올라온 뒤 가운데서 열림). 지금 사진은 자리 잡기용 — page.tsx 의 경로만 바꾸면 됨. **한글은 들여 쓴 검정 600 문단**(.e-ko, 16~22px, 줄 간격 1.85 — 띵띵땡 About 문단 결)
  - 홈 순서: 3줄 제목(줄마다 들여쓰기 다름, 사진 3장 + 영상 1개 낌, 오른쪽 세로 글씨) + 들여 쓴 한글 4줄 → 꽉 찬 영상 + 반전 「Quiet *by* design」 → (01) 사진 낀 큰 문단 + 한글 → 계단처럼 내려가는 숫자 4칸 → 사진 낀 흐르는 띠 → (02) 차례 → (03) Q&A(한글 답 검정) → (04) 사진 낀 큰 제목 + 흩어 놓은 Fig. 4장(아치 · 크기 · 속도 다름) → (05) 「VISIT [사진] *Paju*, open [사진] every door.」 + 아치 사진
- 10-28 서브페이지도 홈 결로 (페이지 파일은 그대로, 공통 부품 + CSS만):
  - `SubHead` 새 마크업(se-*): 작은 경로 | 같은 묶음 알약 탭 → 아주 큰 영문(자동 섞기: 한 단어면 「P*oc*ket」, 여러 단어면 마지막 단어 세리프 + 그 앞에 알약 사진. 사진은 subImg() 경로별 임시) → 한글 제목 | 검정 한글 설명 + 상담 알약 → 정보 줄 (01)(02)
  - `c/SubHero`(SubPhoto word): 화면 가득 사진이 가운데서 열리고 아래 아주 큰 반전 영문 + Fig. 설명
  - `app/(site)/sub-e.css`(e.css 뒤): 구간마다 「(01) — Section」 자동 번호(CSS counter), 큰 한글 제목 600, 숫자 세리프 이탤릭 + 계단, 오른쪽 글 검정 문단, 카드 짝수 칸 아래로 · 아치, 이전/다음 아주 큰 글자, 끝 사진 판 화면 끝까지 + 알약, Btn 알약, 도어 목록 · 신청서 칩 알약 · 입력칸 밑줄
  - 백업: `_assets/legacy-pages/v4/SubHead-v3 · sub-v3 · SubHero-v3`
- 10-28 사진 해상도: 카드 · 사진 칸이 가로 1000px 썸네일을 세로로 잘라 흐렸음 → `make_thumbs.js` 짧은 쪽 1200px로 바꿔 다시 생성(103장, 7.1MB). AI 연출 이미지 13장(1536 · 1122px)은 Real-ESRGAN 4배 → 2배 크기로 저장(원본 백업 `_assets/upscaled/generated-before/`)
- 남은 것: 서브페이지 본문을 편집 디자인 결로, 한글 문구 영문화 범위 PM 확인

---

# OPK 코리아 웹사이트 — 2026-10-28 v3 버전 (이전 버전)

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

- 13인치 노트북(1280×800 · 1366×768 · 1440×900) 최적화 점검: 홈(줌 · 어두운 사진 구간 · 문 도면 · 소식/FAQ · 지구본 푸터)과 /doors · /brand · /showroom · /showroom/consult 모두 깨짐 없음 → 코드 변경 없이 재배포. 배포 opk-2026-10-29-v2 version 06550e1b-53d7-47f9-ae8b-3344a590fad7
