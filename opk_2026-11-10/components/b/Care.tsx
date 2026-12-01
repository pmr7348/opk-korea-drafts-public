/**
 * 11-11: 브랜드 › 끝까지 책임 새 포맷 부품
 * CaHero  — 문에 붙는 QR 이 칸칸이 조립되며 나타나고(들어올 때 한 번), 오른쪽에 약속 한 줄
 * CaStory — 달기 전부터 달고 난 뒤까지 4단계: 왼쪽 사진이 단계마다 바뀌며 고정, 오른쪽 글이 지나감 (data-sp · data-k)
 * CaFlow  — 문제가 생기면 3단계, 화면에 들어오면 점선이 그려지며 번호가 차례로 켜짐
 * CaCert  — 보증서 한 장: 종이 카드 + 돌아가는 초록 도장
 * CaFaq   — 큰 질문 줄, 누르면 답이 펼쳐짐
 */
import { FaqItem, FaqList } from "@/design-system/custom"; // 11-26: 자주 묻는 질문 = 디자인 시스템 부품 하나
const QR_N = 21;
/** 매번 같은 무늬가 나오도록 고정 난수 + QR 세 귀퉁이 눈 */
function qrCells() {
  const cells: { x: number; y: number; d: number }[] = [];
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const eye = (x: number, y: number) => {
    for (const [ex, ey] of [[0, 0], [QR_N - 7, 0], [0, QR_N - 7]]) {
      const dx = x - ex, dy = y - ey;
      if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0;
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return 0;
    }
    return -1;
  };
  for (let y = 0; y < QR_N; y++)
    for (let x = 0; x < QR_N; x++) {
      const e = eye(x, y);
      const on = e === -1 ? rnd() > 0.52 : e === 1;
      if (on) cells.push({ x, y, d: Math.round(rnd() * 900 + (x + y) * 18) });
    }
  return cells;
}

export function CaHero({ title, desc, meta }: { title: [string, string]; desc: string; meta: { k: string; v: string }[] }) {
  const cells = qrCells();
  return (
    <section className="ca2" aria-label={title.join(" ")}>
      <div className="ca2-qr" aria-hidden="true">
        <div className="ca2-grid" style={{ ["--n" as string]: QR_N }}>
          {cells.map((c) => (
            <i key={`${c.x}-${c.y}`} style={{ gridColumn: c.x + 1, gridRow: c.y + 1, animationDelay: `${c.d}ms` }} />
          ))}
          <b className="ca2-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/opk-logo-dark.png" alt="" />
          </b>
        </div>
        <span className="ca2-scan" />
        <p className="ca2-cap">문에 붙는 QR 하나에 설치한 기사와 문 구성이 남습니다</p>
      </div>
      <div className="ca2-copy">
        <p className="b-k">WE TAKE CARE</p>
        <h1>
          <span>{title[0]}</span>
          <b>{title[1]}</b>
        </h1>
        <p className="ca2-d">{desc}</p>
        <dl>
          {meta.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CaStory({ head, items }: { head: string; items: { title: string; desc: string; img: string }[] }) {
  return (
    <section className="cst" data-sp data-steps={items.length} style={{ height: `${items.length * 70 + 60}vh` }} aria-label={head}>
      <div className="cst-stage">
        <div className="cst-pics" aria-hidden="true">
          {items.map((it, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={it.title} src={it.img} alt="" data-i={i} loading="lazy" />
          ))}
          <p className="cst-count">
            <b className="cst-cur" /> / {String(items.length).padStart(2, "0")}
          </p>
        </div>
        <div className="cst-txt">
          <p className="b-k">BEFORE / AFTER</p>
          <h2>{head}</h2>
          <ol>
            {items.map((it, i) => (
              <li key={it.title} data-i={i}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function CaFlow({ head, note, items }: { head: string; note: string; items: { title: string; desc: string }[] }) {
  return (
    <section className="cfw" aria-label={head}>
      <header data-rv>
        <p className="b-k">IF SOMETHING HAPPENS</p>
        <h2>{head}</h2>
        <p>{note}</p>
      </header>
      <ol className="cfw-list" data-rv>
        <svg className="cfw-line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 10H1000" />
        </svg>
        {items.map((it, i) => (
          <li key={it.title} style={{ ["--d" as string]: `${0.3 + i * 0.45}s` }}>
            <span className="cfw-n">{i + 1}</span>
            <h3>{it.title}</h3>
            <p>{it.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CaCert({ rows, note }: { rows: { k: string; v: string }[]; note: string }) {
  return (
    <section className="cct" aria-label="보증">
      <div className="cct-card" data-rv>
        <div className="cct-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/opk-logo-dark.png" alt="OPK" />
          <p>
            WARRANTY
            <br />
            <b>보증서</b>
          </p>
        </div>
        <dl>
          {rows.map((r) => (
            <div key={r.k}>
              <dt>{r.k}</dt>
              <dd>{r.v}</dd>
            </div>
          ))}
        </dl>
        <p className="cct-note">{note}</p>
        <div className="cct-stamp" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path id="cct-c" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
            </defs>
            <text>
              <textPath href="#cct-c" textLength="276" lengthAdjust="spacing">
                OPK / WE TAKE CARE / SINCE 1996 /{" "}
              </textPath>
            </text>
          </svg>
          <b>끝까지</b>
        </div>
      </div>
    </section>
  );
}

export function CaFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="cfq" aria-label="자주 묻는 질문">
      <header data-rv>
        <p className="b-k">FAQ</p>
        <h2>자주 묻는 질문</h2>
      </header>
      <FaqList className="cfq-list">
        {items.map((f) => (
          <FaqItem key={f.q} q={f.q} rv>
            {f.a}
          </FaqItem>
        ))}
      </FaqList>
    </section>
  );
}
