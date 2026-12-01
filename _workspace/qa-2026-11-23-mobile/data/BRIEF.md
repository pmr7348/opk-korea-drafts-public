# 10-28 v3 시안 모바일 QA 지침 (2026-11-23)

## 대상
- 사이트: 10-28 v3 시안(nice.co.kr식 4칸 그리드 디자인) — 로컬 http://localhost:3500 (켜져 있음, 다시 켜지 말 것)
- 소스: `C:\Users\<user>\Downloads\opkweb\korea-10-28-v3` (저장소 루트가 프로젝트) — **읽기만, 소스 고치지 않음**
- 이 시안의 디자인 말은 `HANDOFF.md` 와 실제 화면이 기준(4칸 그리드 · 1px 선 · 세로 초록 띠 등). 다른 시안(dasom-v2)의 규칙을 들이대지 말고 **이 시안 안에서의 일관성**과 **모바일 사용성**으로 판단
- 결과 폴더: `C:\Users\<user>\Downloads\opkweb\korea-10-28-v3\_workspace\qa-2026-11-23-mobile\`
  - `before/<slug>-<폭>-<번호>.jpg` 자동 캡처(등장 효과 끝낸 상태, 위→아래 화면 단위, 393 은 최대 24장 · 768 은 4장 · 1440 은 10장)
  - `data/auto-393.json` · `auto-768.json` · `auto-1440.json` 자동 점검(가로 넘침, 12px 미만 글, 32px 미만 누르는 곳, 이름 없는 버튼, 깨진 이미지, 콘솔 오류, 「 · 」). 「 · 」 가운뎃점은 이 시안에선 **참고만**(고칠 대상으로 올리지 말 것)
  - 쓸 곳: `pages/<slug>.md` (페이지마다 하나), 추가 근거 캡처는 `before/extra/<slug>-<설명>.png`

## 볼 것 (모바일 393 중심, 768 · 1440 은 깨짐만)
1. 탐색: 헤더 · 전체 메뉴(햄버거 열기 · 하위 이동 · 닫기) · 이동 경로(sg-crumbs) · 페이지 사이 이동 · 막다른 곳
2. 기능: 실제로 눌러 보기 — 탭 · 슬라이드 · 아코디언 · 맞춤 패널(.czp — 자동 점검에서 화면 밖 넘침 잡힘) · 폼(빈 값 → 오류, 완료; 실제 전송 여부는 소스로 확인) · 3D(/experience)
3. 사용성: 누르는 곳 44px 안팎, 가로 넘침 · 글 잘림 · 겹침, 떠 있는 버튼이 내용을 가리는지, 첫 화면에서 할 일이 보이는지, 지나치게 긴 스크롤
4. UI 시각: 정렬 · 여백 들쭉날쭉(같은 종류 요소끼리 비교), 위계(제목 · 설명 · 라벨), 같은 요소가 페이지마다 다른 모양, 사진 비율 · 잘림, 대비
5. 문구: 오타 · 깨진 글자만

## 브라우저로 직접 확인
- 예시 스크립트: `C:\Users\<user>\AppData\Local\Temp\claude\d06c8e189bc946c8\5d621510-8c36-4849-b0e2-584c4b7d9682\scratchpad\fxshot.mjs`(url, width, out, selector, offset — 등장 효과 끝낸 상태로 캡처) · `evq3.mjs`(EXPR 환경 변수로 페이지에서 식 실행; 포트가 4801 로 되어 있지 않은지 확인하고 url 은 직접 넘김). **복사해서 쓰되 원격 디버깅 포트는 지정받은 번호만**, `--user-data-dir` 도 그 번호로. 새 스크립트는 scratchpad 에 `qa-v3-<그룹>-*.mjs`
- 모바일: `Emulation.setDeviceMetricsOverride {width:393,height:852,mobile:true}` + `Emulation.setTouchEmulationEnabled`, 탭은 `Input.dispatchTouchEvent`
- 부드러운 스크롤(Lenis)이 있으면 `window.__lenis.scrollTo(y,{immediate:true,force:true})`
- 측정은 **등장 효과를 끝낸 상태**에서(스타일 주입: `[data-rv],[data-rv] *,[class*=sxr]{transform:none!important;opacity:1!important}`)
- bash heredoc 안 역슬래시가 깨지니 스크립트는 Write 도구로

## pages/<slug>.md 형식 (한국어)
```
# <페이지 이름> (<경로>)
검수 폭: 393 (768 / 1440 깨짐 확인) · 캡처: before/<slug>-393-*.jpg

## 한눈에
(2~3줄)

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|

## 잘 되는 것
- …
```
- 심각도: 막힘 / 불편 / 다듬기. 구분: 탐색 / 기능 / 사용성 / 시각 / 문구
- **근거 캡처가 있는 것만**(캡처를 직접 열어 보고, 필요하면 extra 로 더 찍기). 추측은 「확인 필요」
- 같은 틀 반복은 대표 페이지에 쓰고 나머지는 「→ <slug> #n 과 같음」. 사이트 공통(헤더 · 메뉴 · 푸터 · 이동 경로)은 `pages/_common.md` 하나에
