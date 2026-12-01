# Blender 스크립트 (출발점)

draft-a-2 시안의 파트너 3D 그림에서 쓰던 것을 복사함(2026-11-23). 흰 점토 · 은색 금속 · 초록 한 곳, 투명 배경 + 바닥 그림자, 같은 조명 · 같은 보는 방향.
- `lib.py`: 재질 · 조명 · 카메라 맞춤(fit_camera) · box/cyl 같은 기본 도형
- `build_type.py`: 장면 예시(카탈로그 · 프레임 단면 · 건물 모형 · 레일 캐리지 · 문틀)
- `run.py`: 실행 진입점

실행(CLI, MCP 연결 없이):
```
"/c/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup --python run.py -- <장면 번호들> <samples> <card|icon>
```
렌더 결과는 `../renders/`, 고른 최종본은 `../export/` → `public/media/`.
이 시안 전용 장면은 `build_<이름>.py` 로 새로 만든다. 같은 폴더의 `_assets/opk-room.blend` · `render_stills_4k.py`(기존 방 장면)도 참고.
