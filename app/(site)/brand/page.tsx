import type { Metadata } from "next";
import { careTerms, consultTerms, systemParts } from "@/content/site";
import SubHead from "@/components/site/SubHead";
import { SubBand, SubPager, SubPhoto, SubSplit, SubStats } from "@/components/site/sub";
import { BRAND_TABS } from "@/components/site/brandTabsNav";
import { thumb } from "@/components/site/thumb";
import { BrandAfter, BrandChron, BrandCompare, type ChronItem } from "@/components/c/BrandParts";

export const metadata: Metadata = { title: "OPK 이야기 | OPK" };

/** 기획 연대기 — 연혁 1993 · 2003 · 2007 은 OPK 공식 사이트(opk.cc) 기준, 1996 · 2026 외는 본사 확인 전 (가) */
const CHRON: ChronItem[] = [
  { y: "1993", en: "Handmade", t: "손으로 만든 첫 롤러", d: "창업자가 손으로 슬라이딩 롤러를 만들고 첫 국가 특허를 받았어요.", img: "/media/chron/c1993.webp", so: "롤러 같은 작은 부품부터 OPK가 만들어요." },
  { y: "1996", en: "Founded", t: "청두에 세운 부품 회사", d: "쓰촨 청두에 공장을 세우고 문을 움직이는 부품 회사로 시작했어요.", img: "/media/chron/c1996.webp" },
  { y: "2000", en: "Zhongshan", t: "부품 공장이 모인 중산으로", d: "광둥 중산으로 공장을 옮겼어요. 금속 겉면에 막을 입혀 녹을 막는 설비도 이때 갖췄어요.", img: "/media/chron/c2000.webp", so: "표면 처리도 직접 해요. 습기가 있어도 잘 녹슬지 않아요." },
  { y: "2007", en: "Brand", t: "OPK라는 이름", d: "OPK 상표를 등록하고 이듬해 브랜드를 정식으로 내놓았어요.", img: "/media/chron/c2007.webp" },
  { y: "2009", en: "Damping", t: "끝에서 천천히", d: "모든 롤러에 끝에서 천천히 멈추는 장치를 넣었어요.", img: "/media/chron/c2009.webp", so: "세게 밀어도 끝에서 속도를 줄여 천천히 멈춰요." },
  { y: "2017", en: "Europe", t: "독일에 세운 OPK Europe", d: "독일 트로이스도르프에 OPK Europe을 세우고 유럽 시장에 나섰어요.", img: "/media/chron/c2017.webp" },
  { y: "2022", en: "Perfect System", t: "보이지 않는 시스템", d: "장치를 모두 숨긴 Perfect System을 내놓았어요. 한 짝을 밀면 최대 10짝이 함께 움직여요.", img: "/media/chron/c2022.webp", so: "레일과 장치가 문틀 안에 숨어 보이지 않아요." },
  { y: "2026", en: "Korea", t: "OPK 코리아", d: "한국 법인 OPK 코리아를 세웠어요.", img: "/media/chron/c2026.webp", so: "A/S 접수는 OPK 코리아가, 실측과 설치는 OPK 마스터가 맡아요." },
];

const PART_EN = ["Frame", "Glass", "Motion", "Handle"];

/**
 * 브랜드 › OPK 이야기 — 11-23 기획(dasom-v2) 구성 · 문구를 v3 결로.
 * 머리 → 넓은 사진 → 연대기 8 → 편집 세 쪽(조용히 닫히는 문 / 문 자리부터 / 직접 만드는 부품 + 숫자) → 네 가지(#smooth)
 * → 숫자로 보는 OPK 문 → 일반 중문과 비교 → 달고 난 뒤의 약속 → 쇼룸 띠.
 * 예전 v3: 「왜 이렇게 부드럽지?」 다섯 문답(홈 「왜」 구간에 있음) · 한국 계획 표(확정 전이라 기획에서도 뺌). 기획의 스크롤 효과(문 열림 · 가로 연대기)는 v3 격자로 정리
 */
