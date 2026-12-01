import type { Metadata } from "next";
import { cardImage, designs, liveMethods, methodKeyword, SPACE_INFO, SPACES, STYLE_SLUG, STYLES, styleOf, spaceKeyword, styleKeyword } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 머리는 사진이 흰색으로 풀리는 다솜 결
import RMethods from "@/components/gk/r/RMethods";
import DoorStory from "@/components/gk/site/DoorStory";
import "../door-story-h.css"; // 11-26: 가로 넘김판(예전 세로판 door-story.css 는 안 씀)
import DoorFinder from "@/components/gk/c/DoorFinder";
import { SubBand } from "@/components/gk/site/sub";

export const metadata: Metadata = { title: "도어 | OPK" };

// 11-26 a-2: 느낌 카드 대표 사진 = 홈 무드보드와 같은 연출 사진(public/media/mood) — 느낌이 디자인 한 장보다 잘 보여서
// 11-26 a-2: 공간 카드 대표 사진도 연출 사진으로(욕실은 맞는 사진이 없어 디자인 사진 그대로)
const SPACE_MOOD: Record<string, string> = { 거실: "/media/mood/space-living.webp", "방 사이": "/media/mood/space-between.webp", 드레스룸: "/media/mood/space-dress.webp", 현관: "/media/mood/space-entrance.webp", 주방: "/media/mood/space-kitchen.webp" };
const STYLE_MOOD: Record<string, string> = { "밝은 미니멀": "/media/mood/light-1.webp", "블랙 라인": "/media/mood/black-1.webp", "은은한 가림": "/media/mood/soft-1.webp", "웜 톤": "/media/mood/warm-1.webp", "아트 포인트": "/media/mood/art-1.webp" };
const SPACE_EN: Record<string, string> = { 거실: "Living Room", "방 사이": "Between Rooms", 드레스룸: "Dressing Room", 욕실: "Bathroom", 현관: "Entrance", 주방: "Kitchen" };

/**
 * 시안 a-2 (11-19): 도어 = 문 전체를 한눈에 보는 오버뷰(커머스 입구).
 * 첫 화면 → ① 8가지 여는 방식 → ② 공간으로 → ③ 디자인 느낌으로 → 맞는 문 찾기 → 쇼룸 띠.
 * 카드를 누르면 그 분류의 디자인 목록(/doors/[method] · /doors/spaces/[space] · /doors/styles/[style]) → 디자인 상세.
 */
