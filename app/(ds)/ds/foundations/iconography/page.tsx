import { DoDont, H2, P, PageHead, Preview, Table } from "@/components/ds/blocks";
import { LifeIcon } from "@/components/c/MethodGuide";

export const metadata = { title: "아이콘" };

const LIFE = ["손끼임", "소음", "틈바람", "공간", "문턱", "개방감", "닫힘", "인상", "밀폐", "습기"];
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

export default function Iconography() {
  return (
    <>
      <PageHead k="Foundations / Iconography" title="아이콘" desc="아이콘은 24칸 위에 그린 선 아이콘이에요. 잉크 선 하나에 꼭 필요한 곳만 초록으로 강조해요." />

      <H2 id="set">생활 아이콘</H2>
      <P>방식 상세 「매일 쓰면 느끼는 차이」에서 쓰는 10가지예요. 실제 부품(LifeIcon)을 그대로 보여 줘요.</P>
      <Preview label="24칸, 선 1.5, 끝 둥글게, 강조 선(.g)은 green-700">
        <ul className="ds-icons">
          {LIFE.map((k) => (
            <li key={k}>
              <LifeIcon k={k} />
              <span>{k}</span>
            </li>
          ))}
        </ul>
      </Preview>

      <H2 id="spec">규격</H2>
      <Table
        head={["항목", "값"]}
        rows={[
          ["캔버스", "24 × 24 (viewBox 0 0 24 24), 바깥 2px은 비움"],
          ["선", "1.5 (작은 화살표 16칸은 1.4), 끝과 꺾임 둥글게"],
          ["색", "잉크 color-fg-neutral, 강조 한 획만 color-palette-green-700"],
          ["크기", "목록 32px, 카드 안 24px, 글 옆 화살표 14 ~ 16px"],
          ["채움", "쓰지 않아요(선만). 체크 표시는 예외"],
        ]}
      />

      <H2 id="arrow">화살표</H2>
      <P>링크와 버튼 끝의 화살표는 하나만 써요. 올리면 오른쪽으로 4px 움직여요.</P>
      <Preview>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#111", fontSize: 14 }}>
          자세히 보기 <Arrow />
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--opk-color-fg-brand)", fontSize: 14, fontWeight: 700 }}>
          거실 문 고르는 법 보기 <Arrow />
        </span>
      </Preview>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "글과 함께", text: "아이콘만으로 뜻을 전하지 않아요. 옆에 이름을 함께 써요." },
          { ok: false, title: "색을 채운 컬러 아이콘", text: "초록 면으로 채운 아이콘은 선 아이콘 사이에서 튀어요. 한 벌로 맞춰요." },
          { ok: true, title: "강조는 한 획", text: "초록은 그 아이콘의 핵심 한 부분에만 써요." },
          { ok: false, title: "아이콘만 있는 버튼에 이름 없음", text: "아이콘 버튼에는 aria-label 로 이름을 꼭 붙여요." },
        ]}
      />
    </>
  );
}
