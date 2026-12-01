# OPK 코리아 웹사이트 — 시안 19 「원 레일」 (opk_2026-11-02_v3)

프리미엄 슬라이딩 중문 · 무빙 시스템 브랜드 사이트. Next.js 15 App Router, 모든 페이지 정적(SSG), 한국어 · 영어 · 중국어(간체).
짧은 현황 · 지켜야 할 것은 `NEXT-SESSION.md`, 이 파일은 구조 설명.

## 실행 · 배포
- 로컬: `start-main.bat` 더블클릭 → http://localhost:4400 (또는 `node scripts/i18n-gen.cjs; npx next dev -p 4400`)
- 빌드 확인: `npm run build` (= 언어팩 생성 + `next build`)
- 배포(Cloudflare Workers, 이름은 `wrangler.jsonc`): dev 서버 끄고(포트 잡은 node PID 도) `.next` 지움 → `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` → `npx opennextjs-cloudflare deploy`. 구글 글꼴(next/font) 받다 실패하면 한 번 더.
- 커밋 · push · 배포는 PM 확인 후.

## 언어팩 (한국어 원본 → 영어 /en · 중국어 /zh)
- `scripts/i18n-gen.cjs`(머리 주석 참고): `app/(site)` 에서 import 를 따라 쓰이는 .ts/.tsx 만 모아 언어마다 복사(`app/en` · `app/zh` · `i18n/gen/<lang>`)하면서 한글 글을 `i18n/dict.json`(한국어 → { en, zh })으로 바꿈. 생성물은 손대지 말 것(.gitignore).
- `npm run dev` · `npm run build` 앞에서 자동 생성. **한국어 글을 고치거나 새로 쓰면** `npm run i18n` → `i18n/missing.json` 의 빠진 글을 dict.json 에 en · zh 로 추가(없으면 한국어 그대로 나옴).
- `lib/lang.ts`(LANG · LANG_LIST · withLang · stripLang), `i18n/LangLink.tsx`(복사본의 next/link → 주소 앞 /en · /zh), `i18n/nav.ts`(복사본의 usePathname → 앞 /en · /zh 를 뗀 주소).
- 언어 바꾸기 `components/shell/LangSwitch.tsx`(KO · EN · 中文, 같은 페이지의 다른 언어로 `<a>`): 서브 위 막대 · 홈 위 막대 · 모바일 메뉴. 560px 이하 위 막대에선 숨기고 메뉴 안에만.
- 중국어: Noto Sans SC(--f-sc, 중국어 페이지에서만 받음), keep-all 끄고 글자 단위 줄바꿈(sub-parts.css 끝).
- ⚠ 셰이더 · 템플릿 문자열 안에 한국어를 쓰지 말 것(생성기가 집어감).
- 번역은 AI 초벌 — 확인 필요: 영문 회사명 「OPK Korea Co., Ltd.」, 주소 중국어 표기, 「독일 법인」=German subsidiary, 상대 날짜 표현.

## 폴더 구조
```
app/(site)/layout.tsx      최상위 레이아웃(언어마다 복사돼 root 레이아웃), 공통 틀 · 스크롤 연출 · CSS 순서
app/(site)/page.tsx        홈 「원 레일」 + home-rail.css
app/(site)/{doors,brand,showroom,enterprise,privacy,experience}/  서브페이지
components/rail/           홈 부품 — RailRing(첫 화면 3D 나선 레일 · 천 · 바퀴) · RailJourney(시스템 → 유리문 → 우리의 방식) · RailFx(스크롤 연출)
components/shell/          공통 틀 — ShellChrome(서브 위 막대 + 흐린 유리 판 배경 GlassField) · ShellEnd(서브 끝 메뉴) · ShellMenu(모바일 메뉴) · ShellLogo · LangSwitch
components/fx/             스크롤 연출 — SubFx · SmoothScroll(Lenis) · LineBars(문장 등장 막대, GSAP SplitText) · RevealIn · Parallax · RevealImgs · SketchTilt · CountUp
components/site/           서브페이지 블록(sub.tsx · SubHead · SubBtn) · 문 목록(DoorsList · doorList.ts) · 상담 폼(ConsultForm · PartnerForm) · 맞춤(Customize*) · 비교 · 스케치 · 3D 체험(X3DHome) · sections(큰 묶음 4개)
                           ConsultFab(전화 · 카카오 · 상담 버튼) — 지금 레이아웃에 안 붙어 있음, 필요하면 layout 에 넣기
content/site.ts            사이트 데이터(문 방식 · 디자인 · 쇼룸 · 연락처, (가) = 임시값)
lib/lang.ts · i18n/        언어팩
public/                    사진(media) · 글꼴(fonts/satoshi) · 로고(brand) · 3D(models/opk)
_assets/                   Blender 장면(opk-room.blend) · 렌더 스크립트 · 작업 스크립트(scripts/)
```

