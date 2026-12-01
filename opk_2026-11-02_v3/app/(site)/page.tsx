import Link from "next/link";
import { Inter_Tight } from "next/font/google";
import { showroom } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import ShellLogo from "@/components/shell/ShellLogo";
import ShellMenu from "@/components/shell/ShellMenu";
import LangSwitch from "@/components/shell/LangSwitch";
import RailFx from "@/components/rail/RailFx";
import RailRing from "@/components/rail/RailRing";
import RailJourney from "@/components/rail/RailJourney";
import { DOORS } from "@/components/site/doorList";
import "./home-rail.css";

/**
 * 홈 「원 레일」(시안 19).
 *  검은 공간 · 좁은 고딕(Inter Tight / Pretendard 자간 좁게) · 모노 라벨(JetBrains Mono)
 * 구간: 첫 화면(보이는 곳은 단정하게. 보이지 않는 곳은 정밀하게.) → 철학 선언문(스크롤 따라 한 글자씩 밝아짐)
 *  → 큰 낱말 흐름(SMOOTH + PRECISE + QUIET, 끝에서 가로 띠가 쓸며 밝은 화면으로 — 그 끝 화면이 맺음말 · 상담 · 쇼룸 · 메뉴, 여기서 끝)
 * 연출은 RailFx, 모양은 home-rail.css.
 */
const tight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-it", display: "swap" });

/** 선언문 — [글, 강조] */
const STATEMENT: [string, boolean][] = [
  ["부드러움이", true],
  ["문을 정합니다.", false],
  ["미끄러지고, 멈추고, 닫히는", false],
  ["그 짧은 순간을 위해", false],
  ["OPK는 보이지 않는 곳까지", false],
  ["만듭니다.", true],
];
const MARQUEE = ["SMOOTH", "PRECISE", "QUIET"];
/** ① 시스템 네 칸 */
const SYSTEM = [
  { t: "치수가 먼저", d: "천장 높이와 벽 사이 폭을 실측하고 나서야 문을 그립니다." },
  { t: "부품이 기초", d: "레일 · 롤러 · 댐퍼를 금형부터 직접 만듭니다." },
  { t: "디테일이 기준", d: "이음새 · 틈 · 맞춤은 설치 전에 정해 둡니다." },
  { t: "조용함이 결과", d: "무거운 유리문이 손끝 하나로, 소리 없이 멈춥니다." },
];
/** ② 열고 들어가는 문 넷 */
const JOURNEY_DOORS = ["perfect-sliding", "pocket", "hidden-hanger", "pivot"]
  .map((slug) => DOORS.find((d) => d.slug === slug))
  .filter((d): d is (typeof DOORS)[number] => !!d)
  .map((d) => ({ name: d.name, lead: d.lead, kw: d.kw.split("*").join(""), img: thumb(d.wide) }));
/** ⑤ 클로즈업에서 물러나며 — 동사 넷 */
const STEPS = [
  { v: "재고,", img: thumb("/media/generated/precision-detail.webp") },
  { v: "깎고,", img: thumb("/media/generated/mold-tooling.webp") },
  { v: "밀어 보고,", img: thumb("/media/generated/quality-inspection.webp") },
  { v: "닫아 봅니다.", img: thumb("/media/home/space.jpg") },
];
/** 고리에 도는 사진 — 공간에 단 문 */
const RING = ["/media/home/space.jpg", "/media/doors/hidden-hanger-2.jpg", "/media/doors/pocket-3.jpg", "/media/doors/perfect-sliding-3.jpg", "/media/doors/bi-parting-sliding-3.jpg", "/media/home/signature.jpg", "/media/doors/pivot-3.jpg", "/media/doors/swing-3.jpg", "/media/home/custom.jpg", "/media/doors/two-panel-sliding-3.jpg", "/media/doors/pocket-2.jpg", "/media/doors/perfect-sliding-2.jpg", "/media/doors/hidden-hanger-1.jpg", "/media/doors/bi-parting-sliding-2.jpg"].map(thumb);

