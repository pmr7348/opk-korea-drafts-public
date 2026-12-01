const fs=require('fs');let p='components/site/DoorSketch.tsx',s=fs.readFileSync(p,'utf8');
s=s.replace('/** Shared architectural elevation: one scale, baseline and line weight for all eight systems. */',`// Deterministic pencil strokes: small irregularities and a lighter second pass.
function pencilLine(x1: number, y1: number, x2: number, y2: number, seed = 0) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(3, Math.ceil(length / 24));
  const nx = -(y2 - y1) / length, ny = (x2 - x1) / length;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const wobble = Math.sin(i * 2.7 + seed) * .75 + Math.cos(i * 1.4 + seed) * .35;
    return \`\${i === 0 ? "M" : "L"}\${(x1 + (x2 - x1) * t + nx * wobble).toFixed(2)} \${(y1 + (y2 - y1) * t + ny * wobble).toFixed(2)}\`;
  }).join(" ");
}
function pencilFrame(x: number, y: number, w: number, h: number, seed: number) {
  return [pencilLine(x - 1, y, x + w + 2, y, seed), pencilLine(x + w, y - 2, x + w, y + h + 2, seed + 1), pencilLine(x + w + 1, y + h, x - 2, y + h, seed + 2), pencilLine(x, y + h + 2, x, y - 2, seed + 3)].join(" ");
}
/** Hand-drawn elevations with shared proportions and static opening cues. */`);
s=s.replace('<rect className="ds-glass" x={x} y="88" width={width} height="220" />',`<path className="ds-pencil-under" d={pencilFrame(x + 1.2, 88.8, width - .5, 219, x + 8)} />
      <path className="ds-glass" d={pencilFrame(x, 88, width, 220, x)} />
      <g className="ds-pencil-shade">
        {[0, 1, 2, 3, 4].map(n => <path key={n} d={pencilLine(x + 5 + n * 3, 116 + n * 4, x + Math.min(width - 10, 31) + n, 100 + n * 4, n + x)} />)}
      </g>`);
s=s.replace('<path className="ds-handle" d={`M${x + width - 10} 191v25`} />','<path className="ds-handle" d={pencilLine(x + width - 10, 191, x + width - 10, 216, x)} />');
s=s.replace('<path d={`M${x1} ${y}H${x2}m${x2 > x1 ? -6 : 6} -4l${x2 > x1 ? 6 : -6} 4l${x2 > x1 ? -6 : 6} 4`} />','<path d={`${pencilLine(x1, y, x2, y, x1)} M${x2 + (x2 > x1 ? -6 : 6)} ${y - 4}L${x2} ${y}L${x2 + (x2 > x1 ? -6 : 6)} ${y + 4}`} />');
s=s.replace('<defs>',`<defs>
        <filter id={\`pencil-\${id}\`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".055 .32" numOctaves="2" seed="9" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale=".85" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={\`paper-\${id}\`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="linear" slope=".075" /></feComponentTransfer>
        </filter>`);
s=s.replace('<g className="ds-drawing"','<rect width="400" height="400" filter={`url(#paper-${id})`} opacity=".55" />\n      <g filter={`url(#pencil-${id})`} className="ds-drawing"');
s=s.replace('<path className="ds-wall" d="M42 307V73h316v234M71 307V82h258v225" />','<path className="ds-wall" d={[pencilLine(42, 307, 42, 73, 4), pencilLine(42, 73, 358, 73, 7), pencilLine(358, 73, 358, 307, 2), pencilLine(71, 307, 71, 82, 8), pencilLine(71, 82, 329, 82, 3), pencilLine(329, 82, 329, 307, 9)].join(" ")} />');
s=s.replace('<path className="ds-floor" d="M42 310H358" />','<path className="ds-floor" d={pencilLine(38, 310, 361, 310, 6)} />');
s=s.replace(/      <text className="ds-footer"[^\n]+\n/,'');fs.writeFileSync(p,s);
p='app/globals.css';s=fs.readFileSync(p,'utf8');let start=s.indexOf('/* Door systems: consistent architectural elevations, animated on intent. */');s=s.slice(0,start)+`/* Static pencil elevations, warm paper and repeated graphite strokes. */
.sbx-cards figure.door-sketch-card, .dl-grid figure.door-sketch-card { background: #f5f2eb; }
.door-sketch { display: block; width: 100%; height: 100%; color: #57534b; overflow: hidden; }
.ds-drawing { stroke-width: 1.05; }
.ds-drawing path, .ds-drawing rect, .ds-drawing circle { vector-effect: non-scaling-stroke; }
.ds-guide { stroke-width: .55; opacity: .21; }
.ds-wall { stroke-width: .8; opacity: .5; }
.ds-floor { stroke-width: .8; opacity: .57; }
.ds-track { stroke-width: .7; opacity: .6; }
.ds-glass { fill: none; stroke-width: 1.05; opacity: .88; }
.ds-pencil-under { stroke-width: .65; opacity: .24; }
.ds-pencil-shade { stroke-width: .6; opacity: .18; }
.ds-glint { stroke-width: .55; opacity: .18; }
.ds-handle { stroke-width: 1.7; opacity: .8; }
.ds-arrow { opacity: .58; stroke-width: .85; }
.ds-axis, .ds-hidden-rail { stroke-dasharray: 3 5; stroke-width: .7; opacity: .45; }
.ds-pocket-ghost { stroke-dasharray: 4 5; opacity: .2; }
.ds-pocket-edge { stroke-width: 1.6; opacity: .8; }
.ds-rotate-pivot { transform-origin: 200px 198px; transform: scaleX(.86) skewY(-3deg); }
.ds-rotate-swing { transform-origin: 101px 198px; transform: scaleX(.88) skewY(-4deg); }
.ds-fold-left { transform-origin: 75px 198px; transform: scaleX(.82); }
.ds-fold-right { transform-origin: 325px 198px; transform: scaleX(.82); }
`;fs.writeFileSync(p,s);
