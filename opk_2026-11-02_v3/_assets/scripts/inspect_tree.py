import bpy, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
src = sys.argv[sys.argv.index("--") + 1]
bpy.ops.import_scene.gltf(filepath=src)
for o in bpy.data.objects:
    if o.type == "MESH":
        print("MESH", o.name, "faces", len(o.data.polygons), "mats", [m.name for m in o.data.materials], "dims", tuple(round(d, 2) for d in o.dimensions))
    else:
        print(o.type, o.name)
