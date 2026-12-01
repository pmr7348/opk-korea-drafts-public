import type { Metadata } from "next";
import { Suspense } from "react";
import { designs, getMethod, SPACE_INFO, SPACES, STYLE_SLUG, STYLES, styleOf, designMethod, spaceKeyword, styleKeyword } from "@/content/gk/site";
import SubHead from "@/components/site/SubHead"; // 11-19: 도어 메인과 같은 머리(사진이 흰색으로 풀림) · 낮게(compact)
import DoorsList from "@/components/gk/c/DoorsList";
import RMethods from "@/components/gk/r/RMethods";
import RowSwipe from "@/components/gk/site/RowSwipe";
import { SubBand } from "@/components/gk/site/sub";

export const metadata: Metadata = { title: "디자인 | OPK" };

const SPACE_EN: Record<string, string> = { 거실: "Living Room", "방 사이": "Between Rooms", 드레스룸: "Dressing Room", 욕실: "Bathroom", 현관: "Entrance", 주방: "Kitchen" };

/**
 * 11-10: 디자인 기준으로 보기 — 메뉴 「디자인으로 › 디자인 전체」 · 「공간으로 › 공간 전체 · 거실 …」 이 여기로.
 * /doors 와 같은 짜임: 안내 줄 → 메인 카드 줄(여기선 공간 6곳의 시그니처 디자인) → 공간 칩 + 디자인 카드.
 * 공간 카드를 누르면 ?space= 로 아래 목록이 그 공간으로 걸러짐. 방식 기준은 /doors.
 */
export default async function DesignsPage({ searchParams }: { searchParams: Promise<{ view?: string; space?: string }> }) {
  // 메뉴 「공간으로 › 공간 전체 · 거실 …」 로 들어오면 머리 문구도 공간 기준으로
  const q = await searchParams;
  const bySpace = q.view === "spaces" || !!q.space;
  const signature = SPACES.map((s) => designs.find((d) => d.space === s)).filter((d): d is (typeof designs)[number] => !!d);
  // 느낌마다 대표 한 장 — 방식이 겹치지 않게 앞에서부터 다른 방식 고름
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
        compact
        crumbs={[{ label: "도어", href: "/doors" }, { label: "디자인", href: "/doors/designs" }]}
        current="/doors/designs"
        en={bySpace ? "Spaces" : "Designs"}
        title={bySpace ? "공간으로 고르는 문" : "디자인 느낌으로 고르는 문"} /* 11 #1: 메뉴 이름과 같게 */
        desc={
          bySpace
            ? "문을 달 공간을 먼저 고르세요. 그 공간에 단 모습으로 디자인을 보여 드려요." /* 11-19 11 #8 */
            : "같은 방식이라도 프레임 색과 유리, 손잡이에 따라 느낌이 달라져요. 느낌 5가지로 나눠 모았어요."
        }
        meta={
          bySpace
            // 11 #3: 보기 기준 + 가격 (가) PH-016 · PH-040 — 여닫이도어 1짝 / 폭 0.9m, 제품 · 설치비 · 부가세 포함
            ? [{ k: "공간", v: `${SPACES.length}곳` }, { k: "디자인", v: `${designs.length}개` }, { k: "가격", v: "90만원대부터 (여닫이도어 1짝, 설치비 포함)" }]
            : [{ k: "느낌", v: `${STYLES.length}가지` }, { k: "디자인", v: `${designs.length}개` }, { k: "가격", v: "90만원대부터 (여닫이도어 1짝, 설치비 포함)" }]
        }
      />
      {/* 11-16: 안내 줄(dguide) 뺌 — /doors 와 같게, 히어로 숫자와 겹침 */}
      {/* 메인 8가지 카드 줄과 같은 모양 — 공간(또는 느낌)마다 대표(시그니처) 디자인 한 장. 누르면 아래 목록이 그것으로 걸러짐 */}
      {/* 11-16: 「8가지 여는 방식」과 같은 한 줄 가로 넘김 */}
      {bySpace ? (
        <div className="sub-rm is-spaces is-swipe">
          <RMethods
            word="Signature spaces"
            title={`공간 ${SPACES.length}곳`}
            desc="카드를 누르면 그 공간에서 문을 고를 때 먼저 볼 것과 어울리는 방식을 볼 수 있어요."
            more={{ href: "#all-designs", label: `아래에서 디자인 ${designs.length}개 모두 보기` }} /* 11-23 QA doors-designs #3: 자기 페이지로 가던 링크 → 아래 목록으로 */
            cards={signature.map((d) => ({ slug: d.space, name: d.space, en: `${SPACE_EN[d.space] ?? d.space} / ${d.name}`, kw: spaceKeyword[d.space], how: d.mood, img: d.image.src, href: `/doors/spaces/${SPACE_INFO[d.space].slug}` }))}
          />
          <RowSwipe target=".rm-cards" label="공간 넘기기" item="공간" />
        </div>
      ) : (
        <div className="sub-rm is-styles is-swipe">
          <RMethods
            word="Signature styles"
            title={`느낌 ${STYLES.length}가지`}
            desc="카드를 누르면 그 느낌을 만드는 프레임 색과 유리, 그 느낌의 디자인을 한 페이지에서 볼 수 있어요."
            more={{ href: "#all-designs", label: `아래에서 디자인 ${designs.length}개 모두 보기` }} /* 11-23 QA doors-designs #3 */
            cards={styleCards.map(({ st, d }) => ({ slug: st.key, name: st.key, en: st.en, kw: styleKeyword[st.key], how: st.desc, img: d.image.src, href: `/doors/styles/${STYLE_SLUG[st.key]}` }))}
          />
          <RowSwipe target=".rm-cards" label="느낌 넘기기" item="느낌" />
        </div>
      )}
      <Suspense>
        {bySpace ? (
          <DoorsList
            key="space"
            heading={{ title: "공간별 디자인 전체", desc: "공간을 누르면 그 공간 사진 속 디자인만 보여요. 우리 집에 맞는 방식인지는 디자인을 눌러 확인해요." }}
            spaces={SPACES}
            initial="spaces"
            hideMethods
            hideTabs
            methods={[]}
            designs={designs.map((d) => ({ href: `/doors/${d.method}/${d.slug}`, img: d.image.src, title: d.name, sub: designMethod(d), badge: d.space, spaces: [d.space], cmp: `${d.method}/${d.slug}` }))}
          />
        ) : (
          <DoorsList
            key="style"
            heading={{ title: "느낌으로 골라 보기", desc: "느낌을 누르면 그 느낌의 디자인만 보여요." }}
            spaces={STYLES.map((st) => st.key)}
            groupLabel="디자인 느낌"
            param="style"
            initial="spaces"
            hideMethods
            hideTabs
            methods={[]}
            designs={designs.map((d) => ({ href: `/doors/${d.method}/${d.slug}`, img: d.image.src, title: d.name, sub: designMethod(d), badge: styleOf(d.name), spaces: [styleOf(d.name)], cmp: `${d.method}/${d.slug}` }))}
          />
        )}
      </Suspense>
      <SubBand title="고르기 어렵다면, 쇼룸에서" desc="" cta={[]} />
    </div>
  );
}
