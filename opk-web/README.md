# OPK 코리아 웹사이트 (Next.js 프로토타입)

PRD v2.2 기준 51개 화면이 모두 동작하는 디자인 프로토타입입니다. 실제 사진 · 영상 · 로고 자리에는 교체용 자리표시(MediaSlot)가 들어가 있습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # 배포용 빌드 확인
```

Node 20 이상이 필요합니다.

## Cloudflare Workers 배포

이 프로젝트는 서버 렌더링과 Server Actions를 사용하므로 OpenNext를 통해
Cloudflare Workers에 배포합니다. Pages 정적 배포는 사용하지 않습니다.

GitHub 저장소 `designoneon-rgb/korea`를 연결하고 아래 값을 입력하세요.

Cloudflare Worker `korea`에 Git 연결이 설정되어 있습니다. `main` 브랜치에
push하면 Cloudflare가 아래 명령으로 빌드한 뒤 운영 버전을 자동 배포합니다.
다른 브랜치는 운영 배포 대신 버전 업로드 명령을 실행합니다.

| 설정 | 값 |
| --- | --- |
| Worker 이름 | `korea` |
| Root directory | `opk-web` |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Preview deploy command | `npm run upload:cloudflare` |

```bash
npm ci
npm run build:cloudflare
npm run preview:cloudflare
```

로컬에서 직접 배포하려면 Cloudflare 인증 후 빌드와 배포를 실행하세요.

```bash
npx wrangler login
npm run build:cloudflare
npm run deploy:cloudflare
```

Windows에서 OpenNext 빌드 문제가 발생하면 WSL/Linux를 사용하세요.
견적 폼은 현재 서버 로그만 남기며 이메일 발송 및 DB 저장은 구현되지 않았습니다.

## 사이트맵 오버레이

- 개발 모드(`npm run dev`)에서는 화면 왼쪽 아래에 **현재 페이지 ID · 상태 · 기획 메모**가 뜹니다. 누르면 전체 사이트맵(51개 화면)이 열립니다.
- 배포 화면에서는 주소 뒤에 `?wf=1`을 붙이면 켜지고, `?wf=0`이면 꺼집니다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `content/site.ts` | 사이트맵 · 메뉴 · 페이지 상태/메모 (메뉴와 오버레이가 모두 여기서 생성) |
| `content/products.ts` | 중문 시스템 7종 데이터 · 사양 |
| `content/technologies.ts` | 기술 5종 |
| `content/misc.ts` | 브랜드 · 시공 사례 · 다운로드 · 용어집 · 대상별 안내 |
| `components/MediaSlot.tsx` | 영상/이미지 자리표시. `src`에 파일 경로를 넣으면 실제 미디어로 바뀜 |
| `components/DoorArt.tsx` | 제품별 도어 라인 일러스트 (사진 대체) |
| `components/ThreeDoorScroll.tsx` | 홈 3연동 스크롤 시퀀스 |
| `app/template.tsx` | 슬라이딩 도어 페이지 전환 |
| `app/quote/actions.ts` | 견적 접수 Server Action (현재는 서버 로그만 남김 → 접수 채널 확정 후 교체) |

## 디자인 토큰 (`app/globals.css`)

paper `#F7F6F2` · ink `#0E0F10` · mountain `#006646` · graphite `#454649` · mist `#D8DFE1` · leaf `#4CA585` · mint `#8DD4BD`
서체: Manrope(영문 · 숫자) + Pretendard(한글). 모션 곡선 `cubic-bezier(0.22, 1, 0.36, 1)`.

## 오픈 전 교체할 것

- 사진 · 영상: `MediaSlot`의 `src`
- 연락처 · 주소 · 사업자 정보: 푸터, `/company/korea`, `/company/location`, `/quote`
- 본사 확인 수치: `content/products.ts`의 "본사 확정 예정", 기술 · 회사 페이지의 "확인 후"
- 견적 접수 채널: `app/quote/actions.ts`
