# 퍼펙트 슬라이딩 도어 (/doors/perfect-sliding) — 문 방식 상세 대표
검수 폭: 393 · 360 (768 / 1440 깨짐 확인) · 캡처: before/doors-perfect-sliding-393-*.jpg · before/doors-perfect-sliding-360-*.jpg · before/extra/ps-*.png

## 한눈에
머리 → 큰 사진 → 사양 숫자 → 실제 움직임(영상) → 「이런 문입니다 / 맞춤 범위」 접기 → 디자인 4가지 → 두 디자인 비교 → 다른 방식 → 쇼룸 띠로 흐름이 분명합니다. 접기와 비교 select 모두 동작합니다.
「방식별 규격 전체」 버튼이 가리키는 자리(#system)가 /enterprise 에 없어 페이지 맨 위로만 갑니다. 비교 구간은 폰에서 select 글이 잘리고 두 열 값이 붙어 보입니다.

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|
| 1 | 불편 | 탐색 | 전체 | 「이 문의 사양」 [방식별 규격 전체 →] | 링크가 /enterprise#system 인데 /enterprise 에 id="system" 이 없어 엔터프라이즈 맨 위에 떨어짐(규격 표를 직접 찾아야 함) | doors-perfect-sliding-393-03.jpg · 재현: `curl /enterprise` → id 는 gh-panel 뿐 · 소스 app/(site)/doors/[method]/page.tsx 46행 | 규격 구간에 id="system" 달기 또는 링크 주소 고치기 |
| 2 | 다듬기 | 시각 | 393 / 360 | 「두 디자인을 나란히」 select | 선택 글이 잘림: 393 「현관 · 그레이 미스…」, 360 「현관 · 그레이 미」 (select 170x56, 글씨 17px) | doors-perfect-sliding-393-07.jpg · doors-perfect-sliding-360-07.jpg | 폰에서 select 글씨 15px 로 줄이거나 「공간 · 이름」 중 이름만 표시 |
| 3 | 다듬기 | 시각 | 393 / 360 | 비교 표(프레임 · 유리 · 손잡이 · 간살) | 왼쪽 열 값이 칸 오른쪽 끝(x190)에 붙고 오른쪽 열 이름(「프레임」)이 바로 이어져, 360 에서 「밀크 화이트프레임」처럼 붙어 읽힘. 표만 카드 안쪽 여백(14px)이 없음 | doors-perfect-sliding-393-07.jpg · doors-perfect-sliding-360-07.jpg · 측정: DD 118-190, 다음 DT 시작 ~200 | 두 열 사이 간격 16px 이상, 위 카드와 같은 안쪽 여백 |
| 4 | 다듬기 | 시각 | 360 | 사양 숫자 칸 | 숫자 뒤 단위가 다음 줄로 떨어짐: 「8~11 / mm」, 「600 / mm 이상」 | doors-perfect-sliding-360-04.jpg | 숫자와 단위를 한 덩어리(nowrap)로, 또는 360 에서 숫자 크기 한 단계 줄이기 |
| 5 | 다듬기 | 시각 | 393 / 360 | 사진 위 「AI 연출 이미지」 · 「연출 이미지」 표시 | 11px 흰 글씨가 밝은 사진 위에 얹혀 잘 안 보임(자동 점검 12px 미만) | doors-perfect-sliding-393-03.jpg · doors-perfect-sliding-393-07.jpg · auto-393 small | 12px 이상 + 옅은 어두운 바탕(사진 위 유리 배지 규칙과 같게) |

## 잘 되는 것
- 「이런 문입니다」 「맞춤 범위」 접기: 줄 높이 60px, 눌러서 열고 닫힘(details), 맞춤 범위는 처음부터 열려 있음 (extra/ps-accordion-open.png)
- 비교 select 를 바꾸면 그 열 사진 · 프레임 · 유리 값이 바로 바뀜(브론즈 리브 → 다크 브라운 · 브론즈 유리) (extra/ps-compare-changed.png), select 마다 「왼쪽 디자인 / 오른쪽 디자인」 이름이 있음
- 디자인 카드 d1~d4, 다른 방식 카드 링크 모두 200
- 768 · 1440 깨짐 없음, 콘솔 오류 없음
