import Link from "next/link";
import { brandFacts, designs, wideImage, liveMethods, showroom, smoothStory, SPACES } from "@/content/site";
import HomeHero from "@/components/c/HomeHero";
import SmoothProcess from "@/components/c/SmoothProcess";
import Paths from "@/components/c/Paths";
import DoorStage from "@/components/c/DoorStage";
import StackRows from "@/components/c/StackRows";
import { SubBox, SubCards, SubSplit } from "@/components/site/sub";

/**
 * 홈 — 천만문화재단 메인 · 서브페이지 구성으로 새로 (예전 풀페이지 홈: components/FullPageHome.tsx, _assets/legacy-pages)
 * 사진이 채운 큰 영문 글줄 + 넓은 사진 → 문 방식 카드 → OPK 한눈에(큰 숫자) → 왜 부드럽지(왼쪽 제목 · 오른쪽 상자) → 공간별 디자인 → 쇼룸 띠
 */
/** 「왜 이렇게 부드럽지?」 줄마다 오른쪽 키워드 — 그 질문을 만드는 부품 · 성질 (makervil Service 구간의 오른쪽 목록 자리) */
const SMOOTH_TAGS = [
  ["소프트 클로징 댐퍼", "양방향 감속", "끝에서 천천히", "부딪힘 없음"],
  ["연동 장치", "3~6연동", "한 짝으로 여러 짝", "힘이 거의 들지 않음"],
  ["천장 매립 레일", "천장 홈 18mm", "문턱 없는 바닥", "히든 하드웨어"],
  ["정밀 롤러", "베어링 휠", "8~11mm 유리", "가벼운 손끝"],
];

export default function Home() {
  const bySpace = SPACES.slice(0, 4).map((s) => designs.find((d) => d.space === s)!).filter(Boolean);
  return (
    <div className="sub home">
      <HomeHero
        slides={["/media/generated/sliding-wide.webp", "/media/generated/biparting-wide.webp", "/media/generated/gallery-wide.webp", "/media/generated/pivot-wide.webp"]}
        words={["Open", "Slide", "Close softly"]}
        lines={["한 번 달면,", "더는 신경 쓰지 않는 문"]}
      />

      <DoorStage
        title="여는 방식으로 고르는 문"
        more={{ href: "/doors", label: "문 방식 전체" }}
        doors={liveMethods.map((m) => ({ slug: m.slug, name: m.name, alias: m.alias, how: m.how, lead: m.lead, fits: m.fits, href: `/doors/${m.slug}`, img: wideImage[m.slug] ?? "" }))}
      />

      <SmoothProcess
        lead="30년 동안,"
        rest="문을 움직이는 부품을 직접 만들어 온 회사가 이제 한국에서 문을 만듭니다."
        steps={[
          { value: "1996", unit: "년", title: brandFacts[0].label, desc: brandFacts[0].note, img: "/media/generated/history-origin.webp" },
          { value: "30", unit: "년", title: brandFacts[1].label, desc: brandFacts[1].note, img: "/media/generated/history-craft.webp" },
          { value: String(liveMethods.length), unit: "가지", title: "여는 방식", desc: "슬라이딩부터 피벗 · 여닫이까지", img: "/media/generated/history-methods.webp" },
          { value: brandFacts[2].value, title: brandFacts[2].label, desc: `${showroom.status} · 예약제`, img: "/media/generated/history-showroom.webp" },
        ]}
        link={{ href: "/brand/company", label: "회사 소개" }}
      />

      <StackRows
        lead={<><b>왜 이렇게 부드럽지?</b> 밀면 미끄러지고, 끝에서는 천천히 멈춥니다. 그 부드러움은 눈에 보이지 않는 곳에서 만들어집니다.</>}
        rows={smoothStory.map((s, i) => ({ title: s.q, desc: s.a, img: s.photo, sketch: (["damper", "synchro", "concealed-rail", "roller"] as const)[i], tags: SMOOTH_TAGS[i] ?? [] }))}
        link={{ href: "/brand#smooth", label: "OPK 이야기 보기" }}
      />

      <SubCards
        title="공간으로 찾아보기"
        link={{ href: "/doors", label: "도어 전체" }}
        items={bySpace.map((d) => ({ img: d.image.src, title: `${d.space} · ${d.name}`, sub: d.mood, href: `/doors/${d.method}/${d.slug}`, badge: d.space }))}
      />

      <Paths
        cols={[
          { en: ["Doors &", "Design"], ko: "여는 방식과 공간으로, 우리 집에 맞는 문을 고릅니다.", img: "/media/doors/perfect-sliding-2.jpg", links: [{ href: "/doors", label: "도어 보기" }, { href: "/doors/perfect-sliding", label: "퍼펙트 슬라이딩" }] },
          { en: ["Story &", "Care"], ko: "1996년부터 직접 만들어 온 회사가, 달고 난 뒤까지 책임집니다.", img: "/media/generated/precision-detail.webp", links: [{ href: "/brand", label: "OPK 이야기" }, { href: "/brand/care", label: "끝까지 책임" }] },
          { en: ["Visit &", "Consult"], ko: "가격표 대신, 파주 쇼룸에서 실물로 열어 보고 고릅니다.", img: "/media/generated/gallery-wide.webp", links: [{ href: "/showroom/consult", label: "방문 · 상담 신청" }, { href: "/showroom", label: "쇼룸 안내" }] },
        ]}
      />
    </div>
  );
}
