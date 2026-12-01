# 이전 → 이후 (2026-11-23, 1차: 바로 고칠 것 10 + 360 에서만 보인 것)

- 한 장 = **360 이전 | 360 이후 | 393 이전 | 393 이후** (같은 주소 · 같은 위치 · 등장 효과 끝낸 상태)
- 빨간 상자 = 누르는 영역(오른쪽 위 숫자 = 가로x세로 px). 누르는 곳 크기를 고친 장면에만 표시
- 원본: `raw/before` · `raw/after` (PNG), 폴더별 사본: `../before/compare-shots/` · `../after/`
- 소스 고침은 아직 커밋하지 않음(HANDOFF: 커밋 · push · 배포는 PM 확인 후)

| 이미지 | 문제(issues.md) | 무엇을 고쳤나 | 고친 곳 |
|---|---|---|---|
| 01-panel-open.jpg | d1#1 막힘 | 맞춤 패널이 헤더 위로 올라옴(z 76 → 89). 닫기 버튼이 보이고 눌림(눌러 보기: 닫기 버튼 정중앙 = 닫기) | globals.css `.czp` |
| 02-form-error.jpg | showroom-consult#1 | 빈 값 제출 → 첫 오류 칸(이름)으로 이동 + 포커스, 버튼 위에 「입력이 빠진 칸이 N개 있어요」 | ConsultForm · formScroll.ts |
| 02-partner-error.jpg | enterprise-contact (같은 문제) | 파트너 문의도 같음(첫 오류 = 업체 유형) | PartnerForm |
| 02-form-done.jpg | showroom-consult#2 | 접수 뒤 맨 위가 아니라 완료 상자로 이동 | ConsultForm · PartnerForm |
| 03-agree-row.jpg | showroom-consult#3 | 체크 22 → 24px · 글과 10px, 줄 높이 44px. 방침 링크는 줄 밖 오른쪽 · 새 창(입력 안 지워짐) | 두 폼 + qa-1123.css |
| 04-cta-enterprise.jpg | enterprise#1 | 엔터프라이즈 3페이지 첫 화면 버튼 = 「파트너 문의」(/enterprise/contact) | SubHead `ctaFor` |
| 04-cta-consult.jpg | showroom-consult#4 | 상담 신청 페이지 = 「신청서 바로 쓰기」(#form 으로 내려감). 파트너 문의 페이지도 「문의서 바로 쓰기」 | SubHead |
| 05-anchor-system.jpg | doors-perfect-sliding#1 | 「방식별 규격 전체」 → 엔터프라이즈 「방식별 규격」 구간에 바로 닿음(id="system") | enterprise/page.tsx |
| 05-anchor-smooth.jpg | experience#2 | 「왜 이렇게 부드럽지?」 링크 7곳을 /brand#smooth(있는 구간)로. 주소로 바로 열 때 로딩 화면이 맨 위로 되돌리던 것도 고침 | brandTabs · X3DHome · home.ts · Preloader |
| 06-menu-sub.jpg | _common#1 | 전체 메뉴 하위 링크 높이 19 → 44 | qa-1123.css |
| 06-footer.jpg | _common#2 | 푸터 링크 16 → 40 | qa-1123.css |
| 06-crumbs.jpg | _common#3 | 이동 경로 · 같은 묶음 목록 「홈」 11x21 → 23x45 (겉모양 그대로) | qa-1123.css |
| 06-home-dots.jpg | home#1 | 슬라이드 점 누르는 영역 14 → 44x34 (보이는 점 그대로, 투명 영역이라 상자 표시는 14) | qa-1123.css |
| 06-home-partner.jpg | home#2 | 「건설사 · 브랜드 파트너 문의 →」 21 → 44 | qa-1123.css |
| 06-showroom-map.jpg | showroom#2 · #3 | 지도 링크 18 → 44, 「네이버 지도 ↗」로 줄여 360 에서도 ↗ 안 떨어짐 | showroom/page.tsx · qa-1123.css |
| 07-panel-fab.jpg | d1#2 · #3 · #6 | 떠 있는 「맞춤 옵션」은 푸터가 보이면 숨김. 닫았다 열어도 고른 옵션 유지(눌러 확인). 닫힌 패널은 보이지 않게(키보드 포커스 안 들어감) | CustomizePanel · globals.css |
| 08-partner-email.jpg | enterprise-contact#1 | 이메일 칸 187x32 → 칸 폭 가득 x 60 (360: 320x60, 393: 353x60), 다른 칸과 같은 모양 | qa-1123.css |
| 09-experience.jpg · 09-experience-hidden.jpg | experience#1 · #3 | 폰에서 글 뒤에 바탕 띠 → 3D 문틀이 제목 · 버튼을 가로지르지 않음, 설명 글 진하게 | qa-1123.css |
| 10-resources.jpg | enterprise-resources#2 · #3 | 분류 칩(전체 · 카탈로그 · 시공 방법 · 교육 자료 · 규격) + 폰 한 줄 카드(분류 · 형식 · 상태 한 줄 + 제목), 자료 하나 약 194 → 약 90px | ResourceList.tsx |
| 11-360-plan-file.jpg | enterprise-contact#6 | 「도면 첨부 (선택)」 + 안내 「PDF · 이미지 · DWG」, 「파일 선택」 한 줄 | PartnerForm · qa-1123.css |
| 11-360-vision.jpg | brand#4 | 계획 표: 폰에서 기간 위 · 제목 + 설명 아래로 쌓음(줄 머리 「—」 없어짐) | brand/page.tsx · qa-1123.css |
| 11-360-spec.jpg | doors-perfect-sliding#4 | 360 「8~11 / mm」「595 / mm 이상」 → 숫자 · 단위 한 줄 | qa-1123.css |
| 11-360-compare.jpg | doors-perfect-sliding#2 | 비교 select 에 이름만(「밀크 라인」), 공간은 표 첫 줄 「공간」으로 — 360 에서도 안 잘림 | CompareDesigns.tsx |
| 11-360-home-why.jpg | home#4 | 「왜 이렇게 부드럽지?」 폰 1열(한 줄 5~7자 → 20자 안팎) | qa-1123.css |
| 11-360-ainote.jpg | doors-perfect-sliding#5 | 사진 위 「AI 연출 이미지」 11 → 12px + 옅은 어두운 유리 배지 | qa-1123.css |

## 같이 고쳐진 것
- privacy#2: 개인정보처리방침 머리의 「상담 신청」 버튼 뺌
- 「맞춤 옵션」 떠 있는 버튼의 hover 를 `@media (hover:hover)` 안으로(폰에서 누른 뒤 검게 남지 않게)
- d1#6: 닫힌 패널 visibility:hidden (화면 밖 닫기 버튼에 포커스 안 들어감)

## 확인 방법
`npx tsc --noEmit` 통과 · 로컬 http://localhost:3500 · 캡처 스크립트: scratchpad `v3cap.mjs` + `v3specs.json`
