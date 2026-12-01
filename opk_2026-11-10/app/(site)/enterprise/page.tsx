import type { Metadata } from "next";
import Link from "next/link";
import { cardImage, consultTerms, contact, methods } from "@/content/site";
import RHero from "@/components/r/RHero";
import RHistory from "@/components/r/RHistory";
import RSplit from "@/components/r/RSplit";
import RShowroom from "@/components/r/RShowroom";
import Btn from "@/components/r/Btn";
import EntGroup from "@/components/r/EntGroup";
import EntStats from "@/components/r/EntStats";
import EntBrands from "@/components/r/EntBrands";
import EntBeforeAfter from "@/components/r/EntBeforeAfter";
import ScrollVars from "@/components/r/ScrollVars";
import CoverFx from "@/components/r/CoverFx";
import ScrollCue from "@/components/r/ScrollCue";
import { EntFields, EntPaths, EntProcess, EntSystems } from "@/components/r/EntPaths";
import "../ent-paths.css";
import "../home-r.css";

export const metadata: Metadata = { title: "엔터프라이즈 | OPK" };

/**
 * 11-11: 엔터프라이즈 = 「또 하나의 메인」 — 홈과 같은 부품 · 같은 흐름(액자 → 첫인사 → 30년 → 8가지 → 왜 → 고정 단계 → 띠)에
 * B2B 내용을 넣음. 내용은 OPK 공식 사이트 4곳(opk.cc · opksliding.com · opksystems.com · opkeurope.com) 정리.
 * 사진: public/media/ent (OPK 사이트 실사 · 렌더). 수치는 사이트마다 달라 (가) — 본사 확정 전
 *   직원 1,000~1,300 · 생산시설 5만~10만㎡ · 판매 100~150개국 · 특허 수백~1,000건 → 11-16: 세 사이트 이상이 같은 값으로 (직원 1,000+ · 5만㎡ · 150개국 · 특허 1,000건 가까이 · 발명 104 · 국제 48)
 * 예전 엔터프라이즈 홈: _assets/legacy-pages/enterprise-1105.page.tsx.txt (하위 페이지 파트너 · 시스템 · 자료실 · 마스터 · 문의는 그대로)
 */
const M = "/media/ent";

// 11-19: 화면에 그리지 않던 INTRO · WHY 상수 삭제 (100kg · 「특허 수백 건」 등 화면과 다른 수치가 남아 있어서)

/** 실내 문 · 칸막이 시스템 8가지 (opksystems.com 「室内门隔断系统」 8대 응용) — 그림 · 평면은 가장 가까운 OPK 코리아 방식으로 */
// 11-19: B2B 이름 + 처음 한 번 B2C 이름 괄호, 설명은 하십시오체, 규격은 모든 카드 「문짝 하중 / 문 폭」 두 항목 (methods.specs 기준)
const SYSTEMS = [
  { slug: "perfect-sliding", name: "엇갈림 도어(퍼펙트 슬라이딩)", en: "OVERLAP SLIDING", sub: "한 짝을 밀면 나머지 문짝이 한쪽으로 겹쳐 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" }, // (가) PH-030 하중
  { slug: "two-panel-sliding", name: "연동 도어(2연동 슬라이딩)", en: "LINKAGE", sub: "두 짝이 함께 움직여 같은 폭에서 더 넓게 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" },
  { slug: "bi-parting-sliding", name: "양개 동기 도어(양개 슬라이딩)", en: "SYNCHRONIZED", sub: "가운데에서 양쪽으로 함께 열립니다.", spec: "문짝 80kg 이하 / 문 폭 600mm 이상" },
  { slug: "pocket", name: "포켓 도어", en: "POCKET", sub: "열면 문짝이 벽 속 포켓으로 들어갑니다.", spec: "문짝 80kg 이하 / 문 폭 630mm 이상" },
  { slug: "hidden-hanger", name: "고스트 도어(행거도어)", en: "GHOST", sub: "바닥 레일 없이 천장 레일에 매달립니다.", spec: "문짝 60kg 이하 / 문 폭 600mm 이상" },
  { slug: "swing", name: "여닫이 도어", en: "SWING", sub: "문틀에 다는 얇은 프레임 여닫이입니다.", spec: "문짝 80kg 이하 / 문 폭 300mm 이상" },
  { slug: "pivot", name: "중심축 도어(피벗도어)", en: "CENTRAL AXIS", sub: "문 가운데 축으로 돕니다.", spec: "문짝 80kg 이하 / 문 폭 600~1,600mm" },
  { slug: "folding", name: "폴딩 도어", en: "FOLDING", sub: "다 접으면 입구 폭 대부분이 열립니다.", spec: "문짝 40kg 이하 / 문짝 폭 400~800mm" },
];

