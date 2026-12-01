import BeforeAfterSlider from "./BeforeAfterSlider";

/**
 * 11-16 엔터프라이즈: OPK 도입 전 · 후 — 같은 줄에 「도입 전」(회색) → 「도입 후」(초록 체크)를 나란히.
 * 내용은 엔터프라이즈에 이미 적힌 약속(entValue) · 시스템 특징(Perfect System · 댐핑)에서만 — 새 숫자를 지어내지 않음.
 */
const ROWS = [
  { k: "발주", before: "골조, 유리, 하드웨어, 손잡이를 업체마다 따로 주문", after: "규격표에 있는 골조, 유리, 하드웨어, 손잡이를 OPK 코리아에 한 번에 주문합니다." /* (가) PH-078 */ },
  { k: "구성", before: "현장마다 맞는 레일과 문짝 조합을 직접 찾음", after: "도면과 현장 사진을 받고 약 3일 안에 조합을 제안합니다." /* (가) PH-067 */ },
  { k: "닫힘", before: "끝에서 쾅 부딪히고 반동으로 다시 열림", after: "엇갈림, 연동, 양개 동기 도어는 양방향 댐핑으로 양쪽 끝에서 천천히 멈춥니다." },
  { k: "바닥", before: "바닥 레일과 문턱이 남고 청소가 번거로움", after: "고스트 도어는 천장 레일에 매달려 바닥 레일이 없습니다. 엇갈림, 연동, 양개 동기 도어는 바닥에 작은 하부 가이드만 둡니다." /* 11-19 17 #18 (가) PH-074 */ },
  { k: "시공", before: "기사마다 시공 품질이 다름", after: "납품 때 시공을 교육합니다. OPK 마스터 교육과 평가를 거친 기사가 같은 기준으로 시공합니다." },
  { k: "영업", before: "공급사가 내 고객에게 직접 영업할까 걱정", after: "파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 직접 제안하지 않습니다. 권장 소비자가표를 드립니다." /* (가) PH-024 · PH-025 */ },
];

export default function EntBeforeAfter() {
  return (
    <section className="eba" aria-label="OPK 도입 전 / 후">
      <header className="eba-head" data-rv>
        <p className="eba-kicker">BEFORE / AFTER</p>
        <h2>OPK를 쓰기 전과 후</h2>
        <p>같은 문을 만들어도 시스템이 바뀌면 일하는 방식과 문의 움직임이 달라집니다. 사진은 연출 이미지입니다.</p>{/* 11-19 17 #17: 전 · 후가 다른 방 사진 — 같은 현장 사진을 받기 전까지 (연출 배지는 globals 숨김 규칙에 걸려 설명 글로) */}
      </header>
      {/* 11-16: 사진 비교(끌어서 전 · 후) — (가) 같은 자리 전 · 후 사진을 받기 전까지 예시 사진 */}
      <BeforeAfterSlider
        pairs={[
          { title: "거실 / 엇갈림 도어", sub: "천장 레일, 바닥은 작은 가이드", before: "/media/doors/ds/beyond-living.jpg", after: "/media/doors/ds/room-perfect-sliding.jpg", draft: true },
          { title: "방 사이 / 포켓 도어", sub: "문이 벽 안으로", before: "/media/doors/ds/beyond-study.jpg", after: "/media/doors/ds/room-pocket.jpg", draft: true },
          { title: "드레스룸 / 고스트 도어", sub: "바닥 문턱 없이", before: "/media/doors/ds/beyond-bedroom.jpg", after: "/media/doors/ds/room-hidden-hanger.jpg", draft: true },
        ]}
      />
      <div className="eba-table" data-rv>
        <div className="eba-cols" aria-hidden="true">
          <span />
          <span className="b">도입 전</span>
          <span />
          <span className="a">OPK 도입 후</span>
        </div>
        <ul>
          {ROWS.map((r, i) => (
            <li key={r.k} style={{ "--i": i } as React.CSSProperties}>
              <b className="eba-k">{r.k}</b>
              <p className="eba-b">
                <i aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg>
                </i>
                <span className="sr-only">도입 전: </span>
                {r.before}
              </p>
              <span className="eba-arrow" aria-hidden="true">
                <svg viewBox="0 0 40 16" width="28" height="12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1 8h38M32 1l7 7-7 7" /></svg>
              </span>
              <p className="eba-a">
                <i aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
                </i>
                <span className="sr-only">도입 후: </span>
                {r.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
