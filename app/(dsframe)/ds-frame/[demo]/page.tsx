import { notFound } from "next/navigation";
import Btn from "@/components/r/Btn";
import { SubBox, SubCards, SubSecHead, SubStats } from "@/components/site/sub";
import { BadgeDemo, CalloutDemo, ChipTabsDemo, CheckboxDemo, CompareDemo, SelectDemo, TabsDemo, TextFieldDemo } from "@/components/ds/demos-client";
import GHeader from "@/components/g/GHeader";
import ForceOn from "@/components/ds/ForceOn";
import CompareTray from "@/components/c/CompareTray";
import { MethodFaq } from "@/components/c/MethodGuide";
import { methodGuide } from "@/content/methodGuide";
import { designs, getMethod } from "@/content/site";
import { SCENES } from "@/components/ds/scenes";
import { SCENES_B1 } from "@/components/ds/scenes-b1";
import { SCENES_B2 } from "@/components/ds/scenes-b2";
import { SCENES_B3 } from "@/components/ds/scenes-b3";
import { SCENES_B4 } from "@/components/ds/scenes-b4";
import { SCENES_B5 } from "@/components/ds/scenes-b5";
import { SCENES_C1 } from "@/components/ds/scenes-c1";
import { SCENES_C2 } from "@/components/ds/scenes-c2";
import { SCENES_C3 } from "@/components/ds/scenes-c3";
import { THUMBS } from "@/components/ds/thumbs";

/** /ds 컴포넌트 문서의 실제 부품 미리보기 — 주소 하나에 장면 하나 */
const living = designs.filter((d) => d.space === "거실").slice(0, 4);
const cards = (motion: boolean) =>
  living.map((d) => ({
    img: d.image.src,
    title: d.name,
    sub: d.mood,
    href: `/doors/${d.method}/${d.slug}`,
    badge: getMethod(d.method)?.name.replace(/\s*도어$/, ""),
    cmp: `${d.method}/${d.slug}`,
    ...(motion ? { motion: d.method, motionName: getMethod(d.method)?.name } : {}),
  }));

const DEMOS: Record<string, React.ReactNode> = {
  ...SCENES,
  ...SCENES_B1,
  ...SCENES_B2,
  ...SCENES_B3,
  ...SCENES_B4,
  ...SCENES_B5,
  ...SCENES_C1,
  ...SCENES_C2,
  ...SCENES_C3,
  ...THUMBS,
  "button-looks": (
    <>
      <p className="dsf-label">line — 흰 바탕 기본</p>
      <div className="dsf-row">
        <Btn href="/showroom/consult">상담 신청</Btn>
        <Btn href="/doors">문 방식 보기</Btn>
      </div>
      <p className="dsf-label">fill — 한 화면의 주요 행동</p>
      <div className="dsf-row">
        <Btn href="/showroom/consult" look="fill">
          상담 신청
        </Btn>
      </div>
      <p className="dsf-label">light — 사진, 검정 구간 위</p>
      <div className="dsf-dark">
        <Btn href="/doors" look="light">
          문 방식 보기
        </Btn>
      </div>
      <p className="dsf-label">외부 링크 — 화살표가 ↗ 로</p>
      <div className="dsf-row">
        <Btn href="https://map.naver.com" external>
          지도 보기
        </Btn>
      </div>
      <p className="dsf-label">button 요소 — 폼 제출, 패널 열기</p>
      <div className="dsf-row">
        <button type="button" className="btn2 btn2-fill">
          <span className="btn2-t">구성 바꿔 보기</span>
          <span className="btn2-a" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </span>
        </button>
      </div>
    </>
  ),
  "chip-tabs": <ChipTabsDemo />,
  tabs: <TabsDemo />,
  "text-field": <TextFieldDemo />,
  checkbox: <CheckboxDemo />,
  card: <SubCards title="거실 디자인" link={{ href: "/doors/spaces/living", label: "거실 문 모두 보기" }} items={cards(false)} />,
  "door-card": <SubCards title="거실 디자인" items={cards(true)} />,
  "section-head": (
    <div className="sg-sec">
      <SubSecHead title="이런 점은 미리 보세요" note="달고 나서 아쉬울 수 있는 점부터 적었어요" link={{ href: "/doors", label: "문 방식 보기" }} />
    </div>
  ),
  header: (
    <div className="dsf-header dsf-header-drop">
      <GHeader />
      <ForceOn items={[{ sel: ".dsf-header-drop .gh", cls: "drop" }]} />
      
    </div>
  ),
  select: <SelectDemo />,
  stats: (
    <SubStats
      title="숫자로 보는 OPK 본사"
      note="숫자마다 우리 집에 무엇이 좋은지 한 줄씩 적었어요"
      items={[
        { label: "단종 뒤 부품 공급", value: "7", unit: "년", sub: "모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요." },
        { label: "일하는 사람", value: "1,000", unit: "명+", sub: "설계, 금형, 검사를 맡는 사람이 따로 있어요." },
        { label: "생산 시설", value: "50,000", unit: "㎡", sub: "설계부터 조립까지 한곳에서 해요." },
        { label: "국내외 특허", value: "약 1,000", unit: "건", sub: "끝에서 천천히 멈추는 장치처럼 직접 개발한 기술이 들어가요." },
      ]}
    />
  ),
  accordion: (
    <>
      <MethodFaq g={methodGuide["pocket"]} />
      <div className="g4" style={{ marginTop: 40 }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <SubBox title="포켓도어 사양 (사이트 데이터)" rows={(getMethod("pocket")?.specs ?? []).map(([k, v]) => ({ k, v }))} />
        </div>
      </div>
    </>
  ),
  badge: <BadgeDemo />,
  callout: <CalloutDemo />,
  compare: (
    <>
      <CompareDemo items={living.map((d) => ({ id: `${d.method}/${d.slug}`, name: d.name }))} />
      <CompareTray />
    </>
  ),
};

export function generateStaticParams() {
  return Object.keys(DEMOS).map((demo) => ({ demo }));
}

export default async function Demo({ params }: { params: Promise<{ demo: string }> }) {
  const { demo } = await params;
  const node = DEMOS[demo];
  if (!node) notFound();
  return node;
}
