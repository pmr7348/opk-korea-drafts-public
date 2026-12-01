# 스크롤이 멈추는 자리용 4K 정지 이미지 — blender -b _assets/opk-render.blend -P _assets/render_stills_4k.py
# 프레임 번호는 시퀀스(public/models/opk/seq, 301장)와 같다: 장 시작 자리(0, 60, 120, 180, 240, 300) + 문이 열리는 중간(90, 270)
import bpy, os

FRAMES = [0, 60, 90, 120, 180, 240, 270, 300]
OUT = os.path.join(os.path.dirname(bpy.data.filepath), "..", "public", "models", "opk", "seq4k")
os.makedirs(OUT, exist_ok=True)

scene = bpy.context.scene
scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = 3840, 2160, 100
scene.cycles.samples = 256
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPTIX'
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 85
for f in FRAMES:
    path = os.path.join(OUT, "k_%04d.webp" % f)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        continue
    scene.frame_set(f)
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("still", f, "done", flush=True)
