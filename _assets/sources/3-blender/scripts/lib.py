# OPK 파트너 「세 가지 기준」 3D 그림 — 2026-11-19 시안
# Blender 안에서: exec(open(PATH).read()); build(1|2|3, out_png, samples)
# 결: 「문 한 짝은, 네 가지로」 렌더(_assets/door-system)와 같게 — 흰 점토 · 은색 금속 · 초록(#6eb92b) 한 곳, 투명 배경 + 바닥 그림자만
import bpy, math
from mathutils import Vector

LABELS = []  # 장면마다 이름표 (HTML 로 그림 위에 얹음 — 번역 · 수정 쉽게). build() 가 화면 위치(%)로 바꿔 -labels.json 에 씀
G = (0.431, 0.725, 0.169)          # #6eb92b
INK = (0.082, 0.090, 0.082)        # #151715


def lin(c):  # sRGB → 선형
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)


def principled(m):
    return next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def setin(b, names, v):
    for n in names:
        if n in b.inputs:
            b.inputs[n].default_value = v
            return


def mat(name, color, metal=0.0, rough=0.5, trans=0.0, coat=0.0, alpha=1.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = principled(m)
    setin(b, ["Base Color"], (*lin(color), 1))
    setin(b, ["Metallic"], metal)
    setin(b, ["Roughness"], rough)
    setin(b, ["Transmission Weight", "Transmission"], trans)
    setin(b, ["Coat Weight", "Clearcoat"], coat)
    setin(b, ["Alpha"], alpha)
    return m


def reset():
    # 빈 장면에서 시작 (MCP 안에서는 read_factory_settings 금지 → 직접 비움)
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras, bpy.data.worlds):
        for d in list(coll):
            coll.remove(d)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 1500, 1000  # 11-19: 3:2 (2.33:1 은 카드에서 세로가 좁았음)
    sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 0.55
    global M
    M = {
        "clay": mat("clay", (0.96, 0.96, 0.95), rough=0.6),
        "clay2": mat("clay2", (0.86, 0.86, 0.86), rough=0.6),
        "alu": mat("alu", (0.88, 0.89, 0.90), metal=1.0, rough=0.28),
        "ink": mat("ink", INK, rough=0.45),
        "green": mat("green", G, rough=0.35, coat=0.3),
        "greenlite": mat("greenlite", (0.80, 0.90, 0.70), rough=0.4),
        "glass": mat("glass", (1.0, 1.0, 1.0), rough=0.04, trans=1.0),
        "win": mat("win", (0.62, 0.66, 0.68), rough=0.2, metal=0.2),
        "frost": mat("frost", (0.93, 0.95, 0.95), rough=0.35),
        "line": mat("line", (0.8, 0.8, 0.8), rough=0.6),  # #ccc — 흰 카드 위 글 줄
    }
    setin(principled(M["glass"]), ["IOR"], 1.12)  # 11-20: 돔 속 집이 덜 일그러지게
    bg.inputs[1].default_value = 0.75             # 11-20: 바탕 빛을 올려 그림자를 더 옅게 (견본 그림자 최소)
    # 체크 글자: 그림자 · 음영 없는 흰색 (검은 점 생기지 않게)
    e = bpy.data.materials.new("white_e"); e.use_nodes = True
    nt = e.node_tree; nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (1, 1, 1, 1); em.inputs[1].default_value = 1.0
    out = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(em.outputs[0], out.inputs[0])
    M["white_e"] = e
    # 바닥 = 그림자만 받는 판
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
    fl = bpy.context.object; fl.name = "floor"; fl.is_shadow_catcher = True
    # 빛: 왼쪽 위 큰 면광 + 오른쪽 옅은 보조
    bpy.ops.object.light_add(type="AREA", location=(-4, -5, 8)); k = bpy.context.object
    k.data.energy = 900; k.data.size = 12; k.rotation_euler = (math.radians(40), 0, math.radians(-38))
    bpy.ops.object.light_add(type="AREA", location=(6, -3, 4)); f = bpy.context.object
    f.data.energy = 220; f.data.size = 5; f.rotation_euler = (math.radians(60), 0, math.radians(60))
    # 카메라: 세 장 같은 각도 (비스듬히 내려다봄) · 망원으로 원근 약하게
    bpy.ops.object.camera_add(location=(0, -16, 9.5)); c = bpy.context.object
    c.data.type = "ORTHO"  # 세 장 같은 평행 투영 — 크기는 fit_camera() 가 장면에 맞춤
    sc.camera = c


DIR = Vector((0.0, -1.0, 0.55)).normalized()  # 세 장 공통 보는 방향 (정면 위에서 — 옆으로 틀면 저울이 기울어 보임)


