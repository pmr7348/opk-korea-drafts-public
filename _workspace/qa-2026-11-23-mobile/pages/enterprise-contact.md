# 파트너 문의 (/enterprise/contact)
검수 폭: 393 · 360 (768 / 1440 깨짐 확인) · 캡처: before/enterprise-contact-393-*.jpg, before/enterprise-contact-360-*.jpg, before/extra/enterprise-contact-*.png

## 한눈에
상담 신청 폼과 같은 문제(오류 · 완료가 화면 밖, 동의 줄 링크로 입력 잃음)에 더해, 이메일 칸만 기본 모양으로 작게 남아 있음.
실제 전송: 없음. PartnerForm.tsx 도 검사 후 `setSent(true)` 만 함(첨부 파일도 이름만 state 에 저장). 완료 화면에 「시안 화면 · 실제 접수는 연결 전입니다」.

## 문제
| # | 심각도 | 구분 | 폭 | 위치 | 증상 | 근거(캡처 파일 / 재현) | 제안 |
|---|---|---|---|---|---|---|---|
| 1 | 불편 | 시각 | 393 / 360 / 768 / 1440 | 「이메일」 칸 | 이 칸만 187x32px · 글 17px · 테두리 2px(브라우저 기본)라 다른 칸(353x60, 1px)과 전혀 다른 모양. 작아서 누르기도 어려움. type="email" 이 입력칸 스타일 대상에서 빠진 것으로 보임 | enterprise-contact-393-03.jpg, enterprise-contact-360-03.jpg / 측정: p-email 187x32 bd2px | 입력칸 스타일 선택자에 input[type=email] 추가 |
| 2 | 불편 | 기능 | 393 / 360 | 빈 값으로 「문의 보내기」 | → showroom-consult #1 과 같음. 오류 5개 중 4개(업체 유형 · 회사 이름 · 담당자 · 연락처)가 화면 위 1,050~1,550px에 떠 동의 오류만 보임 | extra/enterprise-contact-empty-submit.png, extra/enterprise-contact-errors.png | → showroom-consult #1 |
| 3 | 불편 | 기능 | 393 / 360 | 제출 성공 뒤 | → showroom-consult #2 와 같음 (맨 위로 올라가 완료 상자 안 보임) | extra/enterprise-contact-done-viewport.png ↔ extra/enterprise-contact-done.png | → showroom-consult #2 |
| 4 | 불편 | 사용성 | 393 / 360 | 동의 줄 | → showroom-consult #3 과 같음 (줄 가운데 탭 → /privacy, 입력 사라짐). 이 폼은 칸이 많아 잃는 양이 더 큼 | extra/enterprise-contact-agree-center-tap.png | → showroom-consult #3 |
| 5 | 불편 | 탐색 | 전 폭 | 첫 화면 「상담 신청」 | → enterprise #1 과 같음 (소비자용 /showroom/consult 로 감) | enterprise-contact-393-01.jpg | → enterprise #1 |
| 6 | 다듬기 | 시각 | 393 / 360 | 「도면 첨부」 칸 | 안내 글 「PDF · 이미지 · DWG (없어도 됩니다)」와 「파일 선택」이 둘 다 두 줄로 꺾임(1440에서도 「파일 선택」 꺾임) | enterprise-contact-393-04.jpg, enterprise-contact-360-04.jpg | 「(없어도 됩니다)」를 라벨 쪽으로, 「파일 선택」 nowrap |
| 7 | 다듬기 | 기능 | 393 | 이메일 · 연락처 검사 | 이메일 형식 검사 없음(「not-an-email」로 완료됨), 연락처는 숫자 9자리만 보면 통과(abc123456789 통과) | 재현: 위 값으로 제출 → 완료 화면 | 이메일 형식 · 휴대폰 형식 검사 |
| 8 | 다듬기 | 시각 | 393 / 360 | 「문의 보내기」 hover 잔상 | → showroom-consult #5 와 같음 | — | → showroom-consult #5 |
| 9 | 다듬기 | 사용성 | 393 / 360 | 왼쪽 아래 떠 있는 ↑ 버튼 | 폼 왼쪽 끝 글(오류 문구 「연락받을 번호를…」 앞부분 등)을 가림 → _common 참고 (캡처의 「N」 동그라미는 개발 서버 표시라 제외) | extra/enterprise-contact-errors.png | → _common 참고 |

## 잘 되는 것
- 업체 유형 칩 7개가 360에서도 줄바꿈 깔끔, 높이 48px
- 명함 · 도면 첨부는 칸 전체(353x60)가 파일 고르기로 눌림
- 오류 칸 빨간 테두리 + 문구 정상, 업체 유형 칩도 오류 문구 나옴
- 가로 넘침 없음(393 · 360)
