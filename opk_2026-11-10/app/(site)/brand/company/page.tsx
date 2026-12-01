import type { Metadata } from "next";
import Link from "next/link";
import { manufacturing, consultTerms } from "@/content/site";
import { CoHero, CoStack } from "@/components/b/Company";
import { CoFacts, CoFlow, CoKorea, CoNow } from "@/components/b/CompanyConsumer";
import ScrollVars from "@/components/r/ScrollVars";
import "../../home-r.css";
import "../../brand-story.css";
import "../../brand-pages.css";
import "../../company-plus.css";

export const metadata: Metadata = { title: "회사 | OPK" };

/**
 * 11-11: 브랜드 › 회사 — 새 포맷 (메인 · OPK 이야기와 다른 결)
 * 거대한 「30」 속 공장 사진 → 글자 속으로 들어가며 한 문장 (CoHero) → 공정 카드가 한 장씩 쌓임 (CoStack)
 * → 초록 숫자 띠 (CoFacts, gak) → (11-18: 중산 · 독일 · 파주 CoPlaces 뺌 — 소비자에게 필요 없는 정보) → 한국에서 직접 책임지는 회사(CoKorea) (11-18: 로드맵 CoRoad 뺌) → 끝 화면.
 * 수치는 OPK 공식 사이트 기준 (가) — 본사 확정 전. 예전 서브페이지형 · 「걸어온 길」 ⊃ 타임라인은 OPK 이야기 연대기로 대신
 */
export default function BrandCompanyPage() {
  return (
    <div className="bs">
      <CoHero
        img="/media/factory/f-2.jpg"
        alt="OPK 본사 공장에서 금형을 다듬는 작업자들"
        big="30"
        kicker="ABOUT OPK"
        title={["1996년부터 문 부품을", "만들어 온 회사"]}
        desc="롤러와 레일 같은 부품은 중국 광둥 중산의 OPK 본사가 만들어요. 한국에서는 OPK 코리아가 상담부터 A/S까지 맡아요." /* 08 #1 #2 */
      />

      <CoStack head={["설계부터 조립까지", "한 공장에서"]} items={manufacturing} />
      {/* 11-18: 숫자 줄(EntStats) → gak 초록 띠 「그래서」 숫자 — 숫자마다 소비자에게 무엇이 좋은지 한 줄 */}
      {/* (가) PH-015 — 11-19: 엔터프라이즈(enterprise/page.tsx)와 같은 값으로 맞춤 */}
      <CoFacts
        items={[
          { v: "7년", k: "단종 뒤 부품 공급", so: "모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." } /* 08 #7 (가) PH-036 — 30년은 첫 화면에 있어 뺌 */,
          { v: "1,000명+", k: "일하는 사람", so: "설계, 금형, 검사를 맡는 사람이 따로 있어요." },
          { v: "50,000㎡", k: "생산 시설", so: "축구장 7개쯤 되는 넓이에서 부품을 만들어요." },
          { v: "약 1,000건", k: "국내외 특허", so: "끝에서 천천히 멈추는 장치처럼 직접 개발한 기술이 들어가요." },
        ]}
      />

      {/* 11-18 dasom-v2: gak 「문이 우리 집까지 오는 길」 — 중산 · 독일 단계는 빼고, 쇼룸 → 실측 → 설치 → A/S (OPK MASTER 앱 흐름과 같은 말) */}
      {/* 11-18: gak 그대로 — 중산(만듦) → 독일(시험) → 파주(봄) → 우리 집(설치) → 그 뒤(A/S) */}
      <CoFlow
        head={["우리 집에 문이 달리기까지", "다섯 단계"]}
        steps={[
          { k: "중산", en: "MAKE", t: "부품은 본사에서 만들어요", d: "롤러와 레일은 중국 광둥 중산의 OPK 본사에서 만들어 보내요.", img: "/media/chron/c2000.webp" },
          { k: "본사", en: "TEST", t: "본사 기준으로 시험해요", d: "부품과 시스템은 OPK 본사 기준으로 여닫기 시험을 해요." /* 11-19 08 #10: /brand 「본사 자체 시험 기준」과 맞춤 (가) PH-056 */, img: "/media/chron/c2017.webp" },
          { k: "상담", en: "CONSULT", t: "상담하고 실측 날짜를 잡아요", d: "상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요." /* 08 #12 (가) PH-010 · PH-011 */, img: "/media/generated/history-showroom.webp" },
          { k: "우리 집", en: "INSTALL", t: "OPK 마스터가 달아요", d: "OPK 마스터(OPK 교육을 마친 시공 기사)가 집에 와서 치수를 재고, 그 크기대로 만든 문을 달아요. 실측부터 설치까지 2~3주쯤 걸려요.", img: "/media/guide/step-install.webp" }, // (가) PH-057
          { k: "그 뒤", en: "CARE", t: "QR로 A/S를 접수해요", d: "문에 붙은 QR을 찍으면 우리 집 설치 정보가 뜨고, 그 화면에서 A/S를 접수해요.", img: "/media/guide/step-care.webp" },
        ]}
      />
      <CoKorea />
      {/* 11-18: gak 「지금, 이렇게 시작할 수 있어요」 — 쇼룸 · 상담 · 맞는 문 찾기 사진 카드 */}
      <CoNow />

      <section className="be" data-rv aria-label="OPK 코리아 상담 안내">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/generated/gallery-wide.webp" alt="" loading="lazy" />
        <div className="be-in">
          <p className="be-k">OPK KOREA</p>
          <h2>
            {/* 08 #26: /brand 끝 화면과 같은 말 대신 회사 페이지답게 「누구에게 연락하나」로 */}
            궁금한 건
            <br />
            <b>OPK 코리아에 물어보세요</b>
          </h2>
          <p>상담을 남기면 {consultTerms.reply} 연락드려요. 파주 쇼룸 오픈 일정도 먼저 알려 드려요.</p>
          <div className="be-acts">
            <Link href="/showroom/consult">상담 신청 →</Link>
            <Link href="/brand/care">끝까지 책임 자세히</Link>
          </div>
        </div>
      </section>

      <ScrollVars />
    </div>
  );
}
