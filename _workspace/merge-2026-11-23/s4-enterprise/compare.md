# 4단계 · 새 페이지 — 엔터프라이즈 하위 3 + 브랜드 소식 (11-24)
모두 새 페이지라 이전 없음(「이후 (새 구간)」). check/pc.jpg · pc2.jpg · m.jpg = 흐름.

| 페이지 | 이미지 | 구성 |
|---|---|---|
| /enterprise/system 시스템 & 하드웨어 | Y01~Y05 | 고정 탭 → 문 하나 = 네 부품(3D 분해도) → 부품 선택지(유리 5 · 골조 마감 · 손잡이) → 레일 / 문짝 조합 표(평면 그림 · 고른 조합 카드) → 치수 계산기(3D) → 설치 조건 → 대표 시스템 규격 + 시리즈 → 하드웨어 · 공급 조건 → 유지 / 교체 부품 → 샘플 박스 |
| /enterprise/partners 파트너 | A01~A03 | 다섯 가지 파트너 유형(메인과 같은 카드) → 유형별 조건 비교표 → 받는 것 → 상담이 파트너에게 가는 길 → 상생 원칙 → 자격 기준 → 되는 과정 → 자주 묻는 질문 |
| /enterprise/master OPK 마스터 | M01~M03 | 시공 기사 앱 소개(기획 그대로의 어두운 영상형 페이지) — 첫 화면 → 주문 · 기록 · 정산 → 주문 하나의 길 → 배정 원칙 → 숫자 → 시공하는 문 → 가입 · 질문 → 마무리 |
| /brand/news OPK 소식 | W01 | OPK Europe 소식 한국어 요약 카드 + 검색, 원문 링크. /enterprise/news 는 여기로 넘김 |

- 메뉴: 엔터프라이즈 탭 6개(엔터프라이즈 · 파트너 · 시스템 & 하드웨어 · 자료실 · OPK 마스터 · 파트너 문의), 브랜드 「OPK 소식」 다시 켬
- 부품: 기획 SystemPlus · EntSpecs · Calc3D · PartnerPlus · MasterFilm · EntNews · ComboIcon · g/Dropdown 을 components/c 로, 데이터 content/news.ts · masterScreen.json, 그림 media/system · partners · master-app · master-film
- 의존성: three@0.169 · @types/three 추가(기획과 같은 판, 치수 계산기 3D)
- 스타일: 기획 CSS 9개에서 해당 접두어 규칙만 스크립트로 옮김(app/(site)/ent-port-1123.css — .gk 범위 제거 · 회색 / 초록을 --opk-* 토큰으로 · 알약 · 원 말고 모서리 직각), 구간 바깥 여백은 enterprise-1123.css 에서 v3 격자(--gm)로
- 확인 필요: 시스템 「문 하나 = 네 부품」 3D 분해도가 헤드리스 캡처에서 비어 보임(WebGL) — 실제 브라우저에서 한 번 확인
