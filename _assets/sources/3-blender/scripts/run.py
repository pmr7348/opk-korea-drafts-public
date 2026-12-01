# blender -b --factory-startup --python run.py -- <장면 1,2,3,4,5> <samples> <card|icon>
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
scenes = [int(x) for x in (argv[0] if argv else "1,2,3,4,5").split(",")]
samples = int(argv[1]) if len(argv) > 1 else 64
mode = argv[2] if len(argv) > 2 else "card"
__file__ = os.path.join(here, "build_type.py")
exec(open(__file__, encoding="utf-8").read())
for n in scenes:
    out = os.path.join(here, f"type-{n}-{mode}.png").replace("\\", "/")
    build(n, out, samples, mode)
    if mode == "card":
        preview(out)
    print("RENDERED", out)
