const fs=require('fs');let p='components/c/Paths.tsx',s=fs.readFileSync(p,'utf8').replace('import PathSketch, { type PathSketchKind } from "@/components/site/PathSketch";\n','').replace(' sketch?: PathSketchKind;','').replace('className={`pth-col${c.sketch ? " pth-col-sketch" : ""}`}','className="pth-col"').replace('{c.sketch ? <PathSketch kind={c.sketch} /> : c.img && (','{c.img && (');fs.writeFileSync(p,s);p='app/(site)/page.tsx';s=fs.readFileSync(p,'utf8').replace(', sketch: "doors"','').replace(', sketch: "care"','').replace(', sketch: "visit"','');fs.writeFileSync(p,s);p='app/(site)/c.css';s=fs.readFileSync(p,'utf8');let start=s.indexOf('/* Pencil scenes replace the photographic hover backgrounds. */');if(start>=0)s=s.slice(0,start);s+=`\n/* Quiet, darker photography for the three closing navigation cards. */
.pth-bg { filter: brightness(.7) saturate(.78); }
.pth-col:focus-within .pth-bg, .pth-col:focus-within::before { opacity: 1; clip-path: inset(0); }
.pth-col:focus-within h2, .pth-col:focus-within p { color: #fff; }
.pth-col:focus-within .pth-btn { color: #fff !important; background-image: var(--pencil-pill-white) !important; border-color: #fff; }
.pth-col:focus-within .pth-btn:hover { background-color: rgba(255,255,255,.16) !important; }
`;fs.writeFileSync(p,s);
