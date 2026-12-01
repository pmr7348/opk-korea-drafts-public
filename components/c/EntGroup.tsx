import { SubBox, SubCards, SubSecHead, SubSplit } from "@/components/site/sub";

/**
 * 11-23 기획(dasom-v2) 엔터프라이즈 「OPK 그룹 한눈에」(EntGroup)를 v3 결로 — OPK 공식 사이트 4곳(opk.cc · opksliding.com · opksystems.com · opkeurope.com) 정리. B2B 하십시오체.
 * 30년 영상 → 시스템 라인 5와 OEM → 연구원 세 센터 · 인증과 시험 → 공간마다 쓰는 시스템 → 담당자 한 사람 → 걸어온 길.
 * 수치는 사이트마다 달라 (가) — 본사 확정 전. 인증서 사진은 받기 전이라 글 목록으로
 */
const M = "/media/ent";

const LINES = [
  { en: "Furniture Systems", ko: "가구 시스템", d: "붙박이장과 수납장 슬라이딩에 씁니다. OPK가 댐핑 롤러로 처음 시작한 라인입니다.", series: "Ocean / Sailing / Submarine / Flagship / Speedboat / Aircraft / Rotary", img: `${M}/eu-furn.webp` },
  { en: "Room-dividing Systems", ko: "방 분할 시스템", d: "칸막이와 중문에 씁니다. 천장에 달아 바닥 레일이 없습니다.", series: "Cruiser 2/3/4/5 / Free Folding / Hollow 6", img: `${M}/eu-room.webp` },
  { en: "Building Systems", ko: "건축 시스템", d: "실내문과 포켓 도어, 전동문에 씁니다. 목재, 유리, 알루미늄 문에 맞습니다.", series: "Perfect System / Spaceship 80/120/160/Q / E-Space / Navigator / Satellite", img: `${M}/eu-build.webp` },
  { en: "Shower Systems", ko: "샤워부스 시스템", d: "슬라이딩, 연동, 여닫이 샤워 도어용 롤러와 레일입니다.", series: "Navigator / Shenzhou / Tanyue", img: `${M}/sys-cat3.webp` },
  { en: "Window Systems", ko: "창호 시스템", d: "바깥으로 열리는 큰 창과 문에 쓰는 드리프트 창 시스템입니다.", series: "Drift Window", img: `${M}/sys-outdoor.webp` },
];

const LAB = [
  { k: "검사 센터", v: "들어오는 부품은 검사에 합격한 것만 생산에 씁니다. 완성품은 기능과 수명, 정숙도 시험을 통과한 것만 출고합니다." },
  { k: "표준화 센터", v: "부품부터 완제품까지 롤러의 사내 표준을 만듭니다. 국가 표준을 기준으로 삼습니다." },
  { k: "기술 개발 센터", v: "화남이공대, 광둥공업대와 함께 소재와 부품 기능, 제조 공정을 연구합니다." },
];

const CERTS = [
  { k: "국가 고신기술기업", s: "중국 / 2015", d: "중국 정부가 인정한 하이테크 기업" },
  { k: "CE 인증", s: "TÜV Rheinland", d: "E-Space 전동 슬라이딩" },
  { k: "EN1527:2013", s: "SGS / 40만 회", d: "E-Space 개폐 내구 시험" },
  { k: "저에너지 구동 시험", s: "DIN 16005 / E-Space", d: "저에너지 자동문 구동 기준" },
  { k: "SGS 시험 보고서", s: "Perfect System", d: "단일 도어 시스템 시험" },
  { k: "EN 15706:2009 Level 3", s: "SGS-CSTC", d: "Ocean 1 / Spaceship 11 슬라이딩 시험" },
  { k: "발명특허 104건", s: "국제특허 48건", d: "전체 특허 1,000건 가까이" },
  { k: "상표 100여 개국 등록", s: "OPK / 欧派克", d: "2007년 상표 등록, 2008년 브랜드 출시" },
  { k: "공급사 품질상", s: "Holike, Vison", d: "중국 대형 가구 브랜드 공급사 품질상" },
];

const SPACES = [
  { k: "거실", en: "Living Room", sys: "전동 버스 도어 / 슬라이딩 수납장 도어", img: `${M}/sc-living.webp` },
  { k: "다이닝", en: "Dining", sys: "가구 포켓 도어 / 엇갈림 도어(3짝)", img: `${M}/sc-dining.webp` },
  { k: "침실", en: "Bedroom", sys: "파노라마 옷장 도어 / 포켓 도어", img: `${M}/sc-bed.webp` },
  { k: "주방", en: "Kitchen", sys: "드리프트 창 / 양개 동기 도어", img: `${M}/sc-kitchen.webp` },
  { k: "샤워부스", en: "Shower", sys: "고스트 도어 / 안쪽 여닫이", img: `${M}/sc-shower.webp` },
  { k: "발코니", en: "Balcony", sys: "바닥 레일 연동 도어, 버스 도어, 간이 포켓", img: `${M}/sc-balcony.webp` },
  { k: "드레스룸", en: "Dressing Room", sys: "양개 동기 도어(4짝) / 엇갈림 도어", img: `${M}/sc-dress.webp` },
  { k: "서재", en: "Study", sys: "엇갈림 도어(3짝) / 장식 슬라이딩 도어", img: `${M}/sc-study.webp` },
]; // (가) PH-083 「버스 도어」 · 「간이 포켓」 국내 이름

