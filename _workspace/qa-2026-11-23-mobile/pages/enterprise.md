# 엔터프라이즈 (/enterprise)
검수 폭: 393 · 360 (768 / 1440 깨짐 확인) · 캡처: before/enterprise-393-*.jpg, before/enterprise-360-*.jpg

## 한눈에
넘침 · 잘림 없음, 360에서 마지막 버튼 두 개가 위아래로 잘 쌓임. 가장 큰 문제는 B2B 세 페이지 첫 화면 「상담 신청」이 소비자용 상담 신청으로 간다는 것.

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|
| 1 | 불편 | 탐색 | 전 폭 | 첫 화면 「상담 신청」 버튼 (/enterprise · /enterprise/resources · /enterprise/contact) | 파트너용 페이지인데 버튼이 소비자용 /showroom/consult(쇼룸 방문 · 상담 신청)로 감. SubHead 가 버튼 주소를 고정해 둠 | extra/enterprise-herobtn-dest.png / 재현: /enterprise 첫 화면 버튼 탭 → /showroom/consult / 소스 components/site/SubHead.tsx `<Btn href="/showroom/consult">` | SubHead 에 버튼 주소 · 이름을 받게 해서 엔터프라이즈는 「파트너 문의」(/enterprise/contact) |
| 2 | 불편 | 사용성 | 393 / 360 | 묶음 탭(엔터프라이즈 · 자료실 · 파트너 문의) | → brand #1 과 같음 (79x21 · 47x21 · 72x21px) | enterprise-393-01.jpg | → brand #1 |
| 3 | 다듬기 | 문구 | 전 폭 | 「네 부품을 하나의 규격으로」 설명 | 「골조 · 유리 · 하드웨어 · 손잡이를 처음부터 하나의 「OPK 시스템」으로」에서 문장이 끝남(서술어 없음). /brand 같은 구간은 「…시스템으로 설계합니다」로 끝남 | enterprise-393-03.jpg, enterprise-360-03.jpg / 소스 app/(site)/enterprise/page.tsx 26행 | 「…「OPK 시스템」으로 설계합니다」 |
| 4 | 다듬기 | 시각 | 393 / 360 | 「함께하는 네 가지 길」 아래 열린 표 | 01 아코디언 이름 「OPK를 쓰는 브랜드」가 바로 아래 열린 표 제목으로 또 나오고, 표 안에 「파트너 1 · 파트너 2 … 파트너 6」 자리표시가 그대로 보임 | enterprise-393-05.jpg, enterprise-360-05.jpg | 로고 확인 전엔 표를 빼고 「확인 중」 한 줄만 |
| 5 | 다듬기 | 시각 | 393 / 360 | 「자료실 · 샘플 박스」 4번째 카드 제목 | 「OPK 하드웨어 / · OPK DE」로 꺾여 둘째 줄이 「·」로 시작 | enterprise-393-08.jpg, enterprise-360-08.jpg | 「OPK 하드웨어 · OPK DE」를 짧게 하거나 줄바꿈 위치 지정 |

## 잘 되는 것
- 「방식별 규격」 긴 표가 360에서도 넘치지 않음(줄바꿈은 많지만 읽힘)
- 360에서 마지막 버튼(파트너 문의하기 / 자료실 보기)이 위아래로 쌓여 한 줄 넘침 없음
- 「파트너 문의에서 「시공 기사」 고르기」 긴 버튼도 360 안에 들어감
- 768 · 1440 깨짐 없음
