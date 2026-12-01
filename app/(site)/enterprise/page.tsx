import type { Metadata } from "next";
import { cardImage, consultTerms, contact, enterpriseNav, liveMethods } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubBox, SubCards, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { EntCompare, EntPaths, EntSteps } from "@/components/c/EntParts";
import { EntFilm, EntGroup } from "@/components/c/EntGroup";
import Btn from "@/components/r/Btn";

export const metadata: Metadata = { title: "엔터프라이즈 | OPK" };

const M = "/media/ent";

/** 실내 문 · 칸막이 시스템 8가지 — B2B 이름 + 처음 한 번 B2C 이름 괄호, 규격은 「문짝 하중 / 문 폭」 (가) PH-030 */
const SYSTEMS = [
  { slug: "perfect-sliding", name: "엇갈림 도어(퍼펙트 슬라이딩)", sub: "한 짝을 밀면 나머지 문짝이 한쪽으로 겹쳐 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" },
  { slug: "two-panel-sliding", name: "연동 도어(2연동 슬라이딩)", sub: "두 짝이 함께 움직여 같은 폭에서 더 넓게 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" },
  { slug: "bi-parting-sliding", name: "양개 동기 도어(양개 슬라이딩)", sub: "가운데에서 양쪽으로 함께 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" },
  { slug: "pocket", name: "포켓 도어", sub: "열면 문짝이 벽 속 포켓으로 들어갑니다.", spec: "문짝 80kg 이하 / 문 폭 630mm 이상" },
  { slug: "hidden-hanger", name: "고스트 도어(행거도어)", sub: "바닥 레일 없이 천장 레일에 매달립니다.", spec: "문짝 60kg 이하 / 문 폭 600mm 이상" },
  { slug: "swing", name: "여닫이 도어", sub: "문틀에 다는 얇은 프레임 여닫이입니다.", spec: "문짝 80kg 이하 / 문 폭 300mm 이상" },
  { slug: "pivot", name: "중심축 도어(피벗도어)", sub: "문 가운데 축으로 돕니다.", spec: "문짝 80kg 이하 / 문 폭 600~1,600mm" },
  { slug: "folding", name: "폴딩 도어", sub: "다 접으면 입구 폭 대부분이 열립니다.", spec: "문짝 40kg 이하 / 문짝 폭 400~800mm" },
];

const BRANDS = [
  { name: "Holike 好莱客", sub: "중국 / 맞춤 가구", desc: "붙박이장과 수납장 슬라이딩에 OPK 롤러를 씁니다. OPK에 공급사 최우수 품질상을 준 브랜드입니다.", img: `${M}/sc-dress.webp` },
  { name: "Vison 维尚", sub: "중국 / 맞춤 가구 그룹", desc: "중국 대형 맞춤 가구 그룹입니다. 2015년 OPK에 공급사 품질상을 줬습니다.", img: `${M}/sc-bed.webp` },
  { name: "Tischlerei Bradt", sub: "독일 데트몰트 / 목공소", desc: "OPK Spaceship 키트로 침실 슬라이딩 도어를 달았습니다.", img: `${M}/eu-build.webp` },
  { name: "Fall-out Tattoo-Studio", sub: "독일 헤센 뮌츠바흐 / 타투 스튜디오", desc: "OPK E-Space 자석 구동 문에 CleanSwitch를 달았습니다. 손잡이를 만지지 않고 손짓으로 문을 엽니다.", img: `${M}/news/contactless.webp` },
  { name: "Planet", sub: "스위스 / 문 하단 실(seal)", desc: "OPK Spaceship Q에 Planet의 하강 실을 더한 미닫이입니다. 소리를 최대 32dB(A) 줄입니다(Planet / OPK Europe 발표).", img: `${M}/news/spaceship-q.webp` },
  { name: "한국 파트너 브랜드", sub: "한국 / 모집 중", desc: "한국에서 OPK 시스템으로 문을 만들 첫 파트너 브랜드를 찾습니다. 규격표와 카탈로그, 판매 자료를 함께 드립니다.", img: `${M}/sc-living.webp`, href: "/enterprise/partners" },
];

const FIELDS = [
  { k: "공동주택", d: "세대 현관 중문 / 거실 칸막이", sys: "Perfect System / 연동 도어", img: `${M}/sc-living.webp` },
  { k: "주택 / 리모델링", d: "드레스룸, 다이닝, 서재", sys: "포켓 도어, 고스트 도어, 양개 동기 도어", img: `${M}/sc-dress.webp` },
  { k: "오피스 / 상업", d: "회의실 / 라운지 공간 분할", sys: "방 분할 시스템 / Cruiser", img: `${M}/sys-cat4.webp` },
  { k: "호텔 / 욕실", d: "객실 욕실 / 샤워부스", sys: "샤워부스 시스템 / Navigator", img: `${M}/sc-shower.webp` },
  { k: "가구 OEM", d: "붙박이장 / 수납장 슬라이딩", sys: "가구 시스템 / Ocean", img: `${M}/eu-furn.webp` },
];

/**
 * 엔터프라이즈 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로. B2B 하십시오체 · 업계 용어(엇갈림 · 연동 · 양개 동기 · 고스트 · 중심축).
 * 머리 → 넓은 사진 → 숫자 → 어떤 파트너이신가요?(5유형) → OPK 코리아가 하는 일 → 쓰는 곳 → 전과 후 → 문 8가지(#system 규격) → 다섯 단계 → 적용 현장 → 파트너 문의 창구 → 띠.
 * 수치 (가) PH-015 — 본사 확정 전. 예전 v3: 네 부품 · 네 가지 길 · 샘플 박스 카드 · OPK 마스터 한 줄
 */
