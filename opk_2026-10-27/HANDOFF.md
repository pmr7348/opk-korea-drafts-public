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

- 13인치 노트북(1280×800 · 1366×768 · 1440×900) 최적화: 홈 「왜 이렇게 부드럽지?」 쌓이는 줄(.sk-row)에서 낮은 화면이면 키워드 4번째가 다음 줄에 가려짐 → 높이 860px 이하에서만 위 여백 · 키워드 간격 줄임(c.css 끝). 서브페이지는 이상 없음. 배포 opk-2026-10-27 version f1075539-582b-4bfa-a066-a50c27dcca04
