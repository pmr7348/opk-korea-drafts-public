import { cardHover, cardImage, consultTerms, designs, designsOf, liveMethods, methodKeyword, methodShots, showroom, smoothStory, SPACE_INFO, SPACES } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import RSplit from "@/components/r/RSplit";
import RPrologue from "@/components/r/RPrologue";
import RMethods from "@/components/r/RMethods";
import RSmoothCards from "@/components/r/RSmoothCards";
import RSpaceTabs from "@/components/r/RSpaceTabs";
import RShowroom from "@/components/r/RShowroom";
import EntNews from "@/components/r/EntNews";
import { news } from "@/content/news";
import ScrollVars from "@/components/r/ScrollVars";
import TopSlides from "@/components/r/TopSlides";
import CoverFx from "@/components/r/CoverFx";
import ScrollCue from "@/components/r/ScrollCue";
import HoldFx from "@/components/r/HoldFx";
import HomeDoorGallery from "@/components/r/HomeDoorGallery";
import RMoodboard from "@/components/r/RMoodboard";
import RSpacePanels from "@/components/r/RSpacePanels";
import RDoorTypes from "@/components/r/RDoorTypes";
import RWideFilm from "@/components/r/RWideFilm";
import RMagazine from "@/components/r/RMagazine";
import "./home-r.css";
import "./home-gallery.css";
import "./home-smooth.css";
import "./home-space.css";

/**
 * 홈 리뉴얼 (2026-10-28) — 센트레빌 아스테리움 거제 · 일광 THE S 메인 참고
 * 11-16: 액자 → 꽉 찬 첫 화면 → 흩어졌다 모이는 8가지 방식(카드 누르면 아래 무드보드) → 30년 세 칸(작게)
 * → 돌아가는 「왜 부드럽지」 목록 → 비스듬히 펼쳐지는 공간 사진 → 종이 결 쇼룸 띠 · 오시는 길
 * (11-16 삭제: 첫인사 「Close softly」 RIntro · 30년 큰 문장 RHistory — 부품 파일은 엔터프라이즈가 계속 씀)
 * 10-27 홈: _assets/legacy-pages/home-1027.page.tsx.txt (부품은 components/c 그대로 있음)
 */
const SMOOTH_IMG = ["/media/smooth/soft-close.webp", "/media/smooth/synchro.webp", "/media/smooth/flat-floor.webp", "/media/smooth/roller.webp", "/media/smooth/steady.webp"];
const SMOOTH_EN = ["SOFT CLOSING", "SYNCHRO MOTION", "HIDDEN RAIL", "PRECISION ROLLER", "STEADY STOP"];

/** 11-16: 무드보드 — 방식별 적용 사례 사진 (AI 제품 사진 + 디자인 사진, 겹치는 것 빼고) */

const casesOf = (slug: string) => Array.from(new Set([...(methodShots[slug] ?? []), ...designsOf(slug).map((d) => d.image.src)]));

