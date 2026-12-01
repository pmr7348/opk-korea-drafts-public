import Link from "next/link";
/**
 * 11-11: 엔터프라이즈 › 시스템 & 하드웨어 「OPK 대표 시스템 규격」 — opkeurope.com 제품 페이지 · opksliding.com 제품 목록 정리.
 * 수치는 OPK Europe 원문 그대로, 한국 공급 사양은 본사 확인 전 (가)
 */
const M = "/media/ent";

const SPECS = [
  {
    name: "OPK Perfect System",
    tag: "건축 / 실내 칸막이",
    img: "/media/system/sy-perfect.webp",
    alt: "거실 입구에 단 여러 짝 유리 슬라이딩 도어, AI 연출 이미지",
    appsK: "쓰는 방식",
    lead: "문짝 최대 10짝을 양쪽으로 동시에 열거나 한쪽으로 모아 여는 모듈형 시스템입니다.",
    rows: [
      ["문 수", "최대 10짝 (세트당 최대 4짝, 세트를 이어 구성)"], // (가) PH-073 — 10짝을 어떻게 나누는지 값 필요
      ["바닥", "바닥 가이드 레일 없음 / 바닥 높낮이 보정"], // (가) PH-074 방식별 바닥 레일 유무 (B2C 「낮은 레일」과 본사 확인)
      ["댐핑", "양방향 댐핑, 폭 600mm 문짝부터"],
      ["외관", "나사와 패널 노출 없음"], // (가) 프레임 폭 값 필요
      ["가공", "프로파일 직각 절단 (45° 절단 불필요)"],
      ["유지", "롤러 분리, 오일 보충"],
      ["옵션", "슬라이딩 도어 잠금"],
      ["시험", "SGS 인증 (단일 도어)"], // (가) PH-081 SGS 시험 항목
    ],
    apps: "엇갈림 도어(퍼펙트 슬라이딩), 연동, 양개 동기, 포켓, 고스트, 여닫이, 중심축, 폴딩 도어", // 「편심 피벗」은 중심축 도어에 합침
  },
  {
    name: "OPK E-Space",
    tag: "건축 / 전동",
    img: "/media/system/sy-espace.webp",
    alt: "서재 입구의 전동 슬라이딩 유리문과 비접촉 버튼, AI 연출 이미지",
    lead: "벨트와 케이블 없이 자석으로 움직이는 전동 슬라이딩입니다. 센서나 앱으로 손대지 않고 엽니다.",
    rows: [
      ["문 무게", "최대 100kg"],
      ["문 크기", "폭 730~1,700mm / 높이 최대 3,000mm"],
      ["레일 길이", "레일 3종: 1,400~2,000 / 2,000~2,700 / 2,700~3,400mm"],
      ["속도", "0.065~0.26m/s"],
      ["안전", "5N(약 0.5kgf) 이상 힘이 걸리면 다시 열림"],
      ["조작", "터치 / 앱(iOS / Android) / 블루투스 리모컨 / 비접촉 버튼 / 센서"],
      ["방식", "단일 / 동기(쌍문) / 천장형 / 벽 포켓형(Pocket)"],
      ["시험", "SGS EN 1527:2013 40만 회, CE 인증(TÜV Rheinland), DIN 16005"], // DIN 16005 원문 표기 확인 (EN 16005 가능성)
    ],
    apps: "실내 목재 문과 유리 문, 병원, 치과, 음식점 (비접촉 위생)",
  },
  {
    name: "OPK Rotary",
    tag: "가구 / 회전 슬라이딩",
    img: "/media/system/sy-rotary.webp",
    alt: "침실 붙박이장의 문을 열어 옆으로 넣은 모습, AI 연출 이미지",
    lead: "문을 돌린 뒤 수납장 옆으로 밀어 넣는 가구용 시스템입니다. 열어 두어도 문이 앞을 가리지 않습니다.",
    rows: [
      ["문 폭", "700mm"], // (가) PH-081 Rotary 문 폭 (최대인지 확인)
      ["문 두께", "18~25mm"],
      ["문 무게", "15~35kg"],
      ["댐핑", "양방향 댐핑, 높이 조절"],
      ["세트", "Rotary Ecoline"],
    ],
    apps: "오피스, 주방, 침실 수납장",
  },
];

const SERIES = [
  { k: "건축 시스템", v: "Perfect System / Spaceship 5 / 11 / 16 / 80 / 120 / 160 / Q(방음) / E-Space / Tiangong 1 / 6 / Hollow 5 / Satellite 1~4 / 15 / Navigator 2 / 3 / 4 / Hidden Door" },
  { k: "방 분할 시스템", v: "Cruiser 2 / 3 / 4 / 5 / Cruiser EcoLine / Free Folding / Hollow 6" },
  { k: "가구 시스템", v: "Ocean 1 / 9 / Sailing 2 / 4 / Submarine 3 / 4 / 9 / S / Flagship 5 / Speedboat / Aircraft 6 / Miniroller / Rotary / 가구 포켓 도어" },
  { k: "샤워부스 시스템", v: "Navigator 1~11 / Shenzhou / Tanyue / Yutu" },
  { k: "창호 시스템", v: "Drift Window" },
  { k: "OEM", v: "고객사 규격에 맞춘 OEM 라인 개발 / 생산" },
];

export default function EntSpecs({ series = true }: { series?: boolean }) {
  return (
    <div className="esp">
      <ul className="esp-cards">
        {SPECS.map((s) => (
          <li key={s.name} data-rv>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt={"alt" in s && s.alt ? s.alt : s.name} loading="lazy" />
              <figcaption className="sg-note">AI 연출 이미지</figcaption>
            </figure>
            <p className="esp-tag">{s.tag}</p>
            <h3>{s.name}</h3>
            <p className="esp-lead">{s.lead}</p>
            <dl>
              {s.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="esp-apps">
              <b>{"appsK" in s && s.appsK ? s.appsK : "쓰는 곳"}</b> {s.apps}
            </p>
          </li>
        ))}
        {/* 11-24 S-12: 3장이 4칸 격자 밖에 놓이던 것 → 3장 + 넷째 칸에 규격표 요청 안내 */}
        <li className="esp-ask" data-rv>
          <p className="esp-tag">규격표</p>
          <h3>세 시스템 밖의 시리즈와 단면 도면</h3>
          <p className="esp-lead">라인별 시리즈의 하중, 레일 폭, 단면 도면은 규격표로 드립니다. 현장 도면을 함께 보내 주시면 맞는 조합을 제안합니다.</p>
          <Link href={`/enterprise/contact?${new URLSearchParams({ memo: "대표 시스템 규격표와 단면 도면을 요청합니다." })}`} className="btn2">
            <span className="btn2-t">규격표 / 도면 요청</span>
            <span className="btn2-a" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 8h12M9 3l5 5-5 5" />
              </svg>
            </span>
          </Link>
        </li>
      </ul>
      {series && (
      <dl className="esp-series" data-rv>
        {SERIES.map((x) => (
          <div key={x.k}>
            <dt>{x.k}</dt>
            <dd>{x.v}</dd>
          </div>
        ))}
      </dl>
      )}
      <p className="ent-note">수치 출처: OPK Europe 제품 페이지, OPK 제품 목록. 한국 공급 사양은 OPK 코리아 규격표를 따르며, 규격표는 [규격표 / 도면 요청]으로 받습니다. 7짝 이상 구성은 규격 검토로 안내합니다.</p> {/* (가) PH-037 */}
    </div>
  );
}
