# 방문 · 상담 신청 (/showroom/consult)
검수 폭: 393 · 360 (768 / 1440 깨짐 확인) · 캡처: before/showroom-consult-393-*.jpg, before/showroom-consult-360-*.jpg, before/extra/showroom-consult-*.png

## 한눈에
폼은 빈 값 → 오류 → 완료까지 동작하지만, 폰에서는 오류와 완료 메시지가 둘 다 화면 밖에 떠서 사용자가 결과를 못 봄. 동의 줄 가운데를 누르면 개인정보처리방침으로 넘어가 입력이 다 지워짐.
실제 전송: 없음. ConsultForm.tsx 는 onSubmit 에서 검사 후 `setSent(true)` 만 하고 fetch 등 전송 코드가 없음. 완료 화면에도 「시안 화면 · 실제 접수는 연결 전입니다」라고 적혀 있음 → 공개 전 연결 필요.
B2B 폼(/enterprise/contact)도 같은 부품 구조라 공통 폼 문제는 여기에 대표로 적음.

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|
| 1 | 불편 | 기능 | 393 / 360 | 빈 값으로 「신청하기」 | 오류가 이름(화면 위 약 1,590px) · 연락처(약 1,430px) · 동의(화면 안)에 뜨는데 화면은 버튼 자리에 그대로. 보이는 건 동의 오류 하나뿐이라 이름 · 연락처가 빠진 걸 모름. 첫 오류로 이동 · 포커스 없음 | extra/showroom-consult-empty-submit.png(동의 오류만 보임), extra/showroom-consult-errors.png / 재현: 393에서 빈 폼 제출 → 오류 top -1591, -1427, 304 | 제출 실패 시 첫 오류 칸으로 스크롤 + focus, 버튼 위에 「입력이 빠진 칸이 2개 있어요」 요약 |
| 2 | 불편 | 기능 | 393 / 360 | 제출 성공 뒤 | 완료 상자가 폼 자리(머리 아래 약 1,100px)에 생기는데 화면은 맨 위(scrollTo 0)로 올라가 첫 화면 머리만 보임. 완료 메시지는 한참 내려야 보여 접수됐는지 모름 | extra/showroom-consult-done-viewport.png(머리만 보임) ↔ extra/showroom-consult-done.png(실제 완료 상자) | 완료 상자로 스크롤하거나, 완료 시 머리 아래 바로 보이게 |
| 3 | 불편 | 사용성 | 393 / 360 | 동의 줄(☐ 위 내용에 동의합니다. 개인정보처리방침 보기) | 체크 상자 22x22px, 글과 간격 0px. 라벨은 353px 전체 폭인데 오른쪽 절반(188~336px)이 링크라 줄 가운데를 누르면 같은 창으로 /privacy 이동. 뒤로 와도 이름 · 연락처 입력이 지워져 있음 | extra/showroom-consult-agree-center-tap.png / 재현: 이름 · 연락처 입력 → 동의 줄 가운데 탭 → /privacy → 뒤로 → 두 칸 빈 값 | 체크 상자 24px 이상 + 글과 8px 간격, 링크는 줄 밖(아래)으로 빼거나 새 창, 동의 줄 높이 44px |
| 4 | 불편 | 탐색 | 393 / 360 | 첫 화면 「상담 신청」 버튼 | 지금 페이지(/showroom/consult)로 다시 연결돼 눌러도 아무 일 없음(위치 그대로) | extra/showroom-consult-herobtn-tap.png / 소스 components/site/SubHead.tsx 버튼 href 고정 | 이 페이지에선 버튼을 빼거나 폼(#form)으로 내려가게 |
| 5 | 다듬기 | 시각 | 393 / 360 | 「신청하기」 누른 뒤 | 폰에서 누른 뒤 hover 모양이 남아, 사각 버튼 안에 예전 시안의 둥근 연필 알약(--pencil-pill-fill-hover)이 회색으로 보이고 사각 테두리만 따로 남음 | extra/showroom-consult-empty-submit.png / 소스 app/(site)/c.css 663행, r-base.css 41행 | hover 규칙을 `@media (hover:hover)` 안으로, 예전 연필 배경 지우기 |
| 6 | 다듬기 | 기능 | 393 | 연락처 검사 | 숫자만 9자리 넘으면 통과 — 「abc123456789」도 통과해 완료됨 | 재현: 연락처에 abc123456789 → 완료 화면 (ConsultForm.tsx 검사가 숫자 길이만 봄) | 문자 섞이면 오류, 휴대폰 형식(01x) 확인 |
| 7 | 다듬기 | 시각 | 393 / 360 | 폼 위 왼쪽 쇼룸 정보 칸 | 정보 글이 x=20 바깥 선에 바로 붙음(다른 표 · 칸은 14px 안쪽 여백) | showroom-consult-393-02.jpg, showroom-consult-360-02.jpg | 다른 칸처럼 안쪽 여백 14px |

## 잘 되는 것
- 360에서도 입력칸 353→320px 전체 폭, 칩 · 라디오 줄바꿈 깔끔, 가로 넘침 없음
- 오류 칸은 빨간 테두리 + 칸 아래 문구로 분명하게 표시(extra/showroom-consult-errors.png)
- 칩(문을 달 공간) 여러 개 선택 · 선택 모양 정상(extra/showroom-consult-chips-checked.png), 높이 48px
- 입력칸 60px · 글 18px, 연락처는 tel 키패드
- 완료 화면 문구 · 버튼(도어 더 보기 / 홈으로) 정상