def fit_camera(margin=1.3):  # 11-19: 1.1 → 1.3 (모형을 한 단계 작게, 둘레 여유)
    """장면 물체 전체가 1400×600 안에 여백을 두고 들어오게 (세 장 같은 방향 · 같은 여백 비율)"""
    sc = bpy.context.scene; c = sc.camera
    pts = []
    for o in sc.objects:
        if o.type == "MESH" and o.name != "floor":
            pts += [o.matrix_world @ Vector(v) for v in o.bound_box]
    ctr = sum(pts, Vector()) / len(pts)
    c.location = ctr + DIR * 30
    c.rotation_euler = (-DIR).to_track_quat("-Z", "Y").to_euler()
    bpy.context.view_layer.update()
    inv = c.matrix_world.inverted()
    loc = [inv @ p for p in pts]
    w = max(p.x for p in loc) - min(p.x for p in loc)
    h = max(p.y for p in loc) - min(p.y for p in loc)
    cx = (max(p.x for p in loc) + min(p.x for p in loc)) / 2
    cy = (max(p.y for p in loc) + min(p.y for p in loc)) / 2
    c.location = c.matrix_world @ Vector((cx, cy, 0))
    asp = sc.render.resolution_x / sc.render.resolution_y
    c.data.ortho_scale = max(w, h * asp) * margin


def box(name, size, loc, m, bevel=0.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 3
    o.data.materials.append(M[m])
    bpy.ops.object.shade_smooth()
    return o


def cyl(name, r, h, loc, m, rot=(0, 0, 0), verts=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name = name; o.data.materials.append(M[m])
    bpy.ops.object.shade_smooth()
    return o


def check_badge(loc, r=0.42):
    """초록 원판 + 흰 체크 (세 장 공통 표시)"""
    disc = cyl("badge", r, 0.12, loc, "green", rot=(math.radians(90), 0, 0))
    # 체크 = 흰 막대 두 개
    x, y, z = loc
    sw = 0.09 * r / 0.42  # 11-20: 획 두께도 크기에 맞춤 (작은 체크가 뭉개지지 않게)
    box("chk1", (sw, 0.04, r * 0.55), (x - r * 0.22, y - 0.09, z - r * 0.08), "white_e", bevel=0, rot=(0, math.radians(-45), 0))
    box("chk2", (sw, 0.04, r * 0.95), (x + r * 0.16, y - 0.09, z + r * 0.06), "white_e", bevel=0, rot=(0, math.radians(38), 0))
    return disc


def carriage(x, z, scale=1.0):
    """OPK 롤러 캐리지 — 몸통(알루) + 초록 바퀴 4 + 행거 볼트 (door-system 렌더와 같은 결)"""
    s = scale
    box("car", (0.9 * s, 0.32 * s, 0.22 * s), (x, 0, z), "alu", bevel=0.04 * s)
    # 바퀴: 납작한 바퀴(초록 타이어 + 은색 휠 + 축) — 앞줄만, 정면에서 바퀴 모양이 읽히게
    for dx in (-0.3, 0.3):
        wy = -0.2 * s
        bpy.ops.mesh.primitive_torus_add(major_radius=0.13 * s, minor_radius=0.045 * s, location=(x + dx * s, wy, z + 0.08 * s), rotation=(math.radians(90), 0, 0))
        t = bpy.context.object; t.data.materials.append(M["greenlite"]); bpy.ops.object.shade_smooth()
        # 11-20: 휠은 무광 회색 · 축 없음 (은색 반사 + 축이 눈처럼 보였음)
        cyl("rim", 0.11 * s, 0.07 * s, (x + dx * s, wy, z + 0.08 * s), "clay2", rot=(math.radians(90), 0, 0))
    cyl("bolt", 0.045 * s, 0.4 * s, (x, 0, z - 0.3 * s), "alu")
    box("plate", (0.5 * s, 0.18 * s, 0.05 * s), (x, 0, z - 0.52 * s), "alu", bevel=0.015 * s)


def preview(png):
    """투명 렌더를 카드 바탕(#f5f5f5) 위에 얹은 확인용 -prev.png"""
    import numpy as np
    im = bpy.data.images.load(png, check_existing=False)
    w, h = im.size
    px = np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)
    a = px[..., 3:4]
    rgb = px[..., :3] * a + 0.9137 * (1 - a)
    o = bpy.data.images.new("prev", w, h, alpha=False)
    o.pixels[:] = np.concatenate([rgb, np.ones_like(a)], axis=2).ravel()
    o.filepath_raw = png.replace(".png", "-prev.png"); o.file_format = "PNG"; o.save()
    bpy.data.images.remove(im); bpy.data.images.remove(o)


