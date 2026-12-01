/**
 * 11-11: 엔터프라이즈 「OPK 그룹 한눈에」 — OPK 공식 사이트 4곳(opk.cc · opksliding.com · opksystems.com · opkeurope.com) 내용 정리.
 * 숫자 줄 → 제품 라인 5 + OEM → 롤러 연구원 3센터 → 걸어온 길(연혁). 모양은 홈 결(흰 바탕 · 큰 숫자 · 초록 점 · data-rv 등장).
 * 수치는 사이트마다 달라 (가) — 가장 최근(opksliding.com · opkeurope.com) 기준, 본사 확정 전
 */
import DragX from "@/components/g/DragX";
import EgsLine from "./EgsLine";
import fs from "node:fs";
import path from "node:path";

/** 11-16: 글이 많은 묶음(연구원 3센터 · 파트너 지원 4)을 선 아이콘으로 — 가는 1.5 선, 둥근 끝 */
const IS = { width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const ICON: Record<string, React.ReactNode> = {
  "검사 센터": (<svg {...IS}><circle cx="17" cy="17" r="10" /><path d="M24.5 24.5 33 33" /><path d="m12.5 17 3 3 6-6" /></svg>),
  "표준화 센터": (<svg {...IS}><rect x="6" y="10" width="28" height="20" rx="1" /><path d="M11 10v5M16 10v8M21 10v5M26 10v8M31 10v5" /></svg>),
  "기술 개발 센터": (<svg {...IS}><path d="M16 6h8M17 6v9L9 30a2 2 0 0 0 1.8 3h18.4a2 2 0 0 0 1.8-3L23 15V6" /><path d="M12.5 24h15" /></svg>),
  "맞춤 개발": (<svg {...IS}><path d="M8 32 20 8l12 24" /><path d="M12.5 23h15" /><circle cx="20" cy="8" r="2" /></svg>),
  "제품 공급": (<svg {...IS}><circle cx="20" cy="20" r="13" /><path d="M7 20h26M20 7c3.5 3.6 5.2 8 5.2 13S23.5 29.4 20 33c-3.5-3.6-5.2-8-5.2-13S16.5 10.6 20 7z" /></svg>),
  "구성 제안": (<svg {...IS}><path d="m20 7 13 6.5L20 20 7 13.5z" /><path d="m7 20 13 6.5L33 20" /><path d="m7 26.5 13 6.5 13-6.5" /></svg>),
  "시공 교육": (<svg {...IS}><path d="M25 8a6 6 0 0 0-7.6 7.6L8 25a2.8 2.8 0 0 0 4 4l9.4-9.4A6 6 0 0 0 29 12l-3.6 3.6-3-3z" /></svg>),
};

/** 11-16 인증서 사진 (opksliding.com 「Certificate」) — public/media/ent/cert 에 파일이 있을 때만 사진 갤러리로, 없으면 글 목록 */
const CERT_IMGS = [
  { f: "c15.jpg", k: "고신기술기업 인증서" },
  { f: "c07.jpg", k: "광둥성 혁신기업(시범) 인증서" },
  { f: "c08.png", k: "OPK 상표 등록증" },
  { f: "c13.jpg", k: "등록 인증서" },
  { f: "c01.jpg", k: "발명특허 ZL201280039956.1" },
  { f: "c02.jpg", k: "발명특허 ZL201310038997.5" },
  { f: "c03.jpg", k: "발명특허 ZL201310039021.X" },
  { f: "c04.jpg", k: "발명특허 ZL201410145590.7" },
  { f: "c09.jpg", k: "발명특허 ZL201480016565.7" },
  { f: "c10.jpg", k: "발명특허 ZL201510552826.3" },
  { f: "c11.jpg", k: "발명특허 ZL201610032768.6" },
  { f: "c12.jpg", k: "발명특허 ZL201110211234.7" },
  { f: "c06.jpg", k: "자기부상 스마트 롤러 시스템" },
  { f: "c05.jpg", k: "칸막이 차음 시험 보고서" },
  { f: "c14.jpg", k: "Satellite 15 시험 보고서" },
];
/** 흐르는 인증서 카드 — 사진 있는 것은 사진, 없는 것은 인증서 모양. 인증 · 시험 글 목록(CERTS) 중 사진과 겹치지 않는 것도 카드로 */
const certCards = () => {
  const kind = (k: string) => (k.startsWith("발명특허") ? ["특허증", "CERTIFICATE OF PATENT"] : k.includes("보고서") || k.includes("시험") ? ["시험 보고서", "TEST REPORT"] : k.includes("상표") ? ["상표 등록증", "TRADEMARK"] : k.includes("품질상") ? ["수상", "AWARD"] : ["인증서", "CERTIFICATE"]);
  const fromImgs = CERT_IMGS.map((c) => {
    const has = fs.existsSync(path.join(process.cwd(), "public", "media", "ent", "cert", c.f));
    const [type, en] = kind(c.k);
    return { k: c.k, s: "", type, en, img: has ? `/media/ent/cert/${c.f}` : "" };
  });
  const extra = CERTS.filter((c) => !/발명특허|고신기술/.test(c.k)).map((c) => {
    const [type, en] = kind(c.k + c.d);
    return { k: c.k, s: `${c.s} / ${c.d}`, type, en, img: "" };
  });
  return [...fromImgs.slice(0, 4), ...extra, ...fromImgs.slice(4)];
};
const certPhotos = () => CERT_IMGS.filter((c) => fs.existsSync(path.join(process.cwd(), "public", "media", "ent", "cert", c.f)));

const M = "/media/ent";


/** 「Cruiser 2 · 3 · 4 · 5」처럼 숫자 · 한 글자만 이어진 것은 앞 이름에 붙여 한 태그로 (Cruiser 2/3/4/5) */
const seriesTags = (s: string) =>
  s.split(" / ").reduce<string[]>((acc, t) => {
    if (acc.length && /^([0-9]+|[A-Z])$/.test(t.trim())) acc[acc.length - 1] += `/${t.trim()}`;
    else acc.push(t.trim());
    return acc;
  }, []);

const LINES = [
  { en: "Furniture Systems", ko: "가구 시스템", d: "붙박이장과 수납장 슬라이딩에 씁니다. OPK가 댐핑 롤러로 처음 시작한 라인입니다.", series: "Ocean / Sailing / Submarine / Flagship / Speedboat / Aircraft / Rotary", img: `${M}/eu-furn.webp` },
  { en: "Room-dividing Systems", ko: "방 분할 시스템", d: "칸막이와 중문에 씁니다. 천장에 달아 바닥 레일이 없습니다.", series: "Cruiser 2 / 3 / 4 / 5 / Free Folding / Hollow 6", img: `${M}/eu-room.webp` },
  { en: "Building Systems", ko: "건축 시스템", d: "실내문과 포켓 도어, 전동문에 씁니다. 목재, 유리, 알루미늄 문에 맞습니다.", series: "Perfect System / Spaceship 80 / 120 / 160 / Q / E-Space / Navigator / Satellite", img: `${M}/eu-build.webp` },
  { en: "Shower Systems", ko: "샤워부스 시스템", d: "슬라이딩, 연동, 여닫이 샤워 도어용 롤러와 레일입니다.", series: "Navigator(领航) / Shenzhou / Tanyue", img: `${M}/sys-cat3.webp` },
  { en: "Window Systems", ko: "창호 시스템", d: "바깥으로 열리는 큰 창과 문에 쓰는 드리프트 창 시스템입니다.", series: "Drift Window(漂移窗)", img: `${M}/sys-outdoor.webp` },
];

const LAB = [
  { k: "검사 센터", v: "들어오는 부품은 검사에 합격한 것만 생산에 씁니다. 완성품은 기능과 수명, 정숙도 시험을 통과한 것만 출고합니다." },
  { k: "표준화 센터", v: "부품부터 완제품까지 롤러의 사내 표준을 만듭니다. 국가 표준을 기준으로 삼습니다." },
  { k: "기술 개발 센터", v: "소재와 부품 기능, 제조 공정을 연구합니다. 화남이공대, 광동공업대와 함께 연구합니다." },
];

const HISTORY = [
  { y: "1993", t: "손으로 만든 첫 롤러", d: "창업자 쉬차오(许超)가 손으로 첫 롤러를 만들어 국가 특허를 받았습니다." },
  { y: "1996", t: "회사 설립", d: "쓰촨 청두에 공장을 세우고 전국에 판매망을 열었습니다." },
  { y: "2000", t: "중산으로", d: "하드웨어 산업이 모인 광둥 중산 샤오란진으로 옮기고, 볼베어링과 표면 처리 설비를 새로 갖췄습니다." },
  { y: "2003", t: "수출 시작", d: "가구용 슬라이딩 도어 하드웨어를 만들어 수출을 시작했습니다." /* 「광둥성에서 처음」은 출처 받으면 다시 */ },
  { y: "2005", t: "설비 확장", d: "사출, 프레스, 금형 설비를 들여 생산 능력을 늘렸습니다." },
  { y: "2007", t: "OPK 브랜드", d: "OPK 상표를 등록하고 이듬해 브랜드를 정식으로 내놓았습니다." },
  { y: "2009", t: "전 라인 댐핑", d: "모든 롤러 제품에 댐핑을 넣었습니다." } /* 「업계에서 먼저」는 출처 받으면 다시 */,
  { y: "2015", t: "국가 고신기술기업", d: "직원 1,000명, 공장 50,000㎡를 넘겼습니다. 국가 고신기술기업 인증과 Vison 그룹 품질상을 받았습니다." },
  { y: "2016", t: "20주년 / 전동", d: "상표를 100여 개국에 등록하고, 저소음 라인과 다중 댐핑 라인, 전동 라인을 내놓았습니다." },
  { y: "2017", t: "OPK Europe", d: "독일 트로이스도르프에 유럽 법인을 세웠습니다." },
  { y: "2026", t: "OPK 코리아", d: "한국 법인을 세우고 OPK 파주 쇼룸 오픈을 준비합니다." },
];

/** 인증 · 시험 · 수상 (opk.cc · opksystems.com · opkeurope.com) */
const CERTS = [
  { k: "국가 고신기술기업", s: "중국 / 2015", d: "중국 정부가 인정한 하이테크 기업" },
  { k: "CE 인증", s: "TÜV Rheinland", d: "E-Space 전동 슬라이딩" },
  { k: "EN1527:2013", s: "SGS / 40만 회", d: "E-Space 개폐 내구 시험" },
  { k: "저에너지 구동 시험", s: "DIN 16005 / E-Space", d: "저에너지 자동문 구동 기준" },
  { k: "SGS 시험 보고서", s: "Perfect System", d: "단일 도어 시스템 시험" },
  { k: "발명특허 104건", s: "국제특허 48건", d: "전체 특허 1,000건 가까이" },
  { k: "상표 100여 개국 등록", s: "OPK / 欧派克", d: "2007년 상표 등록 / 2008년 브랜드 출시" },
  { k: "공급사 품질상", s: "Holike 최우수 품질상, Vison 2015년 품질상", d: "중국 대형 가구 브랜드 공급사 품질상" },
  { k: "EN 15706:2009 Level 3", s: "SGS-CSTC", d: "Ocean 1 / Spaceship 11 슬라이딩 시험" },
];

/** 실내 여덟 공간 — 공간마다 맞는 슬라이딩 (opksystems.com 「室内八大空间」) */
const SCENES = [
  { k: "거실", en: "Living Room", sys: "전동 버스 도어 / 슬라이딩 수납장 도어" /* (가) PH-083 「버스 도어」 국내 이름 */, img: `${M}/sc-living.webp` },
  // 11-19 17 #26: 방식 이름을 B2B 이름으로 (원문 3연동 = 엇갈림 도어(3짝), 양개 연동 = 양개 동기 도어(4짝)) — (가) PH-068 본사 확인
  { k: "다이닝", en: "Dining", sys: "가구 포켓 도어 / 엇갈림 도어(3짝)", img: `${M}/sc-dining.webp` },
  { k: "침실", en: "Bedroom", sys: "파노라마 옷장 도어 / 포켓 도어", img: `${M}/sc-bed.webp` },
  { k: "주방", en: "Kitchen", sys: "드리프트 창 / 양개 동기 도어", img: `${M}/sc-kitchen.webp` },
  { k: "샤워부스", en: "Shower", sys: "고스트 도어 / 안쪽 여닫이", img: `${M}/sc-shower.webp` },
  { k: "발코니", en: "Balcony", sys: "바닥 레일 연동 도어, 버스 도어, 간이 포켓" /* (가) PH-083 「버스 도어」 · 「간이 포켓」 국내 이름 */, img: `${M}/sc-balcony.webp` },
  { k: "드레스룸", en: "Dressing Room", sys: "양개 동기 도어(4짝) / 엇갈림 도어", img: `${M}/sc-dress.webp` },
  { k: "서재", en: "Study", sys: "엇갈림 도어(3짝) / 장식 슬라이딩 도어", img: `${M}/sc-study.webp` },
];

/** 파트너 지원 (opksystems.com 「更多服务」 · 「专业的客户服务」) */
const SERVICES = [
  { k: "맞춤 개발", d: "하드웨어 구조를 고객사 문에 맞춰 개발합니다. OEM 라인도 함께 개발합니다." },
  { k: "제품 공급", d: "OPK 본사에서 만든 제품을 OPK 코리아가 국내에 공급합니다. 공급 범위는 규격표에서 확인할 수 있습니다." },
  { k: "구성 제안", d: "프로파일과 레일, 부자재까지 맞는 조합을 제안합니다." },
  { k: "시공 교육", d: "첫 현장에서 시공 방법을 교육합니다." },
];
/** 11-16: 다섯 가지 지원 — 원형 도식용 선 아이콘(28px). (가) PH-082 운영 · 정책 · 광고 지원 내용 (지역 = PH-022, 교육 = 첫 현장 시공 교육) */
const SV = { width: 26, height: 26, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const SUPPORT = [
  { k: "운영", icon: (<svg {...SV}><circle cx="16" cy="16" r="4" /><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8" /></svg>) },
  { k: "정책", icon: (<svg {...SV}><path d="M16 4 6 8v7c0 6.5 4.2 11 10 13 5.8-2 10-6.5 10-13V8z" /><path d="m11.5 16 3 3 6-6" /></svg>) },
  { k: "지역", icon: (<svg {...SV}><path d="M16 28s-8-7.6-8-14a8 8 0 0 1 16 0c0 6.4-8 14-8 14z" /><circle cx="16" cy="14" r="3" /></svg>) },
  { k: "광고", icon: (<svg {...SV}><path d="M5 13v6h4l10 6V7L9 13z" /><path d="M23.5 12.5a5 5 0 0 1 0 7M26.5 9.5a9 9 0 0 1 0 13" /></svg>) },
  { k: "교육", icon: (<svg {...SV}><path d="M3 12 16 6l13 6-13 6z" /><path d="M9 15v6c2 2 4.5 3 7 3s5-1 7-3v-6M29 12v7" /></svg>) },
];

/** 11-16 beforeHistory: 「걸어온 길」 바로 위에 넣을 구간 (엔터프라이즈: 중산 · 사람 · 유럽 세 칸) */
export default function EntGroup({ beforeHistory }: { beforeHistory?: React.ReactNode } = {}) {
  return (
    <section className="eg" aria-label="OPK 그룹 한눈에">
      {/* 11-16: 「숫자로 보는 OPK」(사진 + 숫자 6칸) 삭제 — 첫 화면 아래 숫자 줄(EntStats)과 겹쳐서 */}
      <div className="eg-block eg-alt">
        <div className="eg-sub" data-rv>
          <p className="eg-kicker">PRODUCT LINES</p>
          <h3>시스템 라인 5가지와 OEM</h3>
          <p>OPK 브랜드 제품과 함께 고객사 규격에 맞춘 OEM 라인도 개발하고 생산합니다.</p>
        </div>
        {/* 11-11: 글이 작아 보여 — 이 줄만 화면 끝까지, 카드 크게 · 가로로 끌어서 넘김 */}
        <DragX className="eg-lines-x">
          <ul className="eg-lines">
            {LINES.map((l, i) => (
              <li key={l.en} data-rv style={{ "--i": i } as React.CSSProperties}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.img} alt="" loading="lazy" />
                </figure>
                <p className="eg-no">{String(i + 1).padStart(2, "0")}</p>
                <h4>{l.ko}</h4>
                <small>{l.en}</small>
                <p>{l.d}</p>
                {/* 11-16: 시리즈 이름은 글 한 줄 대신 작은 태그로 */}
                <ul className="eg-series" aria-label="시리즈">
                  {seriesTags(l.series).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </DragX>
      </div>

      <div className="eg-lab">
        <figure data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${M}/sys-rd.webp`} alt="OPK 연구원에서 도면을 검토하는 모습" loading="lazy" />
        </figure>
        <div data-rv>
          <p className="eg-kicker">OPK ROLLER INSTITUTE</p>
          <h3>롤러 연구원과 센터 세 곳</h3>
          <dl>
            {LAB.map((x) => (
              <div key={x.k}>
                <span className="eg-ico">{ICON[x.k]}</span>
                <dt>{x.k}</dt>
                <dd>{x.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* 11-16: 인증 — 가운데 제목 · 설명, 아래 인증서가 옆으로 끝없이 흘러감(올리면 멈춤). 사진이 있으면 사진, 없으면 인증서 모양 카드 */}
      <div className="eg-block eg-certwrap">
        <div className="eg-certhead" data-rv>
          <p className="eg-kicker">CERTIFICATION / PATENTS</p>
          <h3>
            인증과 시험
          </h3>
          <p>발명특허 104건, 국제특허 48건을 갖고 있습니다. 시험 규격과 시험 기관이 확인된 것은 카드에 함께 적었습니다.</p>{/* 11-19 17 #23: 차음 · Satellite 15 · 자기부상 롤러 · 등록 인증서 내용은 (가) 값 필요 */}
        </div>
        <div className="eg-marquee">
          <ul className="eg-marquee-track">
            {[0, 1].map((dup) =>
              certCards().map((c, ci) => (
                <li key={`${dup}-${c.k}`} aria-hidden={dup === 1}>
                  {c.img ? (
                    <figure className="eg-cert-ph">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.img} alt={dup ? "" : c.k} loading="lazy" />
                    </figure>
                  ) : (
                    <div className="eg-cert-paper eg-cx">
                      {/* 11-16: 사진 없는 인증은 가짜 증서 모양(로고 · 명칭 줄 · 도장) 대신 단정한 글 카드 — 종류(영문) · 이름 · 근거, 아래 옅은 OPK */}
                      <p className="eg-cx-en">{c.en}</p>
                      <p className="eg-cx-type">{c.type}</p>
                      <b className="eg-cx-k">{c.k}</b>
                      {c.s && <small className="eg-cx-s">{c.s}</small>}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="eg-cx-logo" src="/media/opk-logo-dark.png" alt="" />
                    </div>
                  )}
                </li>
              )),
            )}
          </ul>
        </div>
      </div>

      <div className="eg-block">
        <div className="eg-sub" data-rv>
          <p className="eg-kicker">8 SPACES</p>
          <h3>공간마다 쓰는 OPK 시스템</h3>
          <p>공간마다 문에 필요한 조건이 다릅니다. 공간별로 OPK가 권하는 시스템입니다.</p>
        </div>
        <ul className="eg-scenes">
          {SCENES.map((x, i) => (
            <li key={x.k} data-rv style={{ "--i": i % 4 } as React.CSSProperties}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.img} alt={`${x.k}에 쓴 OPK 시스템 예시`} loading="lazy" />
                <figcaption>
                  <small>{x.en}</small>
                  <b>{x.k}</b>
                  <span>{x.sys}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="eg-block eg-svc eg-alt">
        <div className="eg-sub" data-rv>
          <p className="eg-kicker">PARTNER SUPPORT</p>
          <h3>문의부터 납품까지 담당자 한 사람이 맡습니다</h3>
          {/* (가) PH-022 지역 보호 · PH-082 지원 내용 */}
          <p>담당자가 맞춤 개발과 제품 공급, 구성 제안, 시공 교육을 맡습니다. 영업 지역 보호(시, 군 단위로 2년)와 광고 지원은 계약 때 정합니다.</p>
        </div>
        {/* 11-16: 원형 도식 — 가운데 1:1 전담 담당자, 둘레에 다섯 가지 지원(아이콘). 오른쪽은 담당자가 맡는 네 가지 서비스 */}
        <div className="eg-orbwrap" data-rv>
          <div className="eg-orb" role="list" aria-label="다섯 가지 지원">
            <svg className="eg-orb-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="38" />
              {SUPPORT.map((s, i) => {
                const a = ((-90 + i * 72) * Math.PI) / 180;
                return <line key={s.k} x1={50 + 15 * Math.cos(a)} y1={50 + 15 * Math.sin(a)} x2={50 + 31 * Math.cos(a)} y2={50 + 31 * Math.sin(a)} />;
              })}
            </svg>
            <div className="eg-orb-hub">
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18v-3a9 9 0 0 1 18 0v3" /><rect x="5" y="17" width="5" height="8" rx="1" /><rect x="22" y="17" width="5" height="8" rx="1" /><path d="M24 25c0 2-2 3-5 3h-2" /></svg>
              <small>1 : 1</small>
              <b>전담 담당자</b>
            </div>
            {SUPPORT.map((s, i) => {
              const a = ((-90 + i * 72) * Math.PI) / 180;
              return (
                <div key={s.k} role="listitem" className="eg-orb-node" style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%`, "--i": i } as React.CSSProperties}>
                  <span className="eg-orb-ico">{s.icon}</span>
                  <b>{s.k} 지원</b>
                </div>
              );
            })}
          </div>
          <ul className="eg-osvcs">
            {SERVICES.map((x, i) => (
              <li key={x.k}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <span className="eg-ico">{ICON[x.k]}</span>
                <div>
                  <b>{x.k}</b>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <blockquote className="eg-quote" data-rv>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${M}/eu-perfect1.webp`} alt="" loading="lazy" />
        <p>
          {/* 11-16: 한 줄로 · 아래 중국어 원문(专做阻尼好滑轮)은 한국어로 */}
          “댐핑 좋은 롤러만 <b>만든다</b>”
          <small>1996년부터 지켜 온 OPK 본사의 원칙(专做阻尼好滑轮)입니다.</small>
        </p>
      </blockquote>

      {beforeHistory}

      <div className="eg-block eg-alt">
        <div className="eg-sub" data-rv>
          {/* 11-19: 위 RHistory 머리말이 HISTORY 라 여기는 TIMELINE */}
          <p className="eg-kicker">TIMELINE</p>
          <h3>걸어온 길</h3>
        </div>
        {/* 11-16: 구조 · 인터랙션은 11-11 그대로(ㄹ자 · 선 그리기), 모양만 opk.cc 「DEVELOPMENT HISTORY」 결 — 연도 = 회색 화살표 띠, 제목 초록, 글 작게 */}
        {/* 11-11: 3칸씩 줄을 나눠 오른쪽 · 왼쪽 끝에서 번갈아 둥글게 꺾이며 세로로 길게 이어짐 (ㄹ자) */}
        <div className="egs" data-rv>
          <EgsLine />
          {Array.from({ length: Math.ceil(HISTORY.length / 3) }, (_, r) => HISTORY.slice(r * 3, r * 3 + 3)).map((row, r, rows) => (
            <ol key={r} className={`egs-row${r % 2 ? " rev" : ""}`} style={{ ["--r" as string]: r }}>
              {r < rows.length - 1 && <i className={`egs-turn${r % 2 ? " l" : ""}`} aria-hidden="true" />}
              {row.map((h) => (
                <li key={h.y} className={h.y === "2026" ? "now" : undefined}>
                  <b>{h.y}</b>
                  <i aria-hidden="true" />
                  <h4>{h.t}</h4>
                  <p>{h.d}</p>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </div>
    </section>
  );
}
