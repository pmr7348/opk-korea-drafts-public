# OPK 코리아 웹사이트 — 2026-11-03 v2 판 (시안 22 「이야기」)

> 공유용으로 정리한 판입니다. 디자인 작업 중에 쌓인 예전 스냅숏(_assets/legacy-*) · 캡처 작업물(work/)은 지웠고, 코드 이름도 디자인을 설명하는 이름으로 바꿨습니다. 예전 버전은 git 기록에 있습니다.

## 설정
- Next.js 15 App Router, 프리미엄 슬라이딩 중문 브랜드 사이트. PM: 지훈
- 로컬: `start-main.bat` 또는 `npm run dev` → http://localhost:4600 (둘 다 언어팩 생성기를 먼저 돌림)
- 배포 이름: `wrangler.jsonc` → `opk-2026-11-03-v2` → https://<배포 주소 비공개>
- 배포: dev 서버 끄기 → `.next` 지움 → `node scripts/i18n-gen.cjs` → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy` (커밋 · push · 배포는 PM 확인 후). wrangler 는 Cloudflare 계정 [이메일 비공개]. 구글 폰트 받다 실패하면(next/font 오류) 다시 빌드
- 캡처: `node _assets/scripts/shot.mjs <url> <out> W H "0|900|js:..." wait` (js 식 안에 | 쓰면 잘림 → base64 + eval(atob()))
- 데이터: `content/site.ts` ((가) = 임시값). 패키지: gsap 3.13 · lenis 1.3.4

## 언어팩 (한국어 / · 영어 /en · 중국어 간체 /zh)
- 한국어 원본(app/(site) 와 거기서 import 하는 부품)은 그대로 두고, `scripts/i18n-gen.cjs` 가 영어 · 중국어 「번역된 복사본」을 만든다
  - app/(site)/X → app/en/X · app/zh/X, 나머지 부품 → i18n/gen/<lang>/…
  - 복사하면서 한글 글(문자열 · 템플릿 · JSX 글)을 `i18n/dict.json`({ 한국어: { en, zh } })으로 바꿈. 사전에 없는 글은 한국어 그대로 두고 `i18n/missing.json` 에 모음
  - next/link → `i18n/LangLink.tsx`(주소 앞에 /en · /zh), 브라우저 부품의 usePathname → `i18n/nav.ts`(앞 /en · /zh 를 뗀 주소), `lib/lang.ts` 의 LANG "ko" → 언어
- 최상위 레이아웃: 예전 app/layout.tsx 를 `app/(site)/layout.tsx` 에 합침 → 언어마다 root 레이아웃이 따로 생겨 `<html lang>` 이 ko · en · zh-Hans 로 다름. 중국어 글꼴 Noto Sans SC(--f-sc, 중국어 페이지에서만 내려받음) · 글자 단위 줄바꿈은 site-st.css 끝
- 언어 바꾸기 KO · EN · 中文: 헤더 오른쪽(상담 신청 앞, 900px 이하에선 숨김) · 전체 메뉴 아래(MainHeader 의 LangSwitch, CSS `.lang-sw` site-st.css). 같은 페이지의 다른 언어 주소로 보통 `<a>` 이동
- 생성물(app/en · app/zh · i18n/gen · i18n/missing.json)은 .gitignore, 손대지 말 것. package.json `dev` · `build` 앞에서 자동 생성, 따로 돌리려면 `npm run i18n`
- **한국어 글을 고치면** `npm run i18n` → missing.json 의 빠진 글을 dict.json 에 en · zh 로 추가 → 다시 돌려 빠진 글 0 확인. 지금 사전 633개 · 빠진 글 0
- next.config: /brand/system 리다이렉트는 /en · /zh 에도 있음

## 지금 디자인 — 「이야기」(스크롤리텔링 + 로고 「o」)
- **홈** (app/(site)/page.tsx · home-st.css · components/story/*)
  - 모티프: 로고 opk 의 「o」(두꺼운 고리 + 아래 가운데 틈, 구멍 56% · 틈 22%) — public/media/opk-o.svg(가면) · opk-o-g.svg(초록) · components/story/opkO.ts(윤곽 경로)
  - 포인트색: 로고 k 반원 초록 #6EB92B (--opk-g). 로고 SVG 에도 넣음(opk-logo-white.svg · opk-logo-ink.svg, ?v=g 로 캐시 무효)
  - 프롤로그+1장 한 무대(760vh): 사진 → 오른쪽 동그라미 → 구멍 · 틈이 열려 「o」(가운데 1996) → 선언문 낱말 칠하기 → 고리가 오른쪽→왼쪽 이동(배경 미색→먹색, GSAP StoryTheme) → 오른쪽에 1장 글, 왼쪽에서 롤러 도면(MakeO: 설계 · 금형 · 가공 · 검수 PASS)
  - 2장: 실제 쇼룸 영상 카드 2×2(VideoGrid, 스크롤 연출 없음 — PM 「쉬운 걸로」). 3장에서 미색으로 돌아옴
  - 3장 가로 카드(HTrack, 위에 롤러 레일) · 4장 공간(StorySteps) · 5장 책임(「o」 고리 차오름) · 에필로그(작은 「o」 → 화면 가득)
  - 거절된 것: 아스키아트 · 리플 · 유리문 프롤로그 · 단면도 2장 · 「o」 돋보기 2장 · 쌓이는 영상 카드 · 사선 이동(U자)
- **사이트 전체 = 같은 컨셉**: site-st.css(헤더 미색 · 메가 메뉴 · 먹색 전체 메뉴 · 알약 버튼 · 탭 · 칩 · 상담 버튼 · 언어 바꾸기 · 푸터) + sub-st.css(서브 본문: 미색 바탕 · 먹색 큰 한국어 · 섹션 번호 앞 초록 「o」 · 둥근 사진)
  - 푸터 MainFooter: 먹색 판 · 큰 한 줄 + 버튼 · 정보 · 메뉴 넷 · 큰 opk 로고 + Open slowly. Close softly. · 맨 위로
  - 서브 머리 SubHead: 「o」 영문 라벨 + 큰 한국어 h1. 사진은 그냥 둥근 사진
  - 「o」 커서(OCursor) 사이트 전체 · Lenis 부드러운 스크롤(components/main/SmoothScroll.tsx, lerp .14 · wheel 1.35, GSAP 와 같은 박자)
  - 상담 버튼(ConsultFab): 전화 · 카카오톡 채널(content/site.ts contact.kakao, 아직 준비 중) · 상담 신청
- CSS 쌓는 순서(app/(site)/layout.tsx): globals.css → base.css(흰 바탕 기본 틀 · 헤더/메뉴/신청서/서브 블록 .sbx-*) → pencil.css(구분선 변수) → track.css(추적 카메라 판 공통, 버튼 · 메뉴 뼈대) → home-track.css → site-st.css · sub-st.css 가 뒤에서 덮음

## 코드 지도
- `components/main/` — 사이트 틀: MainHeader(헤더 · 메가 메뉴 · 전체 메뉴 · 언어 바꾸기) · MainFooter · RiseIn · RevealImgs · SketchTilt · SmoothScroll · DoorsList(/doors 카드 목록). HomeHero · HomeStats · Paths · SmoothProcess · StackRows · SubHero · WordRise · DoorStage 는 예전 흰 바탕 홈 부품(지금 안 씀)
- `components/story/` — 지금 홈 장면(ScrollStage --p, StorySteps, StoryNav, StoryTheme, HTrack, MakeO, VideoGrid, OCursor, opkO)
- `components/track/` — 예전 「추적 카메라」 판(검은 바탕 · 움직임 추적 상자 · LOCK). 지금은 TrackClock 만 헤더에서 씀(CSS 로 숨김). 엔진 tracker.ts(96×54 격자로 줄여 움직임/밝은 덩어리 Spot 을 찾고 ID 로 이음, drawSpots). TrackFeed · TrackIntro · TrackCams · TrackWhy · TrackTile · TrackWords · TrackCursor · TrackHero
- `components/site/` — 서브페이지 블록(sub.tsx .sbx-*, SubHead), 신청서(ConsultForm · PartnerForm), 도어 맞춤(Customize · CustomizePanel · DoorPreview · DoorSketch · CompareDesigns · MethodMedia), /experience 3D(X3DHome · three.ts)
  - 지금 안 쓰는 예전 부품도 남아 있음: BrandWorld · brandField · brandParts · MovingSystem(+Engine · Markup · moving-system.css) · frameSequence · wide.tsx(Wd*) · WdIndex · FloatStory · YearRoll · CardRail · TabScenes · RiseStatement · BrandSteps · StickyStory · Header · Footer · MenuDrawer · PageTransition 등. `components/ascii` · `components/ripple` · `components/FullPageHome.tsx` · `components/home.css` 도 안 씀
- `_assets/` — opk-room.blend(공간 원본) · render_stills_4k.py · upscale.bat(Real-ESRGAN, PM이 직접 실행) · scripts/(shot.mjs 캡처, make_thumbs.js 카드용 작은 사진, compress_images.js, make_pencil_css.js, make_marble.js, Blender 나무 줄이기 .py). 큰 원본(upscaled · incoming · hdri · textures · lightmaps · models · *.blend · *.zip)은 .gitignore
- 사진: public/media/home · doors(AI 연출 사진을 골라 Real-ESRGAN 으로 키움), 카드용 작은 사진 public/media/thumb(가로 1000px webp)

## 이름 바꾼 것 (정리 판)
- `components/bl/` → `components/track/`, `Bl*` → `Track*`(TrackClock 등), 추적 엔진 → `tracker.ts`(Spot · drawSpots)
- CSS: `bl.css` → `track.css`, `home-bl.css` → `home-track.css`, `sub-bl.css` → `sub-track.css`(안 불러옴), 클래스 접두사 `bl*` → `tk*`(.tk-btn · .tkf · .tkk · .tkw …, 애니메이션 tk-blink)
- `components/c/` → `components/main/`, `CHeader` → `MainHeader`, `CFooter` → `MainFooter`, `c.css` → `base.css` (짧은 클래스 .ch · .cm · .cf · .c-main 은 그대로)
- `st` 접두사(home-st.css · site-st.css · sub-st.css · .st-*)는 「스토리」라 그대로

## 확인
- 서브페이지(/brand · /brand/company · /brand/care · /doors · /doors/[method] · /doors/[method]/[design] · /showroom · /showroom/consult · /enterprise · /enterprise/contact · /enterprise/resources · /privacy) 와 /en · /zh 같은 주소 `next build` · `next start` 로 200 확인

## Blender MCP (Python 3.15 PC라 3.13 지정 필요)
claude mcp add blender -- uvx --python 3.13 blender-mcp
Blender: N 패널 → BlenderMCP → Connect