export default function DoorsPage() {
  // 공간 · 느낌마다 대표 디자인 한 장 (느낌은 방식이 겹치지 않게 앞에서부터 다른 방식)
  const spaceCards = SPACES.map((s) => designs.find((d) => d.space === s)).filter((d): d is (typeof designs)[number] => !!d);
  const used = new Set<string>();
  const styleCards = STYLES.map((st) => {
    const pool = designs.filter((d) => styleOf(d.name) === st.key);
    const d = pool.find((x) => !used.has(x.method)) ?? pool[0];
    used.add(d.method);
    return { st, d };
  });

  return (
    <div className="sub">
      <SubHead
        crumbs={[{ label: "도어", href: "/doors" }]}
        current="/doors"
        en="Doors"
        title="OPK 문 전체 보기"
        desc="중문 종류, 공간, 디자인 느낌 중 편한 기준으로 골라 보세요. 고르면 그 기준의 디자인을 모아 보여 드려요."
        // (가) PH-016 · PH-040 — 여닫이도어 1짝 / 폭 0.9m 기준, 제품 · 설치비 · 부가세 포함
        meta={[{ k: "방식", v: `${liveMethods.length}가지` }, { k: "디자인", v: `${designs.length}개` }, { k: "가격", v: "90만원대부터 (여닫이도어 1짝, 설치비 포함)" }]}
      />

      {/* 11-26 a-2: 잡지식 이야기 네 편 — 사진이 옆에서 밀고 들어옴(레퍼런스 예림 「도어」 페이지 결). 이야기마다 그 문 목록으로 */}
      <DoorStory
        stories={[
          { layout: "duo", kicker: "SLIDING", title: ["끝에서 천천히 멈추는", "OPK 슬라이딩 도어"], desc: "한 짝만 밀면 나머지 문짝이 따라와 한쪽으로 겹쳐요. 세 짝이 겹치는 퍼펙트 슬라이딩, 두 짝이 함께 움직이는 2연동, 가운데에서 양쪽으로 열리는 양개까지. 넓은 거실 입구를 크게 열고 닫을 때 가장 많이 골라요.", link: { href: "/doors/all?method=perfect-sliding", label: "슬라이딩 도어 보기" }, shots: [{ img: "/media/mood/light-1.webp", cap: "여러 짝이 한쪽으로 겹쳐 열리는 퍼펙트 슬라이딩" }, { img: "/media/mood/black-1.webp", cap: "주방과 다이닝을 나누는 블랙 프레임 3연동" }] },
          { layout: "bleed", kicker: "POCKET / HANGER", title: ["열면 사라지는 문,", "포켓 · 행거 도어"], desc: "포켓도어는 열면 문짝이 벽 속으로 들어가 보이지 않아요. 행거도어는 천장에 매달려 움직여 바닥에 레일이 없어요. 문 앞 공간이 좁거나 바닥을 깔끔하게 두고 싶은 곳에 어울려요.", link: { href: "/doors/all?method=pocket", label: "포켓 · 행거 도어 보기" }, shots: [{ img: "/media/mood/space-dress.webp", cap: "드레스룸 앞 유리 슬라이딩 도어" }] },
          { layout: "zigzag", kicker: "GLASS", title: ["빛은 들이고 시선은 가리는", "유리와 간살"], desc: "투명 유리는 공간을 넓게, 물결 · 샤틴 유리는 빛은 들이고 안은 흐릿하게 보여요. 브론즈 유리는 공간을 따뜻한 톤으로 묶어 줘요. 같은 문도 유리와 간살에 따라 느낌이 달라져요.", link: { href: "/doors/all?style=%EC%9D%80%EC%9D%80%ED%95%9C%20%EA%B0%80%EB%A6%BC", label: "유리별 디자인 보기" }, shots: [{ img: "/media/mood/soft-1.webp", cap: "빛이 비치는 물결 유리" }, { img: "/media/mood/warm-2.webp", cap: "브론즈 유리 너머 따뜻한 거실" }, { img: "/media/mood/s-15.webp", cap: "한지 결 유리 슬라이딩 도어" }] },
          { layout: "wide", kicker: "PIVOT / SWING", title: ["한 짝으로 크게 여는", "피벗 · 여닫이 도어"], desc: "피벗도어는 문 가운데 축을 중심으로 돌아 열려 큰 한 짝도 가볍게 움직여요. 여닫이도어는 슬라이딩 문과 같은 프레임으로 만들어 집 안 문의 결을 하나로 맞출 수 있어요.", link: { href: "/doors/all?method=pivot", label: "피벗 · 여닫이 도어 보기" }, shots: [{ img: "/media/mood/m-swing-1.webp", cap: "세탁실 앞 양쪽으로 여는 유리 여닫이 도어" }, { img: "/media/mood/black-3.webp", cap: "계단 옆 블랙 프레임 피벗 도어" }] },
        ]}
      />

      {/* ① 8가지 여는 방식 → 방식별 디자인 목록 */}
      <div className="sub-rm" id="ways">
        <RMethods
          word={`${liveMethods.length} ways to open`}
          title="중문 종류로 고르기"
          desc="방식을 누르면 그 방식으로 만든 디자인을 모아 볼 수 있어요."
          more={{ href: "/doors/all", label: `디자인 ${designs.length}개 모두 보기` }} /* 11-20 QA(2단계 A): 「방식별 디자인 보기」가 첫 방식(퍼펙트 슬라이딩) 하나로만 가던 것 → 실제 전체 목록 */
          cards={liveMethods.map((m) => ({ slug: m.slug, name: m.name, en: m.en, kw: methodKeyword[m.slug], how: m.how, img: cardImage[m.slug], href: `/doors/all?method=${m.slug}` }))}
        />
      </div>

      {/* ② 공간으로 → 공간별 디자인 목록 */}
      <div className="sub-rm is-spaces" id="spaces">
        <RMethods
          word="By space"
          title="공간으로 고르기"
          desc="문을 달 공간을 누르면 그 공간에 어울리는 디자인을 모아 볼 수 있어요."
          more={{ href: "/doors/all", label: `디자인 ${designs.length}개 모두 보기` }} /* 11-20 QA(2단계 A): 첫 공간(거실)으로만 가던 것 → 공간별 전체 목록 */
          cards={spaceCards.map((d) => ({ slug: d.space, name: d.space, en: SPACE_EN[d.space] ?? d.space, kw: spaceKeyword[d.space], how: d.mood, img: SPACE_MOOD[d.space] ?? d.image.src, href: `/doors/all?space=${encodeURIComponent(d.space)}` }))}
        />
      </div>

      {/* ③ 디자인 느낌으로 → 느낌별 디자인 목록 */}
      <div className="sub-rm is-styles" id="styles">
        <RMethods
          word="By style"
          title="디자인 느낌으로 고르기"
          desc="느낌을 누르면 그 느낌을 만드는 프레임 색과 유리로 만든 디자인을 모아 볼 수 있어요."
          more={{ href: "/doors/all", label: `디자인 ${designs.length}개 모두 보기` }} /* 11-20 QA(2단계 A): 첫 느낌(밝은 미니멀)으로만 가던 것 → 느낌별 전체 목록 */
          cards={styleCards.map(({ st, d }) => ({ slug: st.key, name: st.key, en: st.en, kw: styleKeyword[st.key], how: st.desc, img: STYLE_MOOD[st.key] ?? d.image.src, href: `/doors/all?style=${encodeURIComponent(st.key)}` }))}
        />
      </div>

      <DoorFinder />
      <SubBand title="고르기 어렵다면 쇼룸에서" desc="방식별 문을 나란히 열고 닫아 보고 공간에 맞는 문을 함께 정해요." img="/media/doors/perfect-sliding-3.jpg" cta={[{ href: "/showroom/consult", label: "상담 신청" }, { href: "/showroom", label: "쇼룸 안내" }]} />
    </div>
  );
}
