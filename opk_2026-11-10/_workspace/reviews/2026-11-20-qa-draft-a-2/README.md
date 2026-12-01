# draft-a-2 사용성 / 기능 / UI 시각 QA (2026-11-20)

- 대상: 다솜님 시안 `draft-a-2` (도어 커머스 구조 실험), 로컬 http://localhost:4801, 커밋 1183418
- 범위: 페이지 28종 (같은 틀은 대표 2~3개) × 375 모바일 / 768 태블릿 / 1440 PC
- 방법
  1. 자동 점검: 끝까지 스크롤하며 가로 넘침, 12px 미만 글, 32px 미만 누르는 곳, 깨진 이미지, 콘솔 오류, 링크 84개 응답 (`data/auto-*.json`)
  2. 화면 캡처 587장 + 추가 근거 298장을 직접 보며 시각 디테일 검수 (`shots/`, 추가 근거 `shots/extra/`)
  3. 헤드리스 크롬으로 실제 눌러 보기: 메뉴, 메가 메뉴, 검색, 언어, 필터, 정렬, 비교함, 맞춤 창, 폼 제출, 바텀시트, 붙는 막대
- 소스 코드는 고치지 않음 (검수만)

## 한눈에

자동 점검은 깨끗해요(문서 가로 스크롤 0, 깨진 이미지 0, 콘솔 오류는 /doors/designs 하이드레이션 경고 1개, 링크 84개 모두 정상).
문제는 대부분 **모바일**에서, 그리고 **새 커머스 구조의 길 찾기**에서 나왔어요. 도어 → 오버뷰 → 분류 목록 → 상세 → 비교 → 상담 흐름은 끝까지 이어지지만, 분류 목록이 모바일에서 오른쪽이 잘리는 것이 가장 큰 막힘이에요.

| 심각도 | 고유 문제 | 같은 틀 반복 |
|---|---|---|
| 막힘 | 6 | 11 |
| 불편 | 51 | 26 |
| 다듬기 | 103 | 16 |

## 바로 고칠 것 Top 10