const SUPPORT = [
  { k: "맞춤 개발", v: "하드웨어 구조를 고객사 문에 맞춰 개발합니다. OEM 라인도 함께 개발합니다." },
  { k: "제품 공급", v: "OPK 본사에서 만든 제품을 OPK 코리아가 국내에 공급합니다. 공급 범위는 규격표에서 확인할 수 있습니다." },
  { k: "구성 제안", v: "프로파일과 레일, 부자재까지 맞는 조합을 제안합니다." },
  { k: "시공 교육", v: "첫 현장에서 시공 방법을 교육합니다." },
];

const HISTORY = [
  { y: "1993", t: "손으로 만든 첫 롤러", d: "창업자 쉬차오(许超)가 손으로 첫 롤러를 만들어 국가 특허를 받았습니다." },
  { y: "1996", t: "회사 설립", d: "쓰촨 청두에 공장을 세우고 전국에 판매망을 열었습니다." },
  { y: "2000", t: "중산으로", d: "하드웨어 산업이 모인 광둥 중산 샤오란진으로 옮기고, 볼베어링과 표면 처리 설비를 새로 갖췄습니다." },
  { y: "2003", t: "수출 시작", d: "가구용 슬라이딩 도어 하드웨어를 만들어 수출을 시작했습니다." },
  { y: "2005", t: "설비 확장", d: "사출, 프레스, 금형 설비를 들여 생산 능력을 늘렸습니다." },
  { y: "2007", t: "OPK 브랜드", d: "OPK 상표를 등록하고 이듬해 브랜드를 정식으로 내놓았습니다." },
  { y: "2009", t: "전 라인 댐핑", d: "모든 롤러 제품에 댐핑을 넣었습니다." },
  { y: "2015", t: "국가 고신기술기업", d: "직원 1,000명, 공장 50,000㎡를 넘겼습니다. 국가 고신기술기업 인증과 Vison 그룹 품질상을 받았습니다." },
  { y: "2016", t: "20주년 / 전동", d: "상표를 100여 개국에 등록하고, 저소음 라인과 다중 댐핑 라인, 전동 라인을 내놓았습니다." },
  { y: "2017", t: "OPK Europe", d: "독일 트로이스도르프에 유럽 법인을 세웠습니다." },
  { y: "2026", t: "OPK 코리아", d: "한국 법인을 세우고 OPK 파주 쇼룸 오픈을 준비합니다." },
];

/** 30년 동안 문 하드웨어를 만든 회사 — OPK Europe 영상(넓게) */
export function EntFilm() {
  return (
    <section className="sg-sec">
      <SubSecHead
        title={<>30년 동안 문 하드웨어를<br />만든 회사</>}
        note="OPK 본사(중국 광둥 중산)와 OPK Europe(독일)에서 문 하드웨어를 만듭니다. 댐핑 롤러 하나에서 시작한 기술이 문 전체를 움직이는 시스템이 됐습니다."
        link={{ href: "/brand/company", label: "OPK 회사 소개" }}
      />
      <figure className="sg-movie eg-film" data-rv>
        <video src="/media/de/perfect-europe.mp4" poster="/media/de/perfect-europe-poster.jpg" muted loop autoPlay playsInline preload="metadata" aria-label="OPK Europe Perfect System 영상" />
        <figcaption className="sg-note">OPK Europe 영상</figcaption>
      </figure>
    </section>
  );
}

/** OPK 그룹 한눈에 — 라인 · 연구 · 인증 · 공간 · 지원 · 연혁 */
export function EntGroup() {
  return (
    <>
      <SubCards title="시스템 라인 5가지와 OEM" mobileOne items={LINES.map((l) => ({ img: l.img, title: l.ko, sub: `${l.d} ${l.series}`, badge: l.en }))} />
      <p className="ent-fine">OPK 브랜드 제품과 함께 고객사 규격에 맞춘 OEM 라인도 개발하고 생산합니다.</p>

      <SubSplit title={<>롤러 연구원과<br />인증, 시험</>} img={`${M}/sys-rd.webp`}>
        <p>롤러 연구원은 검사, 표준화, 기술 개발 세 센터로 나뉩니다. 인증과 시험은 OPK 공식 사이트에 공개된 것만 적었습니다.</p>
        <SubBox title="롤러 연구원 세 센터" rows={LAB.map((x) => ({ k: x.k, v: x.v }))} />
        <SubBox title="인증과 시험" rows={CERTS.map((c) => ({ k: c.k, v: `${c.s}, ${c.d}` }))} />
      </SubSplit>

      <SubCards title="공간마다 쓰는 OPK 시스템" items={SPACES.map((s) => ({ img: s.img, title: s.k, sub: s.sys, badge: s.en }))} />

      <SubSplit title={<>문의부터 납품까지<br />담당자 한 사람이 맡습니다</>} img={`${M}/sys-service.webp`}>
        <p>맞춤 개발과 제품 공급, 구성 제안, 시공 교육을 한 창구에서 진행합니다. 영업 지역은 시나 군 단위로 계약일부터 2년 동안 보호합니다. 광고 지원은 계약 때 정합니다.</p>
        <SubBox title="1:1 전담 담당자가 맡는 일" rows={SUPPORT.map((x) => ({ k: x.k, v: x.v }))} />
      </SubSplit>

      <section className="sg-sec eg-his">
        <SubSecHead title="걸어온 길" note="1993년 손으로 만든 롤러부터 2026년 OPK 코리아까지입니다." />
        <ol className="g4 eg-his-list">
          {HISTORY.map((h, i) => (
            <li key={h.y} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.05}s` }}>
              <b>{h.y}</b>
              <span>{h.t}</span>
              <p>{h.d}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
