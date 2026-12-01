import { DoDont, H2, P, PageHead, Table, TokenTable } from "@/components/ds/blocks";
import { px, short, tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "간격" };

export default function Spacing() {
  const dims = tokensBy("--opk-dimension");
  return (
    <>
      <PageHead k="Foundations / Spacing" title="간격" desc="간격은 4px 단위예요. 2px부터 72px까지 단계를 두고, 화면 자리마다 역할 간격과 크기를 정했어요." />

      <H2 id="scale">간격 단계</H2>
      <P>
        이름의 숫자 × 4px 예요(<code>x4</code> = 16px, <code>x0_5</code> = 2px). SEED 단계에 누르는 곳 44px(x11)와 폰 구간 여백 72px(x18)을 OPK가 더했어요.
      </P>
      <ul className="ds-scale">
        {dims.map((t) => (
          <li key={t.name}>
            <span>{short(t.name).replace("dimension-", "")}</span>
            <span>{px(t.value)}</span>
            <span>
              <i className="ds-bar" style={{ width: `var(${t.name})` }} />
            </span>
          </li>
        ))}
      </ul>

      <H2 id="roles">역할 간격</H2>
      <TokenTable tokens={tokensBy("--opk-space")} />
      <Table
        head={["자리", "토큰", "보기"]}
        rows={[
          ["라벨 → 제목", <code key="a">space-label-title 8</code>, "01 Frame → 프레임"],
          ["제목 → 설명", <code key="b">space-title-desc 12</code>, "카드 제목 → 설명"],
          ["구간 제목 → 내용", <code key="c">space-head-content 40</code>, "구간 머리 → 카드 줄"],
          ["폰 좌우 여백", <code key="d">space-gutter 20</code>, "폰 화면 양옆"],
          ["폰 구간 위아래", <code key="e">space-section 72</code>, "구간과 구간 사이"],
        ]}
      />

      <H2 id="sizes">크기</H2>
      <TokenTable tokens={tokensBy("--opk-size")} visual={(t) => <span style={{ display: "block", width: `var(${t.name})`, height: `var(${t.name})`, maxWidth: 56, maxHeight: 56, boxShadow: "inset 0 0 0 1px #111" }} />} />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "가까운 것은 가깝게", text: "라벨과 제목(8), 제목과 설명(12)은 붙이고, 구간 사이는 크게 띄워 묶음을 보여 줘요." },
          { ok: false, title: "구간마다 다른 여백", text: "구간 사이 여백을 120, 180, 250처럼 제각각 두면 화면이 흔들려 보여요. 같은 역할에는 같은 토큰을 써요." },
          { ok: true, title: "누르는 곳은 44px 이상", text: "칩, 탭, 작은 버튼도 높이 44px(size-tap)을 지켜요." },
          { ok: false, title: "눈대중 값", text: "13px, 18px 같은 단계 밖 값은 쓰지 않아요." },
        ]}
      />
    </>
  );
}
