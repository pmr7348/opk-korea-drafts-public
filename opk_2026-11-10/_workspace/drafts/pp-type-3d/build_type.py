# OPK 파트너 유형 5가지 3D 그림 — 2026-11-23 시안
# 「세 가지 기준」(pp-prin-3d) 과 같은 결: 흰 점토 · 은색 금속 · 초록(#6eb92b) 한 곳, 투명 배경 + 바닥 그림자만, 같은 조명 · 같은 보는 방향
# 실행: blender -b --factory-startup --python run.py -- <1,2,3,4,5> <samples> <card|icon>
#   card = 1200×900 (파트너 페이지 카드, 4:3) · icon = 480×480 (문의서 유형 아이콘, 물체를 꽉 채움)
import bpy, math
from mathutils import Vector

exec(open(__file__.replace("build_type.py", "lib.py"), encoding="utf-8").read())
# 11-23: 유형 그림은 비스듬히(오른쪽 앞 위) — 정면이면 납작해 보였음
DIR = Vector((0.62, -1.0, 0.72)).normalized()
_reset = reset
def reset():
    _reset()
    M["pane"] = mat("pane", (0.74, 0.79, 0.81), rough=0.12, metal=0.1)  # 유리 — 흰 바탕에 묻히지 않게 옅은 회청색
    M["groove"] = mat("groove", (0.55, 0.56, 0.57), metal=0.6, rough=0.35)  # 프레임 홈 안쪽



def profile(x, y, h, w=0.5, d=0.32, m="alu", t=0.06):
    """알루미늄 프레임 단면을 세운 것 — ㄷ자(바닥 + 양 벽) 긴 막대"""
    box("pb", (w, d, h), (x, y, h / 2), m, bevel=0.02)
    box("pc", (w - 2 * t, d - t, h + 0.002), (x, y - t / 2 - 0.001, h / 2), "groove", bevel=0)  # 홈(어두운 안쪽)


def door_panel(x, y, z, w, h, rot=0.0, frame="ink", glass="pane"):
    """작은 문짝 견본 — 얇은 프레임 + 유리"""
    t = 0.07
    r = (0, 0, math.radians(rot))
    box("dg", (w - t, 0.03, h - t), (x, y, z), glass, bevel=0.01, rot=r)
    for dz in (-(h - t) / 2, (h - t) / 2):
        box("df", (w, 0.06, t), (x, y, z + dz), frame, bevel=0.01, rot=r)
    for dx in (-(w - t) / 2, (w - t) / 2):
        box("df", (t, 0.06, h), (x + dx * math.cos(r[2]), y + dx * math.sin(r[2]), z), frame, bevel=0.01, rot=r)


# ── 01 문 브랜드: 펼친 카탈로그 + 그 위에 세운 작은 문짝 견본 + 초록 책갈피
def scene1():
    for side in (-1, 1):
        box("pg", (1.35, 1.8, 0.06), (side * 0.7, 0, 0.12 + 0.0), "clay", bevel=0.03, rot=(0, math.radians(-side * 6), 0))
    box("spine", (0.14, 1.82, 0.1), (0, 0, 0.06), "clay2", bevel=0.03)
    # 오른쪽 면: 글 줄 + 사진 칸
    box("ph", (0.95, 0.7, 0.012), (0.72, 0.25, 0.23), "pane", bevel=0.01, rot=(0, math.radians(-6), 0))
    for k in range(3):
        box("ln", (0.8 - 0.2 * (k == 2), 0.07, 0.012), (0.66, -0.3 - k * 0.18, 0.23), "line", bevel=0.01, rot=(0, math.radians(-6), 0))
    # 왼쪽 면 위에 세운 문짝 견본
    door_panel(-0.7, 0.05, 0.98, 0.78, 1.6, frame="ink", glass="pane")
    box("dbase", (0.95, 0.4, 0.06), (-0.7, 0.05, 0.19), "clay2", bevel=0.02)
    # 초록 책갈피
    box("tab", (0.2, 0.5, 0.03), (1.15, 0.95, 0.2), "green", bevel=0.01)  # 책갈피 — 위쪽 끝으로 삐져나옴