export default function EnterprisePage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "엔터프라이즈", href: "/enterprise" }]}
        tabs={enterpriseNav}
        current="/enterprise"
        en="Enterprise"
        title={
          <>
            문 브랜드와 공장, 건설 현장에
            <br />
            OPK 하드웨어를 공급합니다
          </>
        }
        desc="OPK 시스템을 OPK 코리아가 국내에 공급합니다. 규격표와 샘플 박스, 시공 교육까지 함께 드립니다."
        meta={[
          { k: "샘플 박스", v: "첫 박스 무료" },
          { k: "조합 제안", v: "도면 받고 약 3일" },
          { k: "회신", v: consultTerms.reply.replace(/에$/, "") },
        ]}
      />
      <SubPhoto word="Enterprise" src={`${M}/sys-interior.webp`} alt="OPK 시스템이 들어간 실내 칸막이" />

      <SubStats
        title="OPK 본사 한눈에"
        note="OPK 공식 사이트에 공개된 수치입니다"
        items={[
          { label: "설립", value: "1996", sub: "쓰촨 청두에서 시작" },
          { label: "전문 인력", value: "1,000", unit: "+", sub: "OPK 본사와 OPK Europe" },
          { label: "생산시설", value: "50,000", unit: "㎡", sub: "공장 다섯 구역" },
          { label: "E-Space 개폐 시험", value: "40", unit: "만 회", sub: "SGS, EN1527:2013" },
        ]}
      />

      <EntPaths />

      <SubSplit title="OPK 코리아가 하는 일" img={`${M}/sys-scroll.webp`}>
        <p>OPK 코리아는 주요 레일과 롤러를 국내 재고로 둡니다. 샘플 박스와 규격 검토, 첫 현장 시공 교육도 OPK 코리아가 맡습니다. 한국 공급 사양은 OPK 코리아 규격표를 따릅니다.</p>
        <p>
          <Btn href="/enterprise/resources">규격표 받기</Btn>
        </p>
      </SubSplit>

      <EntFilm />

      <SubCards title="OPK 하드웨어를 쓰는 곳" mobileOne items={BRANDS.map((b) => ({ img: b.img, title: b.name, sub: `${b.sub}. ${b.desc}`, badge: b.href ? "모집" : "사례", href: (b as { href?: string }).href }))} />
      <p className="ent-fine">게재 동의를 받은 곳부터 로고를 공개합니다. 카드 사진은 OPK 제품 예시입니다.</p>

      <EntCompare />
      <EntGroup />

      <section id="system" className="sbx-anchor">
        <SubCards
          title="OPK 하드웨어로 만드는 문 8가지"
          items={SYSTEMS.map((s) => ({ img: cardImage[s.slug] ?? "", title: s.name, sub: `${s.sub} ${s.spec}`, badge: s.spec.split(" / ")[0] }))}
        />
        <SubSplit title="방식별 규격">
          <SubBox title="시스템 구성 (출처: OPK 2025 카탈로그)" rows={liveMethods.map((m) => ({ k: m.name, v: m.specs.map(([k, v]) => `${k} ${v}`).join(" / ") }))}>
            레일과 문짝 조합 표는 자료실에서 조합 규격표로 받으십시오.
          </SubBox>
        </SubSplit>
      </section>

      <EntSteps />

      <SubCards title="이런 현장에 들어갑니다" items={FIELDS.map((f) => ({ img: f.img, title: f.k, sub: `${f.d}. 주로 쓰는 시스템: ${f.sys}`, badge: "현장" }))} />
      <p className="ent-fine">국내 납품 현장은 파트너 동의를 받은 뒤 현장 이름, 수량과 함께 공개합니다.</p>

      <SubSplit title={<>샘플과 견적, 자료 요청을<br />파트너 문의 하나로</>}>
        <p>본 주문 전에 샘플 박스로 확인합니다. 첫 박스는 무료이고, 두 번째 박스부터 실비입니다.</p>
        <SubBox
          title="연락처"
          rows={[
            { k: "OPK 코리아", v: `${contact.corp} / 회신은 ${consultTerms.reply} 드립니다.` },
            { k: "해외 거래: OPK 본사", v: "광둥 OPK 스마트홈 테크놀로지 / 광둥성 중산시 샤오란진 / opk@opk.cc" },
            { k: "해외 거래: OPK Europe", v: "OPK Europe GmbH / Antwerpener Straße 4a, 53842 Troisdorf / info@opk-europe.com" },
          ]}
        />
        <p className="ent-acts">
          <Btn href="/enterprise/contact" look="fill">
            파트너 문의
          </Btn>
          <Btn href="/enterprise/resources">자료실</Btn>
        </p>
      </SubSplit>

      <SubBand
        title="같은 규격으로, 함께 만듭니다"
        desc="업체 유형과 연락처, 명함과 도면을 남기시면 담당자가 연락드립니다."
        img={`${M}/sys-banner.webp`}
        cta={[
          { href: "/enterprise/contact", label: "파트너 문의" },
          { href: "/enterprise/resources", label: "자료실" },
        ]}
      />
    </div>
  );
}