export default function Home() {
  return (
    <div className="rh">
      {/* 11-10: 맨 위 opk_2026-10-26 메인 풀페이지 3장 → 아래로 frame 홈 */}
      <TopSlides />
      {/* 11-16: 첫 화면(RHero) → 프롤로그 첫 장면으로 합침 — 첫 화면 사진이 스크롤 첫 순간부터 로고 「o」 고리로 줄어듦 */}
      <RPrologue
        img="/media/generated/sliding-wide.webp"
        hero={{ eyebrow: "OPK KOREA", title: ["끝에서 천천히", "멈추도록 만든 문"], lead: ["1996년부터 문을 움직이는 부품을 만든 회사가", "이제 한국에서 문을 달아 드려요"] }}
      />

      {/* 11-19: 카드를 누르면 아래 무드보드(11-16 방식) 다시 — 안 누르면 아래 문 디자인 갤러리(정렬된 그리드) */}
      <RMethods
        word={`${liveMethods.length} ways to open`}
        title="우리 집 입구엔, 어떻게 열리는 문이 좋을까요?"
        desc="한쪽으로 겹쳐 열리는 연동 중문부터 가운데로 도는 피벗까지, 우리 집 입구에 맞는 움직임을 먼저 고르세요."
        more={{ href: "/doors", label: "문 방식 전체 보기" }}
        cards={liveMethods.map((m) => ({ slug: m.slug, name: m.name, en: m.en, kw: methodKeyword[m.slug], how: m.how, img: cardImage[m.slug], hover: cardHover[m.slug] && thumb(cardHover[m.slug]), href: `/doors/${m.slug}`, shots: casesOf(m.slug) }))}
      />

      {/* 11-26 a-2: 「OPK 문 디자인」 위 — 화면 가득 연출 사진(번갈아 바뀜) + 세 칸(공간별 연출 · 중문 종류 · 쇼룸). 레퍼런스 예림 홈 「인테리어 공간」 결 */}
      <RSpacePanels
        kicker="OPK SPACES"
        title="문이 바뀌면 공간이 달라져요"
        slides={["/media/mood/light-2.webp", "/media/mood/warm-1.webp", "/media/mood/space-living.webp", "/media/mood/black-2.webp", "/media/mood/soft-1.webp", "/media/mood/space-kitchen.webp", "/media/mood/s-01.webp", "/media/mood/s-02.webp", "/media/mood/s-03.webp", "/media/mood/s-04.webp", "/media/mood/s-05.webp", "/media/mood/s-06.webp", "/media/mood/s-07.webp", "/media/mood/s-08.webp", "/media/mood/s-09.webp", "/media/mood/s-10.webp", "/media/mood/s-11.webp", "/media/mood/s-12.webp", "/media/mood/s-13.webp", "/media/mood/s-14.webp", "/media/mood/s-15.webp", "/media/mood/s-16.webp", "/media/mood/s-17.webp", "/media/mood/s-18.webp", "/media/mood/s-19.webp", "/media/mood/s-20.webp", "/media/mood/s-21.webp", "/media/mood/s-22.webp", "/media/mood/s-23.webp", "/media/mood/s-24.webp", "/media/mood/s-25.webp", "/media/mood/s-26.webp", "/media/mood/s-27.webp", "/media/mood/s-28.webp", "/media/mood/s-29.webp", "/media/mood/s-30.webp", "/media/mood/s-31.webp", "/media/mood/s-32.webp"]}
        panels={[
          { title: "공간별 연출", href: "/doors#spaces", img: "/media/mood/space-between.webp" },
          { title: "중문 종류", desc: "OPK가 만드는 8가지 문을 한곳에서 걸러 보세요", href: "/doors/all", img: "/media/mood/space-living.webp" },
          { title: "쇼룸", href: "/showroom", img: "/media/mood/art-1.webp" },
        ]}
      />

      {/* 11-18 dasom-v2: gak 홈 문 디자인 갤러리 — 위 8가지 카드를 누르면 페이지 이동 대신 이 갤러리가 그 방식 디자인 + 제품 사진으로 바뀜 (gak 과 같은 동작) */}
      <HomeDoorGallery
        methods={liveMethods.map((m) => ({ slug: m.slug, name: m.name.replace(/\s*도어$/, "") }))}
        items={designs.map((d) => ({ key: `${d.method}/${d.slug}`, method: d.method, title: d.name, sub: (liveMethods.find((m) => m.slug === d.method)?.name ?? "").replace(/\s*도어$/, ""), img: d.image.src, href: `/doors/${d.method}/${d.slug}` }))}
        shots={methodShots}
        bindCards={false}
        tabs={false}
        rail
      />

      {/* 11-26 a-2: 「OPK 문 디자인」 → 「어떤 느낌의 문을 찾으세요?」 사이 분위기 바꿈 — 잡지 펼침면 결(레퍼런스 예림 「color link」) */}
      <RMagazine
        en="Frame & Light"
        ko="가는 프레임 하나로 공간을 잇다."
        lead={["문을 열어 두면 하나의 공간, 닫으면 두 개의 공간.", "가는 프레임과 유리 한 장이 빛은 그대로 두고 공간의 경계만 바꿔요."]}
        tail={["같은 프레임 색을 집 안 문마다 이어 쓰면", "방이 달라져도 결이 하나로 이어져요.", "프레임과 유리, 손잡이까지 우리 집 톤에 맞춰 골라 보세요."]}
        big={{ img: "/media/mood/s-18.webp", alt: "월넛 패널 벽 사이 침실 입구 (AI 연출 이미지)" }}
        small={{ img: "/media/mood/s-26.webp", alt: "유리 파티션 너머 미니멀 거실 (AI 연출 이미지)" }}
      />

      {/* 11-26 a-2: 무드보드 — 느낌 5가지를 연출 사진으로 먼저. 누르면 문 고르기(/doors/all)에 그 느낌이 걸린 채로 */}
      <RMoodboard
        title="어떤 느낌의 문을 찾으세요?"
        desc="사진을 누르면 그 느낌의 디자인만 모아서 보여 드려요."
        items={[
          // 11-26: 4칸 × 4줄이 딱 떨어지게 — 긴 사진 4장(2줄) + 짧은 8장, 자리는 home-r.css 에서 순서대로 정함
          { img: "/media/mood/warm-1.webp", style: "웜 톤", alt: "거실 앞 브론즈 유리 3연동 슬라이딩 도어 (AI 연출 이미지)", tall: true },
          { img: "/media/mood/light-1.webp", style: "밝은 미니멀", alt: "흰 벽 앞 밝은 프레임 3짝 슬라이딩 도어 (AI 연출 이미지)" },
          { img: "/media/mood/soft-1.webp", style: "은은한 가림", alt: "빛이 비치는 물결 유리 슬라이딩 도어 (AI 연출 이미지)", tall: true },
          { img: "/media/mood/black-1.webp", style: "블랙 라인", alt: "주방과 다이닝을 나누는 블랙 프레임 슬라이딩 도어 (AI 연출 이미지)" },
          { img: "/media/mood/art-1.webp", style: "아트 포인트", alt: "가운데 원형 창을 낸 거실 슬라이딩 파티션 (AI 연출 이미지)" },
          { img: "/media/mood/black-2.webp", style: "블랙 라인", alt: "다이닝 앞 블랙 프레임 유리 파티션 (AI 연출 이미지)" },
          { img: "/media/mood/soft-2.webp", style: "은은한 가림", alt: "흐린 유리를 끼운 블랙 프레임 슬라이딩 도어 (AI 연출 이미지)" },
          { img: "/media/mood/light-2.webp", style: "밝은 미니멀", alt: "거실을 담은 투명 유리 슬라이딩 도어 (AI 연출 이미지)", tall: true },
          { img: "/media/mood/light-3.webp", style: "밝은 미니멀", alt: "샴페인 프레임 유리 파티션 너머 거실 (AI 연출 이미지)" },
          { img: "/media/mood/art-2.webp", style: "아트 포인트", alt: "아치형 프레임 유리문 너머 주방 (AI 연출 이미지)", tall: true },
          { img: "/media/mood/warm-2.webp", style: "웜 톤", alt: "브론즈 유리 너머 따뜻한 거실 (AI 연출 이미지)" },
          { img: "/media/mood/black-3.webp", style: "블랙 라인", alt: "계단 옆 블랙 프레임 유리 피벗 도어 (AI 연출 이미지)" },
        ]}
      />


      {/* 11-18 dasom-v2: 한 줄씩 돌아가던 목록 → 고정된 채 스크롤만큼 옆으로 흐르는 사진 카드 5장 (gak RSmoothCards · 레퍼런스 toss.im) */}
      <RSmoothCards
        label="WHY SO SMOOTH"
        title={["왜 이렇게 부드럽지?", "답은 문 안의 부품에 있어요"]}
        items={smoothStory.map((s, i) => ({ en: SMOOTH_EN[i] ?? s.q, q: s.q, a: s.a, img: SMOOTH_IMG[i] ?? s.photo }))}
        link={{ href: "/brand#smooth", label: "OPK 이야기 보기" }}
      />
      {/* 11-16: 30년 세 칸 → USM 처럼 사진 반 · 글 반 한 덩어리 (30년 이야기 + 파주 쇼룸으로 이어짐) */}
      <RSplit
        img="/media/generated/history-showroom.webp"
        kicker="CONSULT"
        title={"상담부터 설치까지\n이렇게 진행해요"}
        /* 11-19 홈 디테일 검수 #13: 쇼룸 이야기는 끝(RShowroom)에서 한 번만 — 여기는 고객이 가장 궁금한 비용 · 회신 · 기간. 값은 consultTerms (가) PH-010 · 011 · 012 · 057 */
        text={`쇼룸 상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. 상담을 신청하면 ${consultTerms.reply} 연락드리고, 실측부터 설치까지는 2~3주쯤 걸려요.`}
        cta={{ href: "/showroom/consult", label: "상담 신청" }}
        sub={{ href: "/showroom", label: "쇼룸 안내" }}
      />

      {/* 11-16: 스크롤로 넘기던 공간 구간 → 공간 아이콘을 눌러 사진 바꾸기 */}
      {/* 11-18 dasom-v2: 공간 아이콘 → 사진 한 장 대신, 공간을 고르면 그 공간 설명 · 사진 + 어울리는 문 4개 (gak RSpaceTabs) — 「이런 공간에 이런 문」 */}
      <RSpaceTabs
        head={["공간마다", "어울리는 문이 달라요"]}
        spaces={SPACES.map((sp) => {
          const info = SPACE_INFO[sp];
          // 그 공간 디자인 4개 — 방식이 겹치지 않는 것 먼저, 모자라면 나머지로 채움
          const all = designs.filter((d) => d.space === sp);
          const seen = new Set<string>();
          const first = all.filter((d) => !seen.has(d.method) && seen.add(d.method));
          const ds = [...first, ...all.filter((d) => !first.includes(d))]; // 11-18: 4개로 자르지 않고 그 공간 문 전부 (오른쪽에서 3장씩 넘김)
          return {
            name: sp,
            en: info.en,
            href: `/doors/spaces/${info.slug}`,
            lead: info.lead,
            tips: info.tips.map((t) => t.k),
            img: `/media/space/${info.slug}.webp`,
            designs: ds.map((d) => ({ key: `${d.method}/${d.slug}`, method: d.method, methodName: liveMethods.find((m) => m.slug === d.method)?.name ?? "", title: d.name, mood: d.mood, img: d.image.src, href: `/doors/${d.method}/${d.slug}` })),
          };
        })}
      />
      {/* 11-16: OPK 소식 — 엔터프라이즈와 같은 카드, 최근 5건 · 전체는 뉴스 페이지로 */}
      <EntNews items={news.slice(0, 5)} title="OPK 소식" more={{ href: "/brand/news", label: "소식 전체 보기" }} />
      {/* 11-26 a-2: 쇼룸 위 「나에게 맞는 문 찾기」 — 중문 종류 8가지 선 그림 + 검색창(사이트 검색을 그 글자로 엶). 레퍼런스 예림 홈 제품 찾기 결 */}
      <RDoorTypes title="나에게 맞는 문 찾기" methods={liveMethods.map((m) => ({ slug: m.slug, name: m.name }))} />
      {/* 11-26 a-2: 검색 아래 가로로 아주 긴 영상 자리 — 영상 받으면 src 만 바꿈(지금은 흰 문 영상 임시) */}
      <RWideFilm src="/media/video/home-white-door.mp4" label="OPK 문 영상" />

      <RShowroom
        left={["밀어 봐야 아는 차이", "끝에서 천천히 멈추는 느낌은 직접 밀어 봐야 알 수 있어요."]}
        big={["OPK", "SHOWROOM"]}
        right={["사진과 치수만 있으면 돼요", "우리 집에 맞는 방식과 예상 가격을 알려 드려요."]}
        img="/media/generated/gallery-wide.webp"
        info={showroom}
      />

      <ScrollVars />
      <CoverFx />
      <ScrollCue />
      {/* 11-13: 8 ways to open 이 다 나온 뒤에 다음 구간이 올라오게 스크롤 한 번 잡기 */}
      <HoldFx selector=".rh .rm" stage=".rm-stage" />
    </div>
  );
}
