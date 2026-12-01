# OPK 「문 한 짝은, 네 가지로」 렌더 — 2026-11-13
# blender -b --factory-startup --python build_door.py -- <out_dir> <scale%> <samples> [only]
# 출력: assembled.png · exploded.png · x-frame.png · x-glass.png · x-hw.png · x-handle.png (같은 카메라, 투명 배경 + 그림자)
# 부품: 프레임(알루미늄 단면 · 홈) / 8mm 유리(초록빛 단면) / 움직이는 장치(상부 레일 · 롤러 캐리지 2 · 댐퍼 · 행거) / 손잡이(바 · 받침)
import bpy, sys, math, os
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(os.path.dirname(__file__), "out")
SCALE = int(argv[1]) if len(argv) > 1 else 25
SAMPLES = int(argv[2]) if len(argv) > 2 else 64
ONLY = argv[3].split(",") if len(argv) > 3 else None
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ── 재질 ──
def principled(mat):
    return next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")

def setin(b, names, v):
    for n in names:
        if n in b.inputs:
            b.inputs[n].default_value = v
            return

def mat(name, color, metal=0.0, rough=0.4, trans=0.0, ior=1.45, coat=0.0, aniso=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = principled(m)
    setin(b, ["Base Color"], (*color, 1))
    setin(b, ["Metallic"], metal)
    setin(b, ["Roughness"], rough)
    setin(b, ["Transmission Weight", "Transmission"], trans)
    setin(b, ["IOR"], ior)
    setin(b, ["Coat Weight", "Clearcoat"], coat)
    setin(b, ["Anisotropic"], aniso)
    return m

M_FRAME = mat("frame_black_anod", (0.012, 0.013, 0.013), metal=0.0, rough=0.38, coat=0.15)
M_GLASS = mat("glass_8mm", (0.86, 0.96, 0.92), trans=1.0, rough=0.0, ior=1.52)
M_ALU = mat("alu_satin", (0.42, 0.43, 0.44), metal=1.0, rough=0.36, aniso=0.5)
M_STEEL = mat("steel", (0.75, 0.76, 0.78), metal=1.0, rough=0.18)
M_WHEEL = mat("wheel_green_nylon", (0.12, 0.42, 0.05), rough=0.4, coat=0.2)
M_DARK = mat("dark_poly", (0.02, 0.02, 0.022), rough=0.45)
M_HANDLE = mat("handle_black", (0.03, 0.03, 0.03), metal=0.7, rough=0.38)
M_GREEN = mat("damper_cap", (0.30, 0.66, 0.12), rough=0.3)

# ── 도형 도우미 ──
def box(name, size, loc, m, bevel=0.0015, coll=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        bv = o.modifiers.new("bev", "BEVEL"); bv.width = bevel; bv.segments = 3; bv.limit_method = "ANGLE"
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    link(o, coll)
    return o

def cyl(name, r, depth, loc, rot, m, verts=48, bevel=0.0008, coll=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    if bevel:
        bv = o.modifiers.new("bev", "BEVEL"); bv.width = bevel; bv.segments = 2; bv.limit_method = "ANGLE"
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    link(o, coll)
    return o

def cut(target, cutter):
    md = target.modifiers.new("cut_" + cutter.name, "BOOLEAN")
    md.operation = "DIFFERENCE"; md.object = cutter; md.solver = "EXACT"
    # 불리언이 베벨보다 먼저
    target.modifiers.move(len(target.modifiers) - 1, 0)
    cutter.hide_render = True; cutter.hide_viewport = True
    bpy.context.view_layer.update()
    cutter.parent = target; cutter.matrix_parent_inverse = target.matrix_world.inverted()

colls = {}
def link(o, coll):
    if not coll: return
    for c in o.users_collection: c.objects.unlink(o)
    colls[coll].objects.link(o)

for n in ["frame", "glass", "hw", "handle", "cutters"]:
    c = bpy.data.collections.new(n); sc.collection.children.link(c); colls[n] = c

# 문 크기 (m)
W, H, D = 0.92, 2.10, 0.042      # 프레임 바깥 폭 · 높이 · 깊이
FW = 0.022                       # 프레임 정면 폭(얇은 알루미늄)
Z0 = 0.015                       # 바닥에서 띄움
ZC = Z0 + H / 2

# ① 프레임 — 바깥 상자에서 안쪽을 뚫고, 정면 가운데에 얕은 홈 · 안쪽에 유리 끼우는 턱
fr = box("frame", (W, D, H), (0, 0, ZC), M_FRAME, bevel=0.0018, coll="frame")
c1 = box("c_in", (W - 2 * FW, D + 0.02, H - 2 * FW), (0, 0, ZC), M_FRAME, bevel=0, coll="cutters"); cut(fr, c1)
for sgn in (1, -1):  # 앞뒤 면 홈(얇은 선) — 단면 느낌
    g = box("c_groove%d" % sgn, (W - FW, 0.004, H - FW), (0, sgn * (D / 2), ZC), M_FRAME, bevel=0, coll="cutters")
    g2 = box("c_groove_in%d" % sgn, (W - FW - 0.006, 0.006, H - FW - 0.006), (0, sgn * (D / 2), ZC), M_FRAME, bevel=0, coll="cutters")
    # 홈 = 띠(바깥 - 안쪽) → 두 번 깎기 대신 안쪽 상자를 바깥에서 빼서 링 모양 커터를 만든다
    md = g.modifiers.new("ring", "BOOLEAN"); md.operation = "DIFFERENCE"; md.object = g2; md.solver = "EXACT"
    g2.hide_render = True; g2.hide_viewport = True
    bpy.context.view_layer.update(); g2.parent = g; g2.matrix_parent_inverse = g.matrix_world.inverted()
    cut(fr, g)

# ② 유리 — 8mm, 프레임 홈 안까지
gl = box("glass", (W - 2 * FW + 0.016, 0.008, H - 2 * FW + 0.016), (0, 0, ZC), M_GLASS, bevel=0.0012, coll="glass")

# ③ 움직이는 장치 — 상부 레일(C 단면) + 롤러 캐리지 2 + 댐퍼 + 행거 볼트 · 브래킷
RL, RD, RH = 1.30, 0.092, 0.082
RZ = Z0 + H + 0.055 + RH / 2
rail = box("rail", (RL, RD, RH), (0.18, 0, RZ), M_ALU, bevel=0.0015, coll="hw")
cav = box("c_cav", (RL + 0.02, RD - 0.008, RH - 0.008), (0.18, 0, RZ - 0.002), M_ALU, bevel=0, coll="cutters"); cut(rail, cav)
slot = box("c_slot", (RL + 0.02, 0.026, 0.03), (0.18, 0, RZ - RH / 2), M_ALU, bevel=0, coll="cutters"); cut(rail, slot)
# 끝마개
for sx in (-1, 1):
    box("rail_cap%d" % sx, (0.006, RD + 0.002, RH + 0.002), (0.18 + sx * (RL / 2 + 0.003), 0, RZ), M_DARK, bevel=0.001, coll="hw")

K = 1.5  # 장치가 너무 작아 보여 실제보다 1.5배 (설명용 분해도)
def carriage(x):
    cz = RZ - 0.004
    box("car_body_%.2f" % x, (0.10 * K, 0.026 * K, 0.022 * K), (x, 0, cz), M_STEEL, bevel=0.002, coll="hw")
    for dx in (-0.034 * K, 0.034 * K):
        for dy in (-0.019 * K, 0.019 * K):
            cyl("wheel", 0.0145 * K, 0.011 * K, (x + dx, dy, cz + 0.004 * K), (math.pi / 2, 0, 0), M_WHEEL, bevel=0.0015, coll="hw")
            cyl("hub", 0.006 * K, 0.0125 * K, (x + dx, dy, cz + 0.004 * K), (math.pi / 2, 0, 0), M_STEEL, coll="hw")
    # 행거 볼트 → 문 위 브래킷
    top = Z0 + H
    cyl("bolt", 0.005, cz - top, (x, 0, (cz + top) / 2), (0, 0, 0), M_STEEL, coll="hw")
    cyl("nut", 0.009, 0.007, (x, 0, top + 0.016), (0, 0, 0), M_STEEL, verts=6, coll="hw")
    box("bracket", (0.09, 0.03, 0.008), (x, 0, top + 0.004), M_STEEL, bevel=0.0015, coll="hw")

carriage(-0.30); carriage(0.30)
# 댐퍼 — 실린더 몸통 + 피스톤 로드 + 초록 끝마개 (레일 안 가운데)
dz = RZ + 0.006
cyl("damper_body", 0.0095 * K, 0.24, (0.62, 0, dz), (0, math.pi / 2, 0), M_ALU, coll="hw")
cyl("damper_rod", 0.0032, 0.09, (0.62 - 0.165, 0, dz), (0, math.pi / 2, 0), M_STEEL, coll="hw")
cyl("damper_cap", 0.0105 * K, 0.018, (0.62 + 0.129, 0, dz), (0, math.pi / 2, 0), M_GREEN, coll="hw")
box("damper_catch", (0.03, 0.02, 0.012), (0.62 - 0.22, 0, dz - 0.004), M_GREEN, bevel=0.002, coll="hw")

# ④ 손잡이 — 원형 바 + 받침 2 + 로제트
HX, HY = -(W / 2 - 0.085), D / 2
HL, HR, ST = 0.80, 0.0125, 0.055
hz = ZC + 0.05
cyl("handle_bar", HR, HL, (HX, HY + ST, hz), (0, 0, 0), M_HANDLE, bevel=0.003, coll="handle")
for dz2 in (-HL / 2 + 0.07, HL / 2 - 0.07):
    cyl("standoff", 0.007, ST, (HX, HY + ST / 2, hz + dz2), (math.pi / 2, 0, 0), M_HANDLE, coll="handle")
    cyl("rosette", 0.013, 0.004, (HX, HY + 0.002, hz + dz2), (math.pi / 2, 0, 0), M_HANDLE, bevel=0.0012, coll="handle")

# ── 벌어진 배치 ──
EXPL = {
    "frame": Vector((0.0, 0.0, 0.0)),
    "glass": Vector((0.26, -0.52, 0.06)),
    "hw": Vector((0.0, 0.0, 0.26)),
    "handle": Vector((-0.22, 0.58, 0.0)),
}
def set_explode(on):
    for n, v in EXPL.items():
        for o in colls[n].objects:
            if "_base" not in o:
                o["_base"] = list(o.location)
            extra = Vector((0, 0, 0.13)) if (on and o.name.startswith("rail")) else Vector()
            o.location = Vector(o["_base"]) + (v if on else Vector()) + extra

# ── 바닥(그림자만) · 조명 · 카메라 ──
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, 0))
floor = bpy.context.active_object; floor.name = "shadow_catcher"; floor.is_shadow_catcher = True

def area(name, loc, rot, size, power, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, "AREA"); l.shape = "RECTANGLE"; l.size = size[0]; l.size_y = size[1]; l.energy = power; l.color = color
    o = bpy.data.objects.new(name, l); o.location = loc; o.rotation_euler = rot; sc.collection.objects.link(o)
    return o

def aim(o, target):
    d = Vector(target) - o.location
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

k = area("key", (-3.2, 3.4, 4.6), (0, 0, 0), (6.0, 6.0), 1500); aim(k, (0, 0, 1.1))
f = area("fill", (4.2, 2.4, 2.2), (0, 0, 0), (3.0, 3.0), 450, (0.97, 0.99, 1.0)); aim(f, (0, 0, 1.1))
r = area("rim", (1.5, -4.0, 3.8), (0, 0, 0), (2.0, 3.0), 900); aim(r, (0, 0, 1.4))
t = area("top", (0, 0.8, 5.5), (0, 0, 0), (3.0, 1.2), 350); aim(t, (0, 0, 2.2))

w = bpy.data.worlds.new("studio"); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
hdr = os.path.join(os.path.dirname(__file__), "..", "hdri", "kloofendal_48d_partly_cloudy_puresky_2k.hdr")
if False and os.path.exists(hdr):
    env = w.node_tree.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(hdr)
    w.node_tree.links.new(env.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.18
else:
    bg.inputs["Color"].default_value = (0.85, 0.86, 0.86, 1); bg.inputs["Strength"].default_value = 0.35

cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 64
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
cam.location = (3.7, 4.9, 2.55); aim(cam, (0.0, 0.0, 1.42))

# ── 렌더 설정 ──
sc.render.engine = "CYCLES"
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"; prefs.get_devices()
    for dv in prefs.devices: dv.use = True
    sc.cycles.device = "GPU"
except Exception as e:
    print("GPU fallback", e)
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 16; sc.cycles.transmission_bounces = 16; sc.cycles.glossy_bounces = 8
sc.render.film_transparent = True
sc.cycles.film_transparent_glass = True
sc.render.resolution_x = 1400 * 3 // 2; sc.render.resolution_y = 1600 * 3 // 2
sc.render.resolution_percentage = SCALE
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX"
sc.view_settings.exposure = -0.9
try: sc.view_settings.look = "AgX - Medium High Contrast"
except Exception: pass

def show_only(keep, holdout_others=True, shadows=True):
    for n in ["frame", "glass", "hw", "handle"]:
        for o in colls[n].objects:
            o.hide_render = False
            o.is_holdout = holdout_others and n not in keep
    floor.hide_render = not shadows

def render(name):
    if ONLY and name not in ONLY: return
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("RENDERED", name)

set_explode(False); show_only(["frame", "glass", "hw", "handle"]); render("assembled")
set_explode(True); show_only(["frame", "glass", "hw", "handle"]); render("exploded")
for n in ["frame", "glass", "hw", "handle"]:
    show_only([n], holdout_others=True, shadows=False); render("x-" + n)

set_explode(True); show_only(["frame", "glass", "hw", "handle"])
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(__file__), "opk-door-system.blend"))
print("DONE")
