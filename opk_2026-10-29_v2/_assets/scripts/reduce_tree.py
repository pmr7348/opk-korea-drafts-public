# Poly Haven tree_small_02(약 200만 면)를 웹용 가로수로 줄인다 → public/models/opk/street_tree.glb
# 실행: blender -b -P _assets/scripts/reduce_tree.py -- <입력 .gltf> <출력 .glb>
import bpy, bmesh, sys, random
args = sys.argv[sys.argv.index("--") + 1:]
src, dst = args[0], args[1]
KEEP_LEAVES = 0.07   # 잎 덩어리 중 남길 비율
LEAF_GROW = 2.1      # 남긴 잎을 키워서 수관 밀도 유지
WOOD_RATIO = {"trunk": 0.06, "branches": 0.03}  # 줄기 · 가지 줄이는 비율
LEAF_RATIO = 0.12    # 남긴 잎 자체의 면도 줄임

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
ob = next(o for o in bpy.data.objects if o.type == "MESH")
bpy.context.view_layer.objects.active = ob
ob.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.separate(type="MATERIAL")
bpy.ops.object.mode_set(mode="OBJECT")
random.seed(7)
for o in [o for o in bpy.data.objects if o.type == "MESH"]:
    mat = o.data.materials[0].name if o.data.materials else ""
    before = len(o.data.polygons)
    if "leaves" in mat:
        bm = bmesh.new(); bm.from_mesh(o.data)
        bm.faces.ensure_lookup_table()
        # 잎 하나 = 이어진 면 덩어리
        seen, islands = set(), []
        for f in bm.faces:
            if f.index in seen: continue
            stack, isl = [f], []
            seen.add(f.index)
            while stack:
                cur = stack.pop(); isl.append(cur)
                for e in cur.edges:
                    for nf in e.link_faces:
                        if nf.index not in seen:
                            seen.add(nf.index); stack.append(nf)
            islands.append(isl)
        kill, keep = [], []
        for isl in islands:
            (keep if random.random() < KEEP_LEAVES else kill).append(isl)
        for isl in keep:
            vs = {v for f in isl for v in f.verts}
            c = sum((v.co for v in vs), vs.__iter__().__next__().co * 0) / len(vs)
            for v in vs: v.co = c + (v.co - c) * LEAF_GROW
        bmesh.ops.delete(bm, geom=[f for isl in kill for f in isl], context="FACES")
        loose = [v for v in bm.verts if not v.link_faces]
        bmesh.ops.delete(bm, geom=loose, context="VERTS")
        bm.to_mesh(o.data); bm.free()
        print("leaves islands", len(islands), "kept", len(keep))
        m = o.modifiers.new("dec", "DECIMATE"); m.ratio = LEAF_RATIO
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier="dec")
    else:
        m = o.modifiers.new("dec", "DECIMATE"); m.ratio = next(v for k, v in WOOD_RATIO.items() if k in mat)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier="dec")
    print(o.name, mat, before, "->", len(o.data.polygons))
# 노멀 · ARM 텍스처는 떼고 색(diff)만 — 멀리서 보는 창밖 나무라 충분, 용량 절약
for m in bpy.data.materials:
    if not m.use_nodes: continue
    bsdf = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not bsdf: continue
    for name in ("Normal", "Metallic", "Roughness"):
        for l in list(bsdf.inputs[name].links): m.node_tree.links.remove(l)
    bsdf.inputs["Roughness"].default_value = 0.85
    bsdf.inputs["Metallic"].default_value = 0.0
bpy.ops.export_scene.gltf(filepath=dst, export_format="GLB", export_image_format="JPEG", export_jpeg_quality=80, export_apply=True, export_draco_mesh_compression_enable=False)
print("saved", dst)