export default function EnterprisePage() {
  return (
    <div className="rh ent-home">
      {/* 11-19: 첫 화면 다시 예전 결(RHero) — 사진 가득 · 왼쪽 아래 큰 제목 · 설명 · 선 알약 「파트너 문의」, 오른쪽 아래 OPK ENTERPRISE 표지, 왼쪽 아래 사진 넘김 막대. 문구는 11-19 B2B 검수본 */}
      <RHero
        slides={[`${M}/sys-interior.webp`, `${M}/sys-furn.webp`, `${M}/eu-build.webp`, `${M}/sys-banner.webp`]}
        lead={["OPK 시스템을 OPK 코리아가 국내에 공급합니다.", "규격표와 샘플 박스, 시공 교육까지 함께 드립니다."]}
        title={["문 브랜드와 공장, 건설 현장에", "OPK 하드웨어를 공급합니다"]}
        mark={["OPK ENTERPRISE", "WE DEFINE HARDWARE TECHNOLOGY"]}
        word="Built to move."
        badge={null}
        cta={{ href: "/enterprise/contact", label: "파트너 문의" }}
        staged={false}
        short
      />
      {/* 11-19: 숫자 줄을 첫 화면 바로 아래로(파트너 구간과 순서 바꿈) — 첫 화면을 줄여 들어오자마자 숫자까지 한 화면에 */}
      {/* (가) PH-015 회사 수치 · 「공장 다섯 구역」 — 본사 확인 전 */}
      <EntStats
        items={[
          { to: 1996, from: 1900, label: "설립", note: "쓰촨 청두에서 시작" },
          { to: 1000, comma: true, unit: "+", label: "전문 인력", note: "OPK 본사와 OPK Europe" },
          { to: 50000, comma: true, unit: "㎡", label: "생산시설", note: "공장 다섯 구역" },
          { to: 150, label: "국가 / 지역", note: "OPK 브랜드 공급" },
          { to: 40, unit: "만 회", label: "E-Space 개폐 시험", note: "SGS, EN1527:2013" },
        ]}
      />
      {/* 11-18: gak 「어떤 파트너이신가요?」 — 하시는 일(5유형)을 고르면 받을 수 있는 것 · 자료로 바로 */}
      <EntPaths />
      {/* 11-16: 첫인사(세로 사진 · 가운데 글 · 오른쪽 서명)가 넓은 화면에서 비어 보여 → 홈 쇼룸 구간처럼 사진 반 · 글 반 */}
      <RSplit
        img={`${M}/sys-scroll.webp`}
        kicker="OPK KOREA"
        title="OPK 코리아가 하는 일"
        /* (가) PH-032 국내 재고 · PH-082 교육 · PH-037 한국 공급 사양 */
        text="OPK 코리아는 주요 레일과 롤러를 국내 재고로 둡니다. 샘플 박스와 규격 검토, 첫 현장 시공 교육도 OPK 코리아가 맡습니다. 한국 공급 사양은 OPK 코리아 규격표를 따릅니다."
        cta={{ href: "/enterprise/system", label: "시스템 & 하드웨어" }}
        sub={{ href: "/enterprise/resources", label: "규격표 받기" }}
      />

      <RHistory
        img={`${M}/sys-scroll.webp`}
        kicker="HISTORY"
        words={[["30년", "동안"], ["문", "하드웨어를", "만든", "회사"]]}
        video="/media/de/perfect-europe.mp4"
        desc="OPK 본사(중국 광둥 중산)와 OPK Europe(독일)에서 문 하드웨어를 만듭니다. 댐핑 롤러 하나에서 시작한 기술이 문 전체를 움직이는 시스템이 됐습니다."
        more={{ href: "/brand/company", label: "OPK 회사 소개(소비자 페이지)" }}
        cols={[]}
        part="intro"
      />

      {/* 11-16: OPK를 쓰는 기업 · 브랜드 — 위로 올림(30년 영상 다음) — 큰 카드 (가) PH-039 로고 · 게재 동의 */}
      <EntBrands
        title="OPK 하드웨어를 쓰는 곳"
        note="게재 동의를 받은 곳부터 로고를 공개합니다. 카드 사진은 OPK 제품 예시입니다."
        items={[
          { name: "Holike 好莱客", sub: "중국 / 맞춤 가구", desc: "붙박이장과 수납장 슬라이딩에 OPK 롤러를 씁니다. OPK에 공급사 최우수 품질상을 준 브랜드입니다.", img: `${M}/sc-dress.webp` },
          { name: "Vison 维尚", sub: "중국 / 맞춤 가구 그룹", desc: "중국 대형 맞춤 가구 그룹입니다. 2015년 OPK에 공급사 품질상을 줬습니다.", img: `${M}/sc-bed.webp` },
          // 11-16: OPK Europe 기사(opkeurope.com · opksliding.com)에 이름이 나온 사례 · 협력사
          { name: "Tischlerei Bradt", sub: "독일 데트몰트 / 목공소", desc: "OPK Spaceship 키트로 침실 슬라이딩 도어를 달았습니다. 크고 두께가 다른 문짝도 양쪽 끝에서 속도를 줄여 멈춥니다.", img: `${M}/eu-build.webp` },
          { name: "Fall-out Tattoo-Studio", sub: "독일 헤센 뮌츠바흐 / 타투 스튜디오", desc: "OPK E-Space 자석 구동 문에 CleanSwitch를 달았습니다. 손잡이를 만지지 않고 손짓으로 문을 엽니다.", img: `${M}/news/contactless.webp` },
          { name: "Planet", sub: "스위스 / 문 하단 실(seal)", desc: "OPK Spaceship Q에 Planet의 하강 실을 더한 미닫이입니다. 소리를 최대 32dB(A) 줄입니다(Planet / OPK Europe 발표).", img: `${M}/news/spaceship-q.webp` },
          { name: "한국 파트너 브랜드", sub: "한국 / 모집 중", desc: "한국에서 OPK 시스템으로 문을 만들 첫 파트너 브랜드를 찾습니다. 규격표와 카탈로그, 판매 자료를 함께 드립니다.", img: `${M}/sc-living.webp`, href: "/enterprise/partners" },
        ]}
      />

      {/* 11-16: 도입 전 · 후 — 브랜드 카드 다음 */}
      <EntBeforeAfter />

      {/* 숫자 · 제품 라인 · 연구원 · 연혁 — 네 사이트 내용 정리 */}
      {/* 11-16: 중산 · 사람 · 유럽 세 칸 — 영상 바로 아래서 「걸어온 길」 바로 위로 옮김 (큰 제목은 숫자 대신 이야기로, 높이 3/4) */}
      {/* 11-18: 중산 · 직접 만드는 손 · 독일 세 칸(RHistory cols) 뺌 */}
      <EntGroup />


      {/* 11-16: 뉴스 — 최근 5개(한 줄), 전체는 /enterprise/news. 쇼룸 띠 · 공간 구간은 서로 덮으며 이어져서(margin-top 음수) 그 사이에 두면 겹침 → 브랜드 다음에 */}
      {/* 11-16: 뉴스는 브랜드 › OPK 소식으로 옮김 */}

      {/* 11-18: 흩어졌다 모이는 8 systems to build(RMethods) → gak 단순 4열 격자 — 문 이름 · 한 줄 설명 · 어울리는 곳 */}
      <EntSystems cards={SYSTEMS.map((x) => ({ slug: x.slug, name: x.name, sub: x.sub, spec: x.spec, fits: methods.find((m) => m.slug === x.slug)?.fits ?? [], img: cardImage[x.slug] }))} />

      {/* 11-16: 「왜 OPK 하드웨어일까?」 삭제 · 파트너 구간은 홈 공간처럼 아이콘을 눌러 바꾸기 */}
      {/* 11-16: 파트너 다섯 유형 한눈에 — 한 줄에 나란히 */}
      {/* 11-18: 「함께 만드는 파트너」(EntPartnerGrid, 위 EntPaths 와 겹침) → gak 거래 시작 다섯 단계 · 바로 아래 적용 현장 */}
      <EntProcess />
      <EntFields />

      <RShowroom
        label="PARTNERSHIP"
        left={["본 주문 전에 샘플 박스로 확인합니다", "첫 박스는 무료이고, 두 번째 박스부터 실비입니다."]} /* (가) PH-027 */
        big={["OPK", "PARTNERS"]}
        right={["샘플과 견적, 자료 요청을", "파트너 문의 하나로 받습니다."]}
        img={`${M}/sys-interior.webp`}
        card={{
          title: "파트너 문의",
          rows: [
            // 11-19 B2B 3단계: 한국 연락 방법을 첫 줄로, 해외 두 곳은 「해외 거래」로 (연락처는 PH-004 확정 전이라 문구로)
            { k: "OPK 코리아", v: <>{contact.corp}<br />한국 공급 문의는 [파트너 문의]로 받습니다. 회신은 {consultTerms.reply} 드립니다.</> },
            { k: "해외 거래: OPK 본사 (중국 광둥 중산)", v: <>광둥 OPK 스마트홈 테크놀로지<br />광둥성 중산시 샤오란진<br />opk@opk.cc</> },
            { k: "해외 거래: OPK Europe (독일)", v: <>OPK Europe GmbH<br />Antwerpener Straße 4a, 53842 Troisdorf<br />info@opk-europe.com</> },
          ],
          acts: (
            <>
              <Btn href="/enterprise/contact" look="fill">파트너 문의</Btn>
              <Btn href="/enterprise/resources">자료실</Btn>
              <Link href="/enterprise/master" className="rw-link">
                OPK 마스터 안내
              </Link>
            </>
          ),
        }}
      />

      <ScrollVars />
      <CoverFx />
      <ScrollCue />
    </div>
  );
}
