/**
 * 11-16: 프롤로그 — opk_2026-11-03_v2 홈 첫 무대(ScrollStage .st-pro)에서 가져옴.
 * 화면 가득한 사진이 스크롤에 따라 오른쪽의 로고 「o」 고리(열쇠구멍 모양)로 줄어들고, 고리 가운데 「1996 since」,
 * 왼쪽 선언문이 낱말마다 칠해지고 마지막에 「Open slowly. Close softly.」.
 * 원본의 첫 제목(「한 번 달면, 더는 신경 쓰지 않는 문」)은 홈 맨 위 슬라이드와 겹쳐 뺌. 1장(MakeO 도면)은 가져오지 않음.
 * --p 는 ScrollVars([data-sp])가 넣음.
 * 11-16: hero — 홈 첫 화면(RHero)을 따로 두지 않고, 프롤로그 첫 장면에 첫 화면 문구를 얹음. 스크롤을 내리자마자 사진이 고리로 줄어듦.
 */
// 11-19: 바로 위 첫 화면 lead(1996 · 부품)를 되풀이하지 않게 — 움직임과 그 이유만
// 11-19 홈 디테일 검수 #7: 바로 위 제목(끝에서 천천히 멈추는 문)을 되풀이하지 않게 — OPK 가 만드는 것(바퀴 · 레일)
const MANIFESTO = "문짝은 바퀴에 실려 레일을 따라 움직여요. OPK는 그 바퀴와 레일을 직접 설계하고 만들어요.".split(" ");

export type PrologueHero = { eyebrow?: string; title: string[]; lead?: string[] };

export default function RPrologue({ img = "/media/home/space.jpg", hero }: { img?: string; hero?: PrologueHero }) {
  return (
    <section className={`rpr${hero ? " rpr-first" : ""}`} data-sp {...(hero ? { "data-hero": "" } : {})} aria-label={hero ? "OPK 소개" : "프롤로그"}>
      <div className="rpr-pin">
        <div className="rpr-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="거실 입구에 단 3짝 슬라이딩 도어 (AI 연출 이미지)" {...(hero ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />
        </div>
        {hero && (
          <div className="rpr-hero">
            {hero.eyebrow && <p className="rpr-hero-k">{hero.eyebrow}</p>}
            <h1>
              {hero.title.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </h1>
            {hero.lead && (
              <p className="rpr-hero-lead">
                {hero.lead.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </p>
            )}
          </div>
        )}
        <p className="rpr-hole" aria-hidden="true">
          <b>1996</b>
          <span>since</span>
        </p>
        <div className="rpr-man">
          <p className="rpr-k">Prologue</p>
          <p className="rpr-words" style={{ ["--n" as string]: MANIFESTO.length }}>
            {MANIFESTO.map((w, i) => (
              <span key={i} style={{ ["--i" as string]: i }}>
                {w}{" "}
              </span>
            ))}
          </p>
          <p className="rpr-en">Open slowly. Close softly.</p>
        </div>
      </div>
    </section>
  );
}
