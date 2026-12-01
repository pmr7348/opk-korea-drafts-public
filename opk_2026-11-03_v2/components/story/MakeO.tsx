import { O_CX, O_CY, O_PATH } from "./opkO";

/**
 * 1장 「롤러 하나가 만들어지기까지」 — 로고 o 모양 롤러 하나가 스크롤을 따라 네 공정을 거친다.
 *  01 설계  도면 선이 그려지고 치수가 붙음
 *  02 금형  금형 두 쪽이 닫혔다 열리며 o 가 부어져 나옴
 *  03 가공  금속 빛이 돌고 깎은 결(동심원)이 생기며 돎
 *  04 검수  캘리퍼가 양쪽에서 물어 Ø112.00 을 재고 PASS
 * 프롤로그 무대(.st-pro) 안의 한 층 — 프롤로그에서 만들어진 사진 「o」 고리가 그 자리에서 도면 선으로 바뀌며 이어진다.
 * 움직임은 무대가 넘기는 --pm(0~1)으로 CSS 에서 (각 공정 --q1~--q4: 0~1). 도면은 고리와 같은 자리(--cx, --cy, --R)에 놓임.
 */
type Step = { title: string; desc: string; photo: string };
const S = 3.2; // 로고 좌표 → 600 도면 배율 (바깥 반지름 ≈ 179)
const OT = `translate(${(300 - O_CX * S).toFixed(2)} ${(300 - O_CY * S).toFixed(2)}) scale(${S})`;
const EN = ["Design", "Mold", "Machining", "Inspection"];

export default function MakeO({ steps }: { steps: Step[] }) {
  return (
    <div className="mko">
      <div className="mko-in">
        <div className="mko-side">
          <p className="st-chap-k">
            Chapter 01 <span>— Since 1996</span>
          </p>
          <h2>
            롤러 하나가{" "}
            <br />
            만들어지기까지
          </h2>
          <ol className="mko-l">
            {steps.map((s, i) => (
              <li key={s.title} style={{ ["--i" as string]: i }}>
                <span className="mko-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="mko-en">{EN[i]}</p>
                  <h3>{s.title}</h3>
                  <p className="mko-d">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mko-stage">
          <svg className="mko-svg" viewBox="0 0 600 600" role="img" aria-label="로고 o 모양 롤러가 설계, 금형, 가공, 검수를 거쳐 만들어지는 도면">
            <defs>
              <pattern id="mko-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="3" stroke="currentColor" strokeWidth=".35" />
              </pattern>
              <linearGradient id="mko-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f2f2f0" />
                <stop offset=".35" stopColor="#9a9c9b" />
                <stop offset=".55" stopColor="#e6e7e5" />
                <stop offset=".8" stopColor="#6f7271" />
                <stop offset="1" stopColor="#c9cac8" />
              </linearGradient>
              <clipPath id="mko-clip">
                <path d={O_PATH} transform={OT} />
              </clipPath>
            </defs>

            {/* 모눈 */}
            <g className="mko-grid">
              {Array.from({ length: 11 }, (_, i) => (
                <g key={i}>
                  <line x1={50 + i * 50} y1="20" x2={50 + i * 50} y2="580" />
                  <line x1="20" y1={50 + i * 50} x2="580" y2={50 + i * 50} />
                </g>
              ))}
            </g>

            {/* 02 금형 — 두 쪽이 닫혔다 열림 */}
            <g className="mko-mold mko-mold-l">
              <rect x="70" y="70" width="230" height="460" />
              <text x="86" y="96">MOLD · A</text>
            </g>
            <g className="mko-mold mko-mold-r">
              <rect x="300" y="70" width="230" height="460" />
              <text x="440" y="96">MOLD · B</text>
            </g>

            {/* 롤러 몸체 — 돌아감 */}
            <g className="mko-body">
              <g className="mko-cast">
                <path d={O_PATH} transform={OT} fill="url(#mko-hatch)" />
              </g>
              <g className="mko-metal">
                <path d={O_PATH} transform={OT} fill="url(#mko-metal)" />
                <g clipPath="url(#mko-clip)" className="mko-rings">
                  {[110, 125, 140, 155, 170].map((r, i) => (
                    <circle key={r} cx="300" cy="300" r={r} pathLength={1} style={{ ["--k" as string]: i }} />
                  ))}
                </g>
              </g>
              {/* 01 설계 — 윤곽선이 그려짐 */}
              <path className="mko-line" d={O_PATH} transform={OT} pathLength={1} vectorEffect="non-scaling-stroke" />
            </g>

            {/* 중심선 · 치수 */}
            <g className="mko-dim">
              <line className="mko-cl" x1="80" y1="300" x2="520" y2="300" pathLength={1} />
              <line className="mko-cl" x1="300" y1="80" x2="300" y2="520" pathLength={1} />
              <g className="mko-dim-a">
                <line x1="121" y1="92" x2="479" y2="92" />
                <line x1="121" y1="82" x2="121" y2="102" />
                <line x1="479" y1="82" x2="479" y2="102" />
                <text x="300" y="80" textAnchor="middle">Ø 112</text>
              </g>
              <g className="mko-dim-b">
                <line x1="199" y1="300" x2="401" y2="300" />
                <text x="300" y="290" textAnchor="middle">Ø 63</text>
              </g>
              <g className="mko-dim-c">
                <line x1="261" y1="520" x2="339" y2="520" />
                <line x1="261" y1="510" x2="261" y2="530" />
                <line x1="339" y1="510" x2="339" y2="530" />
                <text x="300" y="550" textAnchor="middle">24.4</text>
              </g>
            </g>

            {/* 04 검수 — 캘리퍼가 물고 PASS */}
            <g className="mko-cal">
              <rect className="mko-jaw mko-jaw-l" x="104" y="232" width="16" height="136" />
              <rect className="mko-jaw mko-jaw-r" x="480" y="232" width="16" height="136" />
              <g className="mko-read">
                <rect x="210" y="404" width="180" height="44" rx="4" />
                <text x="300" y="433" textAnchor="middle">Ø 112.00 mm</text>
              </g>
              <g className="mko-pass">
                <circle cx="522" cy="486" r="44" />
                <text x="522" y="492" textAnchor="middle">PASS</text>
              </g>
            </g>
          </svg>

        </div>
        {/* 실제 공정 사진 */}
        <div className="mko-photo">
          {steps.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.photo} src={s.photo} alt="" loading="lazy" decoding="async" style={{ ["--i" as string]: i }} />
          ))}
          <span>실제 공정</span>
        </div>
      </div>
    </div>
  );
}
