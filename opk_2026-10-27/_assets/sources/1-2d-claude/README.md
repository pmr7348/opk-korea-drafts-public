# 1. 2D 그래픽 — 클로드

## door-sketch · 문 방식 손그림 스케치 (완료)
연필로 그린 듯한 정면도 8종(퍼펙트 슬라이딩 · 2연동 · 양개 · 포켓 · 행거 · 폴딩 · 피벗 · 여닫이).
파일 대신 코드로 그린다: `components/site/DoorSketch.tsx` (SVG). 여는 모션은 `app/(site)/c.css` 의 `.door-sketch-card` 규칙.
쓰는 곳: 문 방식 썸네일(`components/c/DoorThumb.tsx`) — 사진 위 꼬리표, 마우스를 올리면 커지며 문이 열림. 상단 메가 메뉴 도어 카드.
