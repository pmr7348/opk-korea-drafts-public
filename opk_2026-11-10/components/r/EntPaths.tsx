import Link from "next/link";
import { consultTerms, entPartners, entProcess } from "@/content/site";
import DoorMotion from "@/components/site/DoorMotion";
import { MOTION } from "@/content/motion";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/** 11-18 dasom-v2: gak EntPlus.tsx 의 「어떤 파트너이신가요?」(EntPaths)만 떼어 옴 — 엔터프라이즈 첫 화면 다음. 스타일 app/(site)/ent-paths.css
 * 사진: Codex 생성(_assets/sources/image-codex/ent2 · 예전 generated/ent-*) · OPK 공식 사이트 실사(media/ent)
 */
const G = "/media/generated";
// 11-23: 유형 5가지 실사 사진 → 3D 그림(파트너 「세 가지 기준」과 같은 결, 문의서 유형 아이콘과 같은 물체). 되돌리려면 img3d 대신 img
const T3 = (n: number) => `/media/partners/pp-type-${n}.webp?v=1123`;
const Q = (t: string) => `/enterprise/contact?type=${encodeURIComponent(t)}`; // 11-19: 파트너 페이지 카드 → 그 유형 문의서

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

/* ① 어떤 파트너이신가요? — 5유형 입구 */
// 11-19: type = PARTNER_TYPES 그대로 (문의서에서 같은 유형이 골라지게). who · get = entPartners. 최소 주문 줄은 get 목록 맨 아래에 (가) PH-020
const PATHS = [
  { key: "brand", en: "Brand Partner", title: "문 브랜드", who: entPartners[0].who, get: [...entPartners[0].get, "최소 주문: 연 300세트"], img: `${G}/ent-kit.webp`, img3d: T3(1), href: "/enterprise/partners", go: "파트너 조건 보기", type: "문 브랜드" },
  { key: "factory", en: "Door Factory", title: "문 제작 공장", who: entPartners[1].who, get: [...entPartners[1].get, "최소 주문: 월 50세트"], img: `${G}/ent-sample-fg.webp`, img3d: T3(2), href: "/enterprise/system#combo", go: "조합 규격표 보기", type: "문 제작 공장" },
  { key: "builder", en: "Builder / Architect", title: "건설 / 설계", who: entPartners[2].who, get: [...entPartners[2].get, "최소 주문: 현장 물량별 협의"], img: `${G}/ent-builder.webp`, img3d: T3(3), href: "/enterprise/system#specs", go: "방식별 규격 보기", type: "건설 / 설계" },
  { key: "hardware", en: "Hardware Buyer", title: "하드웨어 구매", who: entPartners[3].who, get: [...entPartners[3].get, "최소 주문: 부품 코드별 1박스"], img: `${G}/ent-sample-hw.webp`, img3d: T3(4), href: "/enterprise/system#hardware", go: "하드웨어 라인업 보기", type: "하드웨어 구매" },
  { key: "master", en: "Installer", title: "시공 기사", who: "OPK 문을 시공할 기사와 시공 업체", get: ["OPK 시공 교육 / 평가", "앱으로 주문 배정 (2027년 상반기 출시 예정)" /* (가) PH-055 */, "시공비: 방식별 정액 시공비표" /* (가) PH-021 */], img: `${G}/ent-master.webp`, img3d: T3(5), href: "/enterprise/master", go: "OPK 마스터 안내", type: "시공 기사 (OPK 마스터)" },
];
/** 11-19: 파트너 페이지(/enterprise/partners)도 같은 카드를 씀 (디자인 일관성).
 *  onPartners — 카드 전체 = 그 유형 파트너 문의 (카드 아래 글 줄 「{유형} 문의」). 메인은 카드 = 자세히 보기 목적지 */
