# 자료실 (/enterprise/resources)
검수 폭: 393 · 360 (768 / 1440 깨짐 확인) · 캡처: before/enterprise-resources-393-*.jpg, before/enterprise-resources-360-*.jpg, before/extra/enterprise-resources-list.png

## 한눈에
자료 7건이 모두 「준비 중」이라 받을 수 있는 자료가 없고, 검색 · 분류 거르기도 없음. 폰에서는 표가 칸마다 한 줄로 풀려 자료 하나가 194px를 차지함. 넘침 · 잘림은 없음.

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|
| 1 | 막힘 | 기능 | 전 폭 | 자료 「받기」 칸 | 지금은 7건 모두 「준비 중」이라 받을 자료 0건. 자료가 준비되면(ready: true) 나오는 「내려받기」는 `<a className="sbx-link">` 에 href 가 없어 눌러도 아무 일 없음 → 준비돼도 받을 수 없음(확인 필요: 공개 전 파일 주소 연결) | enterprise-resources-393-02.jpg · 03.jpg / 소스 app/(site)/enterprise/resources/page.tsx(받기 칸), content/site.ts 413~420행(ready 모두 false) | 내려받기에 파일 주소(href + download) 연결 |
| 2 | 불편 | 기능 | 전 폭 | 목록 위 | 검색 칸 · 분류 칩이 없음(소스에도 없음, 「전체 7건」 글만). 분류(카탈로그 · 시공 방법 · 교육 자료 · 규격)가 있는데 거를 수 없음. 지금 7건이라 당장은 견딜 만하나 자료가 늘면 찾기 어려움 | enterprise-resources-393-01.jpg / 측정: .sub input 없음, .dl-chips 버튼 0개 | 분류 칩(전체 · 카탈로그 · 시공 방법 · 교육 자료 · 규격) 한 줄 |
| 3 | 불편 | 사용성 | 393 / 360 | 자료 목록 | 폰에서 표 칸이 한 줄씩 풀려 자료 하나가 분류 / 제목 / 형식 / 준비 중 4줄 + 줄마다 가는 선, 약 194px. 7건에 약 1,400px 스크롤. 「PDF」가 17px로 제목과 같은 크기라 제목이 덜 띔 | enterprise-resources-393-02.jpg, enterprise-resources-360-02.jpg, extra/enterprise-resources-list.png | 폰에서는 한 줄 카드: 위 분류 칩 + 제목, 아래 「PDF · 준비 중」 작은 회색 한 줄 |
| 4 | 불편 | 탐색 | 전 폭 | 첫 화면 「상담 신청」 | → enterprise #1 과 같음 | enterprise-resources-393-01.jpg | → enterprise #1 |
| 5 | 불편 | 사용성 | 393 / 360 | 묶음 탭 | → brand #1 과 같음 | enterprise-resources-393-01.jpg | → brand #1 |

## 잘 되는 것
- 목록 끝 「찾는 자료가 없나요?」 → 「자료 요청하기」(파트너 문의)로 막다른 곳이 없음
- 1440에서는 번호 · 분류 · 자료 · 형식 · 받기 표가 깔끔
- 360에서 넘침 없음
