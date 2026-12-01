# 디자인 상세 · 밀크 라인 (/doors/perfect-sliding/d1) — 시각 디테일
캡처: shots/doors-perfect-sliding-d1-393-01~10.jpg · doors-perfect-sliding-d1-360-01, 07

## 한눈에
「밀크 라인」(밝은 밀크 톤 프레임) 페이지인데 큰 사진과 띠 사진이 검정 프레임 문이고, 사진 모음 첫 장은 「그레이 미스트」 사진이라 이름과 사진이 맞지 않음. 떠 있는 「맞춤 옵션」 버튼만 둥근 알약 + 그림자라 네모 체계에서 튐.

## 문제
| # | 정도 | 구분 | 폭 | 위치 | 증상(수치 포함) | 근거(캡처 파일 · 측정 키) | 제안(구체 값) |
|---|---|---|---|---|---|---|---|
| 1 | 눈에 띔 | 사진 | 393 / 360 | 첫 큰 사진 · VISIT OPK 띠 사진 | 설명은 「밝은 밀크 톤에 가는 일자 프레임」, 구성 표도 「프레임 밀크 화이트」인데 큰 사진 · 띠 사진 모두 굵은 검정 프레임 3연동 문(perfect-sliding-1.jpg) | doors-perfect-sliding-d1-393-02, -03, -08, -09 · 실측 img perfect-sliding-1.jpg(sg-hero-frame, sg-band-pane) | 밝은 프레임 사진으로 교체(없으면 가 사진 장부에 올리고 「연출 이미지」 표시) |
| 2 | 눈에 띔 | 사진 | 393 / 360 | 사진 모음 첫 장 | 첫 장(perfect-sliding-2.jpg, 다이닝 + 회색 프레임)이 같은 페이지 아래 「다른 디자인」의 「그레이 미스트」 카드 사진과 같은 장면. 밀크 라인 사진 모음에 다른 디자인이 섞인 것처럼 보임 | doors-perfect-sliding-d1-393-03 vs -07 · 실측 img perfect-sliding-2.jpg(g4), perfect-sliding-2.webp(sg-cards) | 첫 장을 밀크 라인 사진으로, 없으면 사진 모음을 1장으로 |
| 3 | 눈에 띔 | 부품 | 393 / 360 | 떠 있는 「맞춤 옵션」 버튼 | border-radius 999px 둥근 알약 + 그림자 0 6px 18px rgba(0,0,0,.12), 116x46. 사이트 버튼 · 칩은 모두 0px 네모 · 그림자 없음 | doors-perfect-sliding-d1-393-01~08 · 실측 button borderRadius 999px, boxShadow | radius 0, 1px #111 선, 그림자 빼고 흰 바탕(다른 버튼과 같은 네모). 필요하면 46x46 네모 아이콘 버튼 |
| 4 | 다듬기 | 위계 | 393 / 360 | 「달고 나서도, 끝까지」 4칸 | 단계 이름(13px 회색, 「쇼룸에서 직접 확인」)이 위, 번호 01~04 가 38px 로 제일 크고, 설명 13.5px. 번호가 값처럼 크고 단계 이름이 제일 약함. 홈의 번호 목록(번호 12~13px 회색 → 제목 18~19/700)과 반대 순서 | doors-perfect-sliding-d1-393-06 · 실측 sg-stat-l 13px, sg-stat-v 38px, sg-stat-s 13.5px | 번호 13px 회색 → 단계 이름 17/700 → 설명 14/1.6 (홈 「왜…」 칸과 같은 순서) |
| 5 | 다듬기 | 위계 | 393 | 머리 설명 | 「밝은 밀크 톤에 가는 일자 프레임, 문과 벽이 하나로 이어지는 / 느낌」 — 둘째 줄에 「느낌」 두 글자만. 첫 줄은 x=373 바깥선까지 닿음 | doors-perfect-sliding-d1-393-01 (360 은 「…하나로 / 이어지는 느낌」으로 괜찮음) | sg-desc 에 text-wrap: balance, 또는 max-width 320px |
| 6 | 다듬기 | 360 | 360 | 머리 요약 「방식」 값 | 17/600 「퍼펙트 슬라이딩 도어」가 칸 폭(약 146px)에 안 들어가 「퍼펙트 슬라이딩 / 도어」로 「도어」만 둘째 줄 | doors-perfect-sliding-d1-360-01 · typo 17/600 dd | 값을 「퍼펙트 슬라이딩」으로 줄이거나 360 에서 15px |
| 7 | 다듬기 | 여백 | 393 / 360 | 이전 · 다음 줄 → VISIT OPK 띠 | 이전/다음 줄 아래 빈 격자 줄 약 130px 뒤에 띠 | → issues.md brand#5 와 같은 틀 · doors-perfect-sliding-d1-393-08 | → brand#5 (빈 격자 줄 빼기) |
| 8 | 다듬기 | 여백 / 사진 | 393 / 360 | 「왜 이렇게 부드럽지?」 사진 | 177px 사진이 왼쪽 칸만, 오른쪽 칸 비어 있음. 사진도 홈 「정밀 가공」 카드와 같은 사진(precision-detail) | → doors-perfect-sliding #3 과 같음 · doors-perfect-sliding-d1-393-05 · 실측 img precision-detail.webp | → doors-perfect-sliding #3, 사진은 홈과 다른 컷 |
| 9 | 다듬기 | 위계 | 393 / 360 | 머리 「Milk Line」 → 큰 사진 위 「Milk Line」 | 영문 표제 두 번 | → doors-perfect-sliding #2 와 같음 · doors-perfect-sliding-d1-393-01, -03 | → doors-perfect-sliding #2 |
| 10 | 다듬기 | 부품 | 393 / 360 | 사진 모음 아래 캡션 「연출 이미지 · 실제 제품과 다를 수 있습니다」 | 다른 페이지는 사진 위 배지인데 여기만 사진 아래 13px 회색 캡션 | → home 공통 C4 와 같음 · doors-perfect-sliding-d1-393-04 | → home 공통 C4 |

(「나만의 문으로 바꾸기」 검정 꽉 찬 버튼은 issues.md doors-perfect-sliding-d1#5, 패널 요약은 #4 와 같음)

## 잘 된 것
- 경로 4단계 「홈 / 도어 / 퍼펙트 슬라이딩 도어 / 밀크 라인」이 393 · 360 모두 한 줄에 들어감.
- 「이 디자인의 구성」 표가 퍼펙트 슬라이딩 「맞춤 범위」 표와 같은 모양(이름 14/600 · 값 14.5 #444 · 줄 높이 같음).
- 다른 디자인 카드 3장이 퍼펙트 슬라이딩 페이지 카드와 같은 모양 · 비율(0.80).