export function EntPaths({ desc = "하시는 일을 고르면, 받을 수 있는 것과 필요한 자료로 바로 안내합니다.", onPartners = false }: { desc?: string; onPartners?: boolean }) {
  return (
    <section className="ep-sec ep-paths" aria-labelledby="ep-paths-h">
      <header className="ep-head" data-rv>
        <p className="ep-kicker">FOR PARTNERS</p>
        <h2 id="ep-paths-h">어떤 파트너이신가요?</h2>
        <p>{desc}</p>
      </header>
      <ol className="ep-paths-list">
        {PATHS.map((p, i) => (
          <li key={p.en} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <Link href={onPartners ? Q(p.type) : p.href} className="ep-path" aria-label={onPartners ? `${p.title} 문의` : undefined}>
              <figure className="ep-path-3d">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img3d} alt="" loading="lazy" />
                <span className="ep-no">{String(i + 1).padStart(2, "0")}</span>
              </figure>
              <small>{p.en}</small>
              <b>{p.title}</b>
              <span className="ep-who">{p.who}</span>
              <ul>
                {p.get.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              {/* 11-19: 카드 전체가 링크 — 큰 「자세히 보기」 버튼 5개 대신 카드 맨 아래 글 한 줄 · 올리면 사진 확대 + 화살표 밀림 */}
              <span className="ep-more">
                {onPartners ? `${p.title} 문의` : p.go} <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {/* 11-19: 「이 유형으로 문의」 카드마다 → 구간 아래 하나. 유형은 문의서 첫 단계에서 고름 */}
      <div className="ep-paths-cta">
        {/* (가) PH-069 세트 정의 */}
        <span>1세트는 문 1개를 다는 하드웨어 한 벌입니다. 유형을 정하기 어려우면 문의서 첫 단계에서 [기타]를 고르십시오.</span>
        <Link href="/enterprise/contact" className="ep-cta-btn">
          파트너 문의 <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* 11-18: gak 「하나의 시스템, 여덟 가지 문」(11-19 「OPK 하드웨어로 만드는 문 8가지」) — 엔터프라이즈 8 systems to build 를 단순한 4열 격자로 (올리면 3D 열림) */
export function EntSystems({ cards }: { cards: { slug: string; name: string; sub: string; spec?: string; fits: string[]; img: string }[] }) {
  return (
    <section className="ep-sec ep-systems" aria-labelledby="ep-sys-h">
      <header className="ep-head ep-head-row" data-rv>
        <div>
          <p className="ep-kicker">8 DOOR TYPES</p>
          <h2 id="ep-sys-h">OPK 하드웨어로 만드는 문 8가지</h2>
          {/* (가) PH-068 방식별 OPK 시스템 이름 — 받으면 카드마다 시스템 이름을 붙임 */}
          <p>알루미늄 프레임 유리문(단유리, 복층유리)과 알루미늄-목재 문, 원목 문에 씁니다. 방식마다 쓰는 OPK 시스템이 다릅니다.</p>
        </div>
        <Link href="/enterprise/system" className="ep-line-btn">
          시스템 & 하드웨어 <Arrow />
        </Link>
      </header>
      <ol className="ep-sys-list">
        {cards.map((c, i) => (
          <li key={c.slug} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}>
            {/* 11-18: 카드 → 그 문 상세(어떤 문인지 · 3D · 시공 조건), 아래 작은 링크 → 시스템 규격 · 조합 */}
            <Link href="/enterprise/system#specs">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" loading="lazy" />
                {MOTION[c.slug] && <DoorMotion method={c.slug} />}
              </figure>
              <span className="ep-sys-no">{String(i + 1).padStart(2, "0")}</span>
              <b>{c.name}</b>
              <p className="ep-sys-sub">
                {c.sub}
                {c.spec && (
                  <>
                    <br />
                    {c.spec}
                  </>
                )}
              </p>
              <small>
                <em>주로 쓰는 곳</em>{" "}
                {/* 11-26: 장소 이름이 줄 중간에서 갈리지 않게(「방 / 사이」) 하나씩 묶음 */}
                {c.fits.map((f, k) => (
                  <span key={f} className="ep-fit">
                    {k > 0 && " / "}
                    {f}
                  </span>
                ))}
              </small>
            </Link>
            <Link href="/enterprise/system#combo" className="ep-sys-spec" aria-label={`${c.name} 규격과 조합 보기`}>
              규격과 조합 보기 <Arrow />
            </Link>
          </li>
        ))}
      </ol>
      <p className="ep-fine">사진에 마우스를 올리면(휴대폰은 사진 왼쪽 아래 ▶를 누르면) 문이 열리는 모습을 3D로 볼 수 있습니다. 카드를 누르면 방식별 규격으로, [규격과 조합 보기]를 누르면 조합 표로 이동합니다.</p>
    </section>
  );
}

/* 11-18: gak 「문의부터 첫 납품까지, 다섯 단계」(EntProcess) · 「이런 현장에 들어갑니다」(EntFields) — 예전 「함께 만드는 파트너」(EntPartnerGrid) 자리 */
/* ④ 거래 시작 과정 + 1:1 담당 */
export function EntProcess() {
  return (
    <section className="ep-sec ep-proc" aria-labelledby="ep-proc-h">
      <div className="ep-proc-top">
        <header className="ep-head" data-rv>
          <p className="ep-kicker">HOW TO START</p>
          <h2 id="ep-proc-h">
            문의부터 첫 납품까지,
            <br />
            다섯 단계
          </h2>
          {/* 11-19: 「1:1 전담 담당자」 · 「다섯 가지 지원」 설명 · 태그는 EntGroup(PARTNER SUPPORT) 한 곳에만 */}
          <p>단계마다 걸리는 때와 받는 것을 적었습니다.</p>
        </header>
        <figure className="ep-proc-ph" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/ent2/ent-meeting.webp" alt="도면과 하드웨어 샘플을 놓고 진행하는 파트너 미팅" loading="lazy" />
          <AiBadge className="ep-note" />
        </figure>
      </div>
      <ol className="ep-steps">
        {entProcess.map((s, i) => (
          <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <span className="ep-dot" aria-hidden="true">
              {i + 1}
            </span>
            <b>{s.title}</b>
            <p>{s.desc}</p>
            <dl>
              <div>
                <dt>걸리는 때</dt>
                <dd>{s.when}</dd>
              </div>
              <div>
                <dt>받는 것</dt>
                <dd>{s.get}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <div className="ep-proc-cta" data-rv>
        <Link href="/enterprise/contact" className="ep-btn">
          파트너 문의 <Arrow />
        </Link>
        <span>
          작성 약 3분 / 회신 {consultTerms.reply}
        </span>
      </div>
    </section>
  );
}

/* ⑤ 적용 현장 — 실적은 파트너 동의 뒤 이름과 함께 공개 */
const FIELDS = [
  { k: "공동주택", d: "세대 현관 중문 / 거실 칸막이", sys: "Perfect System / 연동 도어", img: "/media/ent/sc-living.webp" },
  { k: "주택 / 리모델링", d: "드레스룸, 다이닝, 서재", sys: "포켓 도어, 고스트 도어, 양개 동기 도어", img: "/media/ent/sc-dress.webp" },
  { k: "오피스 / 상업", d: "회의실 / 라운지 공간 분할", sys: "방 분할 시스템 / Cruiser", img: "/media/ent/sys-cat4.webp" },
  { k: "호텔 / 욕실", d: "객실 욕실 / 샤워부스", sys: "샤워부스 시스템 / Navigator", img: "/media/ent/sc-shower.webp" },
  { k: "가구 OEM", d: "붙박이장 / 수납장 슬라이딩", sys: "가구 시스템 / Ocean", img: "/media/ent/eu-furn.webp" },
];
export function EntFields() {
  return (
    <section className="ep-sec ep-fields" aria-labelledby="ep-fields-h">
      <header className="ep-head ep-head-row" data-rv>
        <div>
          <p className="ep-kicker">WHERE IT GOES</p>
          <h2 id="ep-fields-h">이런 현장에 들어갑니다</h2>
          <p>현장 유형마다 주로 쓰는 OPK 시스템입니다.</p>
        </div>
        <Link href="/enterprise/system#specs" className="ep-line-btn">
          방식별 규격 보기 <Arrow />
        </Link>
      </header>
      <ul className="ep-fields-list">
        {FIELDS.map((f, i) => (
          <li key={f.k} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.img} alt="" loading="lazy" />
            </figure>
            <b>{f.k}</b>
            <span>{f.d}</span>
            <small>{f.sys}</small>
          </li>
        ))}
      </ul>
      <p className="ep-fine">국내 납품 현장은 파트너 동의를 받은 뒤 현장 이름, 수량과 함께 공개합니다.</p>
    </section>
  );
}

