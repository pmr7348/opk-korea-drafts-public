import { Callout, Code, DoDont, H2, P, PageHead, Preview, Table } from "@/components/ds/blocks";

export const metadata = { title: "격자" };

function GridDemo({ cols, label }: { cols: number; label: string }) {
  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: `10% repeat(${cols}, 1fr) 10%`, height: 140, border: "1px solid #111" }}>
        <span style={{ background: "repeating-linear-gradient(45deg, #f3f4f5 0 6px, #fff 6px 12px)" }} />
        {Array.from({ length: cols }).map((_, i) => (
          <span key={i} style={{ borderLeft: "1px solid #dcdee3", borderRight: i === cols - 1 ? "1px solid #dcdee3" : undefined, padding: 10, position: "relative" }}>
            <span style={{ display: "block", height: "100%", background: "#f1f8ea", boxShadow: "inset 0 0 0 1px #c5e3a8" }} />
            <small style={{ position: "absolute", left: 14, top: 12, fontSize: 11, color: "#437d17" }}>{i + 1}</small>
          </span>
        ))}
        <span style={{ background: "repeating-linear-gradient(45deg, #f3f4f5 0 6px, #fff 6px 12px)" }} />
      </div>
      <p style={{ marginTop: 8, fontSize: 13, color: "#555d6d" }}>{label}</p>
    </div>
  );
}

export default function Layout() {
  return (
    <>
      <PageHead k="Foundations / Layout" title="격자" desc="OPK 화면은 4칸 격자 위에 놓여요. 화면 양옆 10%를 비우고, 가운데를 같은 폭 4칸으로 나눈 뒤 세로 1px 선이 헤더부터 푸터까지 지나가요." />

      <H2 id="grid">4칸 격자</H2>
      <Preview label="PC — 바깥 여백(빗금) 10vw + 같은 폭 4칸, 칸 안쪽 여백(초록) 14 ~ 22px" tone="plain">
        <GridDemo cols={4} label="PC 901px 이상: 4칸" />
      </Preview>
      <Preview label="폰 — 바깥 여백 20px + 2칸" tone="plain">
        <div style={{ width: 260 }}>
          <GridDemo cols={2} label="900px 이하: 2칸" />
        </div>
      </Preview>
      <Table
        head={["값", "PC", "폰(900px 이하)", "변수"]}
        rows={[
          ["바깥 여백", "화면 폭 10% (최소 20px)", "20px", <code key="a">--gm</code>],
          ["칸 수", "4칸", "2칸", <code key="b">.g4</code>],
          ["칸 안쪽 여백", "14 ~ 22px (화면 폭 1.2%)", "14px", <code key="c">--gp</code>],
          ["헤더 높이", "96px", "60px", <code key="d">--hh</code>],
        ]}
      />
      <Code lang="css">{`:root { --gm: max(20px, 10vw); --gp: clamp(14px, 1.2vw, 22px); }
@media (max-width: 900px) { :root { --gm: 20px; } }
.g4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0 var(--gm); }
@media (max-width: 900px) { .g4 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }`}</Code>

      <H2 id="breakpoints">화면 폭 기준</H2>
      <Table
        head={["폭", "바뀌는 것"]}
        rows={[
          ["901px 이상", "4칸, 헤더 펼침 메뉴, 오른쪽 목차"],
          ["900px 이하", "2칸, 헤더 → 전체 메뉴 버튼, 구간 머리 세로로"],
          ["600px 이하", "카드 1 ~ 2칸, 표는 옆으로 밀기"],
          ["480px 이하", "파트너 유형처럼 글이 긴 카드는 1칸"],
        ]}
      />
      <Callout title="SEED 폭 기준과의 관계">
        SEED는 480 / 768 / 1280 / 1440을 쓰지만, OPK 배치는 900에서 바꿔요(4칸은 태블릿 폭에서 카드 글이 너무 짧게 끊겨서). SEED 폭 기준은 옆 패널 같은 부품 전환에만 써요. 기록: custom-registry T9
      </Callout>

      <H2 id="placement">놓는 법</H2>
      <P>구간 머리는 제목이 1 ~ 2칸, 설명이 3칸, 버튼이 4칸이에요. 카드는 한 칸에 하나, 큰 사진은 1 ~ 2칸이나 왼쪽 끝 ~ 4칸 끝까지 써요.</P>
      <DoDont
        items={[
          { ok: true, title: "칸 선에 맞춰 시작", text: "글과 사진의 시작선은 칸 선 + 칸 안쪽 여백이에요. 모든 카드가 같은 시작선을 가져요." },
          { ok: false, title: "격자 밖으로 나간 글", text: "자주 묻는 질문, 검색칸이 화면 끝까지 붙으면 격자가 무너져 보여요." },
        ]}
      />

      <H2 id="sticky">따라오는 요소</H2>
      <P>스크롤해도 화면에 붙어 따라오는 요소는 두 가지로 나눠 같은 규칙을 써요. 헤더는 아래로 내리면 숨고 위로 올리면 다시 나와요.</P>
      <Table
        head={["종류", "예", "붙는 자리", "모양"]}
        rows={[
          ["띠 막대", "시스템 구간 탭, 쇼룸 「1시간」 진행 막대", "헤더 바로 아래, 헤더가 숨으면 맨 위(0)", "화면 끝까지 흰 띠 + 아래 1px 선(stroke-neutral-weak), 겹침 순서 20"],
          ["옆 칸", "왼쪽 제목, 사진, 신청서 요약 상자", "헤더 아래 24px, 헤더가 숨으면 24px", "바탕 없음, 칸 폭 그대로"],
          ["화면 장면", "홈 슬라이드, 하위 페이지 첫 사진, OPK 마스터", "맨 위(0), 화면 높이 가득", "스크롤로 움직이는 연출"],
        ]}
      />
      <DoDont
        items={[
          { ok: true, title: "띠는 화면 끝까지", text: "흰 바탕을 그림자 방식(box-shadow 100vmax + clip-path)으로 화면 폭까지 깔아 뒤 내용이 비치지 않게 해요. 가로 스크롤은 생기지 않아요." },
          { ok: false, title: "격자 안쪽만 흰 띠", text: "양옆과 위 틈으로 사진과 글이 비쳐 막대가 떠 보이고, 아래 제목이 반쯤 잘려 보여요(11-24 시스템 탭, 쇼룸 진행 막대)." },
        ]}
      />
    </>
  );
}
