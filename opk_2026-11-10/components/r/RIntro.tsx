
/**
 * 브랜드 첫인사 (일광 THE S 「특별함으로 유일함으로」 참고)
 * 왼쪽 좁고 긴 세로 사진(흑백 → 천천히 바뀜) · 가운데 짧은 두 줄 + 영문 표지 + 한 줄 · 오른쪽에 손글씨 서명이 왼쪽부터 써진다.
 * 서명은 연필 손그림 컨셉과 같은 결 — 화면에 들어오면 한 번 (data-rv → .in)
 */
export default function RIntro({ photos, lines, mark, sub, signature, slot, className }: { photos: string[]; lines: string[]; mark: [string, string]; sub: [string, string]; signature: string; slot?: boolean; className?: string }) {
  // slot: 첫 화면(RHero) 안에 들어갈 때 — 사진 자리는 비워 두고(첫 화면 사진이 줄어들어 이 자리에 앉는다), 등장(.in)은 RHero가 붙인다
  return (
    <section className={`ri${className ? " " + className : ""}`} data-rv={slot ? undefined : true} aria-label="OPK 소개">
      <div className={`ri-photo${slot ? " ri-slot" : ""}`} aria-hidden="true">
        {!slot && photos.map((p, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p} src={p} alt="" loading="lazy" style={{ animationDelay: `${k * 6 - photos.length * 6}s`, animationDuration: `${photos.length * 6}s` }} />
        ))}
      </div>
      <div className="ri-text">
        <p className="ri-lines">
          {lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <p className="ri-mark">
          {mark[0] && <small>{mark[0]}</small>}
          {mark[1] === "OPK" ? (
            <b className="ri-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/opk-logo-dark.png" alt="OPK" />
            </b>
          ) : (
            <b>{mark[1]}</b>
          )}
        </p>
        <h2>{sub[0]}</h2>
        <p className="ri-sub">{sub[1]}</p>
      </div>
      {/* 11-10: 손글씨 서명 대신 — 넓게 벌어진 글자 사이가 문이 닫히듯 부드럽게 좁혀지고, 끝에 로고 초록 점이 맺힌다 */}
      <p className="ri-sign" aria-hidden="true">
        <span className="ri-close">{signature}</span>
        <i className="ri-dot" />
      </p>
    </section>
  );
}