## 홈 흐름 (app/(site)/page.tsx, 모양 home-rail.css, 클래스 .rl-*)
1. **첫 화면 RailRing** (700vh): 처음 열면 1.3초 감김 → 수직 기둥을 감는 나선 레일 위 사진 카드 행렬 + DOORS IN / MOTION 글자 → 흰 천이 떨어져 숨은 기둥을 덮음 → 카메라가 기둥 둘레를 돌아 천장으로(탑뷰) → 천이 오른쪽으로 끌려 빠지며 OPK 바퀴(public/models/opk/wheel.gltf.json) → 허브 자리가 12시부터 시계 방향으로 검게 차오르고 그 원이 커져 화면을 덮음, 원 안으로 다음 구간(PHILOSOPHY, -100vh 겹침 + clip-path)이 비침.
2. **철학**(.rl-state, 검정, 글자 하나씩 밝아짐 [data-rl-rv])
3. **RailJourney** — ① 레일이 그어지고 바퀴가 굴러가며 SYSTEM 네 칸 → 레일이 천장으로, 유리문이 밀려옴 ② 틀 없는 유리문이 열리면 공간, 걸어 들어가면 다음 문(퍼펙트 슬라이딩 · 포켓 · 히든 행거 · 피벗) → 검은 문 닫힘 ⑤ 클로즈업에서 물러나며 재고, · 깎고, · 밀어 보고, · 닫아 봅니다. → 네 장 한 줄
4. **큰 낱말** SMOOTH + PRECISE + QUIET → 가로 띠 여섯 줄이 차오름 → 밝은 끝 화면 = 맺음말 「설명보다, 한 번 열어 보는 게 빠릅니다.」 · 상담 버튼 · VIEW ALL DOORS · 쇼룸 · 메뉴 · © (홈은 여기서 끝)
- 위 막대(.rl-head): 로고 · 언어 · 상담 신청 · MENU(ShellMenu). 밝은/어두운 바탕에 따라 `.is-light`(RailFx).

## 서브페이지
- 공통 틀: ShellChrome(짙은 초록 위 막대 — 로고 · Doors/Brand/Care/Showroom/Enterprise · 언어 · Contact Us 알약, 뒤에 흐린 유리 판 3D 배경) + ShellEnd(큰 세리프 영문 끝 메뉴). 홈(/ · /en · /zh)에선 둘 다 안 그림(isHomePath).
- 블록: `components/site/sub.tsx`(SubPhoto · SubSecHead · SubStats · SubSplit · SubBox · SubCards · SubBand · SubPager) + 머리 `SubHead`. 모두 `.sub.sm` 안.
- 모양은 레이아웃의 CSS 순서대로 덮어씀: c.css(바탕 부품) → r-base · line-box · g · e · l2(1px 선 · 격자 · 세리프 변수) → bars.css(원 화살표 · 문장 막대) → sub-base(블록 기본) → sub-parts(문 목록 · 폼 · 표) → sub-dark(값) → sub-tone(머리 · 띠 · 버튼) → sub-grid(세로 격자선 · 가변 굵기) → **sub-shell(짙은 초록 · 최종)**. 새 모양은 sub-shell.css 에 넣는 게 안전.
- 상담 신청(/showroom/consult)은 정적 — ?door · ?opts 는 ConsultForm 이 브라우저에서 읽음(서버 렌더하면 Cloudflare CPU 한도에 걸렸음).
- /experience: 3D 스크롤 프로토타입(X3DHome, three r128 CDN, public/models/opk/*).

## 지켜야 할 것 · 함정
- 구간 위아래 끝은 옆 구간과 같은 바탕색(빛 · 그라데이션이 끝까지 내려오면 경계가 보임).
- 3D 메시 모양을 매 장면 바꾸면 `frustumCulled = false`. WebGL 캔버스가 쉴 땐 visibility 로 숨길 것(빈 캔버스가 검게 덮은 적 있음).
- sticky 는 늘 쌓임 맥락을 만듦 — 화면 위에 떠야 하는 것은 createPortal 로 body 에.
- 클래스 이름 충돌 주의: 옛 CSS(c · g · e …)에 짧은 전역 클래스가 남아 있음. 새 클래스는 앞머리(rl- · sh- · shm- · sm-)를 붙일 것.
- 화면을 바꾸면 반드시 캡처해서 확인(스크롤은 조금씩 — 한 번에 건너뛰면 3D 버그를 놓침): `node _assets/scripts/shot.mjs <url> <저장 앞부분> 1568 880 "0|900|js:..." 7000` (헤드리스 크롬 + CDP, js 단계 안에 `|` 쓰지 말 것). 폰은 390 × 844.

## 사진 · 3D 원본
- 사진: AI 연출 원본은 `_assets/incoming`(저장소 밖), 업스케일 Real-ESRGAN(`_assets/upscale.bat`), 썸네일 `_assets/scripts/make_thumbs.js` → `public/media/thumb`(`components/site/thumb.ts`).
- Blender: `_assets/opk-room.blend`(/experience 방 → public/models/opk/room.glb). 작업용 Blender 장면 이름: OPK_System(문 분해 프레임) · OPK_Build · OPK_Lens · OPK_Door · OPK_Damper. 프레임 원본 `_assets/sysseq`(로컬에만). 4K 정지 이미지 `_assets/render_stills_4k.py`.
- Blender MCP: `claude mcp add blender -- uvx --python 3.13 blender-mcp` → Blender N 패널 → BlenderMCP → Connect.