export default function BrandPage() {
  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "브랜드", href: "/brand" }, { label: "OPK 이야기", href: "/brand" }]}
        tabs={BRAND_TABS}
        current="/brand"
        en="OPK Story"
        title={
          <>
            한 번 달면,
            <br />
            더는 신경 쓰지 않는 문
          </>
        }
        desc="OPK는 문을 움직이는 부품부터 만들어요. 창업자가 손으로 만든 롤러 하나가 150개 국가와 지역에 공급하는 시스템이 됐어요."
        meta={[
          { k: "첫 롤러", v: "1993" },
          { k: "회사", v: "1996" },
          { k: "공급", v: "150개 국가와 지역" },
        ]}
      />
      <SubPhoto word="OPK Story" src="/media/home/space.jpg" alt="OPK 시스템이 달린 거실" />

      <BrandChron title={<>롤러 하나에서<br />시작한 30년</>} note="1993년 손으로 만든 롤러부터 2026년 OPK 코리아까지예요." items={CHRON} />

      <SubSplit title={<>화려한 문보다,<br />조용히 닫히는 문을</>} img="/media/editorial/ed-close.webp">
        <p className="bx-en">Not louder, but softer.</p>
        <p>OPK는 장식보다 매일 여닫을 때 가볍고 조용한 것을 먼저 챙겨요.</p>
        <p>
          <b>그래서 30년 동안 문을 움직이는 부품부터 만들어 왔어요.</b>
        </p>
        <figure className="bx-wide">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb("/media/editorial/ed-light.webp")} alt="물결 유리를 지난 빛이 벽에 남긴 줄무늬" loading="lazy" />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
        </figure>
      </SubSplit>

      <SubSplit title={<>문 자리부터 재고<br />방식을 정해요</>} img="/media/editorial/ed-room.webp">
        <p className="bx-en">Designed for your space.</p>
        <p>입구의 폭과 높이, 옆 벽의 여유, 바닥 상태까지 살펴요. 그다음 우리 집에 맞는 여는 방식을 함께 정해요.</p>
        <p>집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요.</p>{/* (가) PH-011 */}
      </SubSplit>

      <SubSplit title={<>롤러와 레일도<br />OPK가 만들어요</>}>
        <p className="bx-en">Made in-house, made to last.</p>
        <p>롤러와 레일처럼 문 안과 위에 숨은 부품, 그리고 프레임을 OPK가 설계하고 만들어요. 실측과 설치는 OPK 마스터(OPK 교육을 마친 시공 기사)가 맡아요.</p>
        <ul className="bx-trio">
          {[
            { img: "/media/editorial/ed-roller.webp", k: "롤러", v: "바퀴와 베어링", alt: "정밀 롤러를 손으로 살펴보는 모습" },
            { img: "/media/editorial/ed-profile.webp", k: "프레임", v: "레일과 문틀", alt: "알루미늄 프레임 단면" },
            { img: "/media/editorial/ed-measure.webp", k: "실측과 설치", v: "시공 기사가 직접", alt: "입구 폭을 재는 설치 장면" },
          ].map((x) => (
            <li key={x.k}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(x.img)} alt={x.alt} loading="lazy" />
                <figcaption className="sg-note">AI 연출 이미지</figcaption>
              </figure>
              <b>{x.k}</b>
              <span>{x.v}</span>
            </li>
          ))}
        </ul>
      </SubSplit>


      <section id="smooth" className="sbx-anchor">
        <SubStats
          title="문 한 짝을 이루는 네 가지"
          note="OPK는 네 가지를 처음부터 하나의 시스템으로 설계해요"
          link={{ href: "/doors", label: "문 방식 보기" }}
          items={systemParts.map((p, i) => ({ label: PART_EN[i] ?? p.key, value: p.b2c.name, sub: p.b2c.desc }))}
        />
      </section>

      <SubStats
        title="숫자로 보는 OPK 문"
        note="시험 수치는 OPK 본사 자체 시험 기준이에요"
        items={[
          { label: "여닫기 시험 (Perfect System 기준)", value: "100,000", unit: "회", sub: "하루 열 번씩 27년 넘게 여닫는 횟수를 시험했어요." },
          { label: "유리 두께", value: "8~11", unit: "mm", sub: "OPK 문에 들어가는 유리는 모두 강화유리예요." },
          { label: "문 한 짝 최대 무게", value: "80", unit: "kg", sub: "바퀴가 무게를 받아서 손으로 밀 수 있어요. 행거도어는 60kg, 폴딩도어는 40kg까지예요." },
          { label: "함께 움직이는 문짝", value: "10", unit: "짝", sub: "한 짝만 밀면 최대 10짝이 차례로 따라와요." },
        ]}
      />

      <BrandCompare />
      <BrandAfter warranty={careTerms.warranty.split(" (")[0]} />

      <SubPager next={{ href: "/brand/company", label: "회사" }} />
      <SubBand
        title="쇼룸이 열리기 전에도 상담할 수 있어요"
        desc={`파주 쇼룸은 오픈 준비 중이에요. 상담을 신청하면 ${consultTerms.reply} 연락드리고, 오픈 일정도 먼저 알려 드려요.`}
        img="/media/generated/gallery-wide.webp"
        cta={[
          { href: "/showroom/consult", label: "상담 신청" },
          { href: "/doors", label: "문 방식 전체 보기" },
        ]}
      />
    </div>
  );
}
