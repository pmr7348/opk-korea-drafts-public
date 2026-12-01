import { DoDont, H2, H3, P, PageHead, Table, TokenTable, Tk } from "@/components/ds/blocks";
import { px, short, tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "글자" };

export default function Typography() {
  const sizes = tokensBy("--opk-font-size");
  return (
    <>
      <PageHead k="Foundations / Typography" title="글자" desc="영문과 숫자는 Satoshi, 한글은 Pretendard로 이어 써요. 크기는 11px부터 48px까지 14단계이고, 화면 자리마다 역할 토큰을 정해 두었어요." />

      <H2 id="typeface">서체</H2>
      <Table
        head={["서체", "보기", "쓰는 곳"]}
        rows={[
          ["Satoshi 400 / 500 / 700", <span key="s" style={{ fontFamily: "Satoshi", fontSize: 28, letterSpacing: "-0.03em", color: "#111" }}>Doors that move quietly 1996</span>, "영문 큰 제목, 숫자, 라벨"],
          ["Pretendard Variable", <span key="p" style={{ fontFamily: "'Pretendard Variable', Pretendard", fontSize: 24, letterSpacing: "-0.03em", color: "#111" }}>끝에서 천천히 멈추는 문</span>, "한글 전부"],
        ]}
      />
      <P>
        <code>font-family: &quot;Satoshi&quot;, &quot;Pretendard Variable&quot;, Pretendard, sans-serif;</code> 한 줄로 쓰면 영문과 숫자는 Satoshi, Satoshi에 없는 한글은 Pretendard로 그려져요. Satoshi는 Fontshare 무료 상업용(public/fonts/satoshi)이에요.
      </P>

      <H2 id="scale">크기 단계</H2>
      <P>1단 원색 토큰이에요. rem 단위라 사용자가 글자 크기를 키우면 함께 커져요.</P>
      <ul className="ds-scale">
        {sizes.map((t) => (
          <li key={t.name}>
            <span>{short(t.name).replace("font-size-", "")}</span>
            <span>{px(t.value)}</span>
            <span className="sample" style={{ fontSize: `var(${t.name})` }}>
              조용히 닫히는 문 Doors 1996
            </span>
          </li>
        ))}
      </ul>

      <H2 id="roles">역할 글자</H2>
      <P>3단 역할 토큰이에요(폰 기준). 화면 CSS는 이 이름을 써요.</P>
      <TokenTable tokens={tokensBy("--opk-text")} visual={(t) => <span style={{ fontSize: `var(${t.name})`, color: "#111", fontWeight: 600, whiteSpace: "nowrap" }}>가나다 Aa</span>} />

      <H3 id="weight">굵기</H3>
      <TokenTable tokens={tokensBy("--opk-font-weight")} visual={(t) => <span style={{ fontWeight: `var(${t.name})` as unknown as number, color: "#111", fontSize: 18 }}>문 Door</span>} />

      <H2 id="hierarchy">제목 단계 (PC)</H2>
      <P>PC에서는 화면 폭에 따라 커지는 값(clamp)을 써요. 1440px 화면 기준 크기예요.</P>
      <Table
        head={["자리", "크기(1440)", "범위", "예"]}
        rows={[
          ["홈 첫 화면 영문", "106px", "52 ~ 150px", "Doors that move quietly"],
          ["페이지 제목", "43px", "32 ~ 54px", "포켓도어"],
          ["페이지 끝 띠 제목", "46px", "", "포켓도어, 직접 열어 보세요"],
          ["구간 제목", "33px", <span key="r"><Tk name="--opk-text-section-title" /> ~ 42px</span>, "이런 점은 미리 보세요"],
          ["묶음 제목", "20px", <Tk key="g" name="--opk-text-group-title" />, "1. 수집 항목"],
          ["카드 제목", "18 ~ 20px", <Tk key="c" name="--opk-text-card-title" />, "블랙 슬림"],
          ["본문", "16px", <Tk key="b" name="--opk-text-body" />, ""],
          ["카드 설명, 버튼", "14px", <Tk key="s" name="--opk-text-sub" />, ""],
          ["캡션", "13px", <Tk key="cp" name="--opk-text-caption" />, ""],
          ["라벨, 번호", "12px", <Tk key="l" name="--opk-text-label" />, "01 / Frame"],
        ]}
      />

      <H2 id="text-style">글줄</H2>
      <Table
        head={["항목", "값", "이유"]}
        rows={[
          ["줄 간격", "본문 1.65 ~ 1.7, 제목 1.2 ~ 1.38", "한글은 영문보다 줄 간격이 넉넉해야 읽기 편해요"],
          ["자간", "제목 -0.025 ~ -0.045em, 본문 0", "큰 글자일수록 좁혀 덩어리로 보이게"],
          ["줄바꿈", "word-break: keep-all", "한글 단어 중간에서 끊지 않아요"],
          ["제목 줄 맞춤", "text-wrap: balance", "두 줄 제목의 길이를 비슷하게"],
        ]}
      />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "페이지 제목 > 구간 제목 > 카드 제목", text: "단계마다 크기 차이를 분명히 두어 위계를 만들어요." },
          { ok: false, title: "본문 소제목을 페이지 제목보다 크게", text: "같은 크기나 더 큰 소제목은 어디가 시작인지 헷갈리게 해요." },
          { ok: true, title: "12px 이하 글은 진하게", text: "캡션과 라벨은 color-fg-neutral-faint(4.9:1) 이상을 써요." },
          { ok: false, title: "연한 회색 작은 글", text: "gray-600(#b0b3ba)은 2.1:1이라 안내 문구에도 쓰지 않아요." },
        ]}
      />
    </>
  );
}