# ── 02 문 제작 공장: 높이가 다른 프레임 단면 4개를 나란히 세움(하나만 초록 띠)
def scene2():
    box("bench", (3.4, 1.3, 0.12), (0, 0.1, 0.06), "clay", bevel=0.03)
    hs = [1.6, 2.1, 1.8, 1.3]
    for i, h in enumerate(hs):
        x = -1.2 + i * 0.8
        profile(x, 0.1, h, m="ink" if i == 1 else "alu")
        if i == 2:
            box("band", (0.52, 0.34, 0.14), (x, 0.1, h * 0.6), "green", bevel=0.02)
    # 앞에 놓인 유리 견본 한 장
    box("gl", (0.9, 0.04, 0.6), (0.2, -0.75, 0.42), "pane", bevel=0.02, rot=(math.radians(-12), 0, 0))


# ── 03 건설 / 설계: 도면 판 위의 작은 공동주택 모형 + 초록 체크
def scene3():
    box("sheet", (3.2, 2.2, 0.04), (0, 0.1, 0.03), "clay", bevel=0.01)
    for k in range(5):
        box("grid", (2.6, 0.02, 0.01), (0, -0.7 + k * 0.38, 0.055), "line", bevel=0)
    for k in range(6):
        box("grid", (0.02, 1.7, 0.01), (-1.2 + k * 0.48, 0.1, 0.055), "line", bevel=0)
    box("bld", (1.3, 0.9, 1.9), (-0.25, 0.25, 1.0), "clay", bevel=0.04)
    box("bld2", (0.8, 0.9, 1.2), (0.85, 0.25, 0.65), "clay", bevel=0.04)
    for r in range(4):
        for c in range(3):
            box("w", (0.24, 0.03, 0.22), (-0.6 + c * 0.35, -0.21, 0.4 + r * 0.38), "win", bevel=0.02)
    for r in range(2):
        for c in range(2):
            box("w", (0.22, 0.03, 0.22), (0.68 + c * 0.34, -0.21, 0.38 + r * 0.38), "win", bevel=0.02)
    check_badge((1.55, -0.3, 1.45), 0.3)


# ── 04 하드웨어 구매: 레일 조각에 매달린 롤러 캐리지 + 앞의 부품 상자
def scene4():
    box("rail", (3.0, 0.4, 0.2), (0, 0.4, 1.55), "alu", bevel=0.05)
    for dx in (-1.3, 1.3):
        cyl("leg", 0.05, 1.45, (dx, 0.4, 0.72), "alu")
    carriage(-0.5, 1.27, 1.5)
    cyl("damp", 0.09, 0.9, (0.75, 0.4, 1.33), "alu", rot=(0, math.radians(90), 0))  # 댐퍼
    box("dcap", (0.16, 0.2, 0.2), (1.25, 0.4, 1.33), "green", bevel=0.03)
    # 부품 상자(검정 트레이) — 앞쪽 낮게
    box("tray", (2.4, 1.1, 0.22), (0, -0.9, 0.11), "ink", bevel=0.04)
    box("foam", (2.2, 0.9, 0.06), (0, -0.9, 0.2), "clay2", bevel=0.02)
    for i in range(4):
        cyl("scr", 0.05, 0.3, (-0.8 + i * 0.18, -1.05, 0.32), "alu", rot=(math.radians(90), 0, 0), verts=24)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.17, minor_radius=0.06, location=(0.6, -0.9, 0.3), rotation=(math.radians(90), 0, 0))
    t = bpy.context.object; t.data.materials.append(M["greenlite"]); bpy.ops.object.shade_smooth()


