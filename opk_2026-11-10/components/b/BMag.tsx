/**
 * 11-16: 브랜드 이야기 — 잡지 결(USM 「Sustainability」 페이지처럼) 두 쪽.
 * 1쪽: 화면 폭 큰 문장 → 크기 · 높이가 다른 사진 두 장(비대칭), 사진 옆 세로 설명.
 * 2쪽: 오른쪽으로 들여 쓴 제목 + 긴 문단 → 엇갈린 사진 두 장(한 장은 흑백).
 * 수치는 사이트에 이미 쓰는 공식 자료만(내구 기준 +50% · 100kg 50만 회 · 움직이는 부품 교체).
 */
type Shot = { src: string; cap: string; sub: string; mono?: boolean };

function Photo({ s, className }: { s: Shot; className: string }) {
  return (
    <figure className={`bmg-ph ${className}${s.mono ? " mono" : ""}`} data-rv>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src} alt="" loading="lazy" />
      <figcaption>
        <b>{s.cap}</b>
        <span>{s.sub}</span>
      </figcaption>
    </figure>
  );
}

export default function BMag() {
  return (
    <section className="bmg" aria-label="OPK가 문을 만드는 방식">
      <div className="bmg-spread">
        <p className="bmg-statement" data-rv>
          {/* 11-16: 세 줄로 — 30년 / 기준 / 「오래 쓰는 문」 */}
          <span>보이지 않는 곳에서 30년.</span>
          <span>OPK가 문을 만들 때 지키는 기준은 하나입니다.</span>
          <span>“오래 쓰는 문”<i className="bmg-dot">.</i></span>
        </p>
        <div className="bmg-pair a">
          <Photo className="s" s={{ src: "/media/ent/sys-new-min.webp", cap: "얇은 프레임", sub: "천장 레일 / 문틀" }} />
          <Photo className="l" s={{ src: "/media/ent/sys-interior.webp", cap: "주방 칸막이", sub: "천장에 매단 연동 미닫이" }} />
        </div>
      </div>

      <div className="bmg-spread">
        <div className="bmg-text" data-rv>
          <h2>오래 쓰고, 바꿔 끼우는 부품</h2>
          <p>
            문은 하루에도 몇 번씩 여닫습니다. 그래서 OPK는 롤러와 댐퍼, 레일을 각각 만들고, 처음부터 하나의 시스템으로 맞춥니다. 업계 평균보다 50% 높은 내구 기준을 세우고, 100kg 하중으로 50만 번 여닫는 시험을 거친 부품만 내보냅니다. 오래 쓰다 닳는 것은 움직이는 부품뿐이라, 그 부품만 바꿔 끼우면 문짝은 그대로 씁니다.
          </p>
        </div>
        <div className="bmg-pair b">
          <Photo className="l" s={{ src: "/media/generated/design-studio.webp", cap: "레일 / 롤러", sub: "하나의 시스템으로" }} />
          <Photo className="s" s={{ src: "/media/ent/eu-rotary.webp", cap: "수납장", sub: "OPK Rotary", mono: true }} />
        </div>
      </div>
    </section>
  );
}