| # | 심각도 | 문제 | 어디 | 근거 |
|---|---|---|---|---|
| 1 | 막힘 | 분류 목록 본문 폭이 882px로 늘어나 375 / 768에서 카드 오른쪽 열, 정렬, 보기 전환, 뒤쪽 칩이 화면 밖(잘려서 스크롤도 안 됨). `catalog.css` 88행 `grid-template-columns: 1fr` → `minmax(0, 1fr)` 로 풀림. 직접 다시 재 봄: 375 에서 `.dc-main` 폭 882 | 방식 8 / 공간 6 / 느낌 5 목록 전부 | [doors-perfect-sliding #1~3](pages/doors-perfect-sliding.md) |
| 2 | 막힘 | 상세 큰 사진 위 「3D로 보기」 눌러도 반응 없음 (onClick 없음, 「아직 연결 전」 주석) | 디자인 상세 전부 | [doors-perfect-sliding-d1 #1](pages/doors-perfect-sliding-d1.md) |
| 3 | 막힘 | 상세 「상담 전에 알아 두세요」가 모바일에서도 3열(열 90px) → 글자가 세로로 쌓이고 겹침 | 디자인 상세 375 / 768 | [doors-perfect-sliding-d1 #2](pages/doors-perfect-sliding-d1.md) |
| 4 | 막힘 | 파트너 문의 보내기가 완료 화면만 띄우고 실제 전송 없음(첨부도 안 올라감). 시안이라 비운 것인지 확인 필요 | /enterprise/contact | [enterprise-contact #1](pages/enterprise-contact.md) |
| 5 | 불편 | 모바일 전체 메뉴: 도어 하위에 공간 / 느낌 / 맞는 문 찾기 / 비교가 없음, 하위 링크 높이 18px, 지금 있는 묶음이 아니라 항상 DOORS 가 펼쳐짐 | 사이트 공통 | [_common #2 #3](pages/_common.md), [brand #9](pages/brand.md), [enterprise #2](pages/enterprise.md) |
| 6 | 불편 | 디자인 전체 목록(/doors/designs)으로 가는 메뉴가 어디에도 없고, /doors 의 「방식별 / 공간별 / 느낌별 디자인 보기」는 첫 분류 하나로만 감 | 메가 메뉴, /doors | [_common #1](pages/_common.md), [doors #3](pages/doors.md) |
| 7 | 불편 | 모바일 아래 떠 있는 것 세 겹(맞춤 아이콘 + 비교함 막대 + 상담 막대)이 화면 25% 가림, 비교함 띠가 홈 상담 버튼을 완전히 덮음. 맞춤 아이콘은 「전체 화면」처럼 읽힘 | 상세, 홈 | [doors-perfect-sliding-d1 #4 #5](pages/doors-perfect-sliding-d1.md), [_common #5](pages/_common.md) |
| 8 | 불편 | 상세 페이지가 모바일 19,352px, 구간 17개인데 목차 / 붙는 구간 막대 / 보이는 이동 경로 없음 | 디자인 상세 | [doors-perfect-sliding-d1 #3](pages/doors-perfect-sliding-d1.md) |
| 9 | 불편 | 폰 그림이 핵심 문장을 덮음(끝까지 책임 출시 알림, OPK 마스터 제목 / 안내 상자), 어두운 구간에서 헤더가 투명해 글이 로고와 겹침 | /brand/care, /enterprise/master 외 | [brand-care #1](pages/brand-care.md), [enterprise-master #1~3](pages/enterprise-master.md) |
| 10 | 불편 | 엔터프라이즈 모바일 헤더가 소비자 헤더와 같음(하위 메뉴, 위치, 파트너 문의 없음), PC 「<」 는 돌아가기처럼 생겼지만 도어 메뉴를 엶 | 엔터프라이즈 전체 | [enterprise #1 #4](pages/enterprise.md) |

## 정해야 할 것 (고치기 전에 확인)

- 파트너 문의 / 상담 신청 실제 전송을 어디로 보낼지 (지금은 둘 다 화면만 완료)
- /experience 를 숨길지, 메뉴에 넣을지 (지금 들어오는 링크 0)
- 언어 EN / 中文: 본문 대부분 한국어로 남음 — 시안 단계에서 번역을 맞출지 (dasom-v2 의 번역 사전과 합치면 상당 부분 풀림)
- 개인정보처리방침 보호책임자 이름 / 연락처 (법정 필수 항목, 법무 확인)
- 같은 디자인 이름이 여러 방식에 반복(밀크 라인, 샌드 플루트) — 상품 구조상 의도인지
- 404 화면이 Next.js 기본 영어 화면 — OPK 화면으로 만들지

## 페이지별 개수 (같은 틀 반복 포함)

| 페이지 | 막힘 | 불편 | 다듬기 |
|---|---|---|---|
| [_common](pages/_common.md) | 0 | 6 | 6 |
| [brand](pages/brand.md) | 0 | 3 | 7 |
| [brand-care](pages/brand-care.md) | 0 | 3 | 5 |
| [brand-company](pages/brand-company.md) | 0 | 1 | 4 |
| [brand-news](pages/brand-news.md) | 0 | 1 | 5 |
| [doors](pages/doors.md) | 0 | 3 | 4 |
| [doors-compare](pages/doors-compare.md) | 0 | 2 | 3 |
| [doors-designs](pages/doors-designs.md) | 0 | 4 | 5 |
| [doors-no-such-page](pages/doors-no-such-page.md) | 0 | 2 | 1 |
| [doors-perfect-sliding](pages/doors-perfect-sliding.md) | 3 | 2 | 4 |
| [doors-perfect-sliding-d1](pages/doors-perfect-sliding-d1.md) | 2 | 5 | 7 |
| [doors-pocket](pages/doors-pocket.md) | 3 | 2 | 2 |
| [doors-pocket-d4](pages/doors-pocket-d4.md) | 2 | 5 | 6 |
| [doors-spaces-bath](pages/doors-spaces-bath.md) | 1 | 3 | 3 |
| [doors-spaces-living](pages/doors-spaces-living.md) | 1 | 4 | 2 |
| [doors-styles-black-line](pages/doors-styles-black-line.md) | 1 | 4 | 1 |
| [doors-swing](pages/doors-swing.md) | 3 | 2 | 2 |
| [enterprise](pages/enterprise.md) | 0 | 6 | 6 |
| [enterprise-contact](pages/enterprise-contact.md) | 1 | 1 | 4 |
| [enterprise-master](pages/enterprise-master.md) | 0 | 3 | 1 |
| [enterprise-news](pages/enterprise-news.md) | 0 | 0 | 1 |
| [enterprise-partners](pages/enterprise-partners.md) | 0 | 1 | 3 |
| [enterprise-resources](pages/enterprise-resources.md) | 0 | 3 | 3 |
| [enterprise-system](pages/enterprise-system.md) | 0 | 3 | 6 |
| [experience](pages/experience.md) | 0 | 2 | 3 |
| [home](pages/home.md) | 0 | 1 | 8 |
| [privacy](pages/privacy.md) | 0 | 1 | 3 |
| [showroom](pages/showroom.md) | 0 | 1 | 9 |
| [showroom-consult](pages/showroom-consult.md) | 0 | 3 | 5 |

## 폴더

```
2026-11-20-qa-draft-a-2/
├─ README.md        이 파일 (요약, Top 10, 정해야 할 것)
├─ issues.md        전체 문제 목록 (심각도 → 영역별, 번호는 페이지 파일과 같음)
├─ fixes.md         반영 기록 (단계별로 무엇을 고쳤고 어떻게 확인했는지)
├─ pages/           페이지별 검수 기록 29개 (_common = 헤더, 메뉴, 검색, 언어, 푸터, 떠 있는 버튼)
├─ shots/           자동 캡처 <페이지>-<폭>-<번호>.jpg
│  └─ extra/        문제 근거, 긴 페이지 아래쪽, 기능 확인 캡처
└─ data/            자동 점검 결과(auto-375 / 768 / 1440.json), 검수 지침(BRIEF.md), 링크 목록
```