/** 글자마다 나눔(낱말은 붙여 둠) — 스크롤 따라 한 글자씩 밝아짐(--p, RailFx) */
function Reveal({ parts }: { parts: [string, boolean][] }) {
  let c = 0;
  const label = parts.map((p) => p[0]).join(" ");
  const total = label.replace(/\s/g, "").length;
  return (
    <p className="rl-rv" data-rl-rv aria-label={label} style={{ ["--n" as string]: total }}>
      {parts.map(([seg, em], si) => (
        <span key={si} className={em ? "em" : undefined} aria-hidden="true">
          {seg.split(" ").map((w, wi) => (
            <span key={wi}>
              <span className="w">
                {w.split("").map((ch) => (
                  <i key={c} style={{ ["--c" as string]: c++ }}>
                    {ch}
                  </i>
                ))}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}

export default function Home() {
  return (
    <div className={`rl ${tight.variable}`}>
      {/* 위 막대 — 바탕(어둠 · 밝음)에 따라 글자색이 바뀜(.lt, RailFx) */}
      <header className="rl-head">
        <Link href="/" className="rl-logo" aria-label="OPK Korea 홈">
          <ShellLogo />
        </Link>
        <div className="rl-head-r">
          <LangSwitch className="rl-lang" />
          <Link href="/showroom/consult" className="rl-talk">
            상담 신청
          </Link>
          <ShellMenu />
        </div>
      </header>

      {/* 첫 화면 — 가상의 기둥을 감고 올라가는 레일 위로 공간 사진 행렬이 달려 올라감(RailRing), 큰 글자 DOORS IN / MOTION */}
      <section className="rl-ring" id="works" data-rl-ring data-rl-theme="light">
        <div className="rl-ring-st">
          <p className="rl-ring-big" aria-hidden="true">
            <span>DOORS IN</span>
            <span>MOTION</span>
          </p>
          <RailRing images={RING} />
          <p className="rl-lab rl-ring-k">WORKS IN SPACE</p>
          <p className="rl-ring-c">
            ONE RAIL,
            <br />
            IN EVERY SPACE.
          </p>
          <Link href="/doors" className="rl-link rl-ring-l">
            VIEW ALL DOORS <span aria-hidden="true">→</span>
          </Link>
          <h1 className="rl-ring-d">
            보이는 곳은 단정하게.
            <br />
            보이지 않는 곳은 정밀하게.
          </h1>
        </div>
      </section>


      {/* 철학 — 선언문 */}
      <section className="rl-state" id="philosophy" data-rl-theme="dark">
        <p className="rl-lab">PHILOSOPHY</p>
        <Reveal parts={STATEMENT} />
        <div className="rl-rule" aria-hidden="true">
          <i />
          <b>×</b>
        </div>
        <div className="rl-state-b">
          <p className="rl-mono-l">
            NEAT WHERE IT SHOWS.
            <br />
            PRECISE WHERE IT HIDES.
            <br />
            QUIET WHEN IT CLOSES.
          </p>
          <div>
            <p>보는 사람은 디자인을 기억하고, 쓰는 사람은 움직임을 기억합니다. OPK는 둘 다 남기려고, 한 번 더 재고 한 번 더 밀어 봅니다.</p>
            <Link href="/brand" className="rl-link">
              MORE ABOUT OPK <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ① 레일 위를 구르는 바퀴(시스템) → ② 유리문을 열고 들어가는 공간 → ⑤ 클로즈업에서 물러나는 우리의 방식 */}
      <RailJourney sys={SYSTEM} doors={JOURNEY_DOORS} steps={STEPS} />

      {/* 큰 낱말 흐름 → 가로 띠가 쓸며 밝은 화면으로 */}
      <section className="rl-mq" data-rl-mq data-rl-theme="dark">
        <div className="rl-mq-st">
          <p className="rl-mono-l rl-mq-k">
            FOCUSED ON MOTION.
            <br />
            MEASURED TO THE MILLIMETRE.
          </p>
          <div className="rl-mq-row" aria-hidden="true">
            {[0, 1, 2].map((r) =>
              MARQUEE.map((w) => (
                <span key={`${r}-${w}`}>
                  {w}
                  <i>+</i>
                </span>
              )),
            )}
          </div>
          <div className="rl-wipe" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
          {/* 띠가 다 차오른 밝은 끝 화면 — 맺음말 · 상담 · 쇼룸 · 메뉴(--w로 나타남) */}
          <div className="rl-mq-end">
            <p className="rl-mq-c">✦ 좋은 문은 한 겹, 한 겹 알게 됩니다.</p>
            <h2 className="rl-mq-h">
              설명보다,
              <br />
              한 번 열어 보는 게 빠릅니다.
            </h2>
            <div className="rl-mq-cta">
              <Link href="/showroom/consult" className="rl-mq-b">
                <span>LET&apos;S OPEN</span>
                쇼룸 방문 · 상담 신청 <i aria-hidden="true">→</i>
              </Link>
              <Link href="/doors" className="rl-link">
                VIEW ALL DOORS <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="rl-mq-foot">
              <p>
                <b>SHOWROOM</b>
                {showroom.name} · {showroom.address}
                <br />
                {showroom.status} · {showroom.hours}
              </p>
              <nav aria-label="전체 메뉴">
                {[
                  { t: "문 방식", h: "/doors" },
                  { t: "OPK 이야기", h: "/brand" },
                  { t: "회사", h: "/brand/company" },
                  { t: "끝까지 책임", h: "/brand/care" },
                  { t: "파주 쇼룸", h: "/showroom" },
                  { t: "기업 · 파트너", h: "/enterprise" },
                ].map((n) => (
                  <Link key={n.h} href={n.h}>
                    {n.t}
                  </Link>
                ))}
              </nav>
              <p className="r">
                © 2026 (주)오피케이코리아 · <Link href="/privacy">개인정보처리방침</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <RailFx />
    </div>
  );
}