# ── 05 시공 기사: 세운 문틀 + 수평계(초록 기포) + 공구 상자
def scene5():
    box("floorp", (3.0, 1.4, 0.08), (0, 0.2, 0.04), "clay", bevel=0.02)
    # 문틀(검정) + 유리 문짝
    for dx in (-0.85, 0.85):
        box("jamb", (0.12, 0.3, 2.6), (dx, 0.3, 1.38), "ink", bevel=0.02)
    box("head", (1.82, 0.3, 0.12), (0, 0.3, 2.62), "ink", bevel=0.02)
    box("glass", (1.5, 0.04, 2.35), (0, 0.32, 1.28), "pane", bevel=0.01)
    # 수평계 — 문틀 앞에 가로로 댄 막대 + 초록 기포 창
    box("level", (1.5, 0.14, 0.22), (0, 0.05, 1.5), "clay", bevel=0.04)
    box("vial", (0.34, 0.15, 0.12), (0, 0.0, 1.5), "green", bevel=0.04)
    check_badge((1.05, 0.15, 2.95), 0.28)
    # 공구 상자
    box("tbox", (0.9, 0.5, 0.45), (1.55, -0.5, 0.3), "ink", bevel=0.04)
    box("tlid", (0.92, 0.52, 0.08), (1.55, -0.5, 0.56), "clay2", bevel=0.03)
    box("handle", (0.4, 0.06, 0.12), (1.55, -0.5, 0.66), "alu", bevel=0.02)


# ── 06 (자료실) 영업 / 대리점: 펼친 카탈로그 + 프레임 · 유리 색 견본 부채 + 작은 진열 문짝
def scene6():
    for side in (-1, 1):
        box("pg", (1.2, 1.6, 0.06), (-0.55 + side * 0.62, -0.1, 0.12), "clay", bevel=0.03, rot=(0, math.radians(-side * 6), 0))
    box("spine", (0.12, 1.62, 0.1), (-0.55, -0.1, 0.06), "clay2", bevel=0.03)
    box("ph1", (0.9, 0.6, 0.012), (-1.17, 0.12, 0.23), "pane", bevel=0.01, rot=(0, math.radians(6), 0))
    box("ph2", (0.9, 0.6, 0.012), (0.07, 0.12, 0.23), "pane", bevel=0.01, rot=(0, math.radians(-6), 0))
    for k in range(2):
        for side in (-1, 1):
            box("ln", (0.75, 0.06, 0.012), (-0.55 + side * 0.62, -0.42 - k * 0.16, 0.23), "line", bevel=0.01, rot=(0, math.radians(-side * 6), 0))
    # 색 견본 부채 — 고정 핀 하나에 겹쳐 펼친 납작한 조각(프레임 색 · 유리)
    cols = ["ink", "alu", "clay2", "pane", "green"]
    for i, m in enumerate(cols):
        a = math.radians(-35 + i * 17)
        box("sw", (0.22, 1.1, 0.03), (1.35 + math.sin(a) * 0.45, -0.35 + math.cos(a) * 0.45, 0.06 + i * 0.03), m, bevel=0.02, rot=(0, 0, -a))
    cyl("pin", 0.06, 0.25, (1.35, -0.35, 0.12), "alu")
    # 작은 진열 문짝
    door_panel(1.45, 0.75, 0.86, 0.6, 1.4, frame="ink", glass="pane")
    box("dbase", (0.8, 0.35, 0.06), (1.45, 0.75, 0.16), "clay2", bevel=0.02)


def build(n, out, samples=64, mode="card"):
    reset()
    sc = bpy.context.scene
    if mode == "icon":
        sc.render.resolution_x, sc.render.resolution_y = 480, 480
    else:
        sc.render.resolution_x, sc.render.resolution_y = 1200, 900
    {1: scene1, 2: scene2, 3: scene3, 4: scene4, 5: scene5, 6: scene6}[n]()
    fit_camera(1.08 if mode == "icon" else 1.35)
    sc.cycles.samples = samples
    sc.render.filepath = out
    bpy.ops.render.render(write_still=True)
    return out
