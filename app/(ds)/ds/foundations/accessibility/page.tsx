import { Callout, DoDont, H2, P, PageHead, Table } from "@/components/ds/blocks";
import { contrast } from "@/content/ds/tokens";

export const metadata = { title: "접근성" };

const r = (a: string, b?: string) => `${contrast(a, b)?.toFixed(2)}:1`;

export default function Accessibility() {
  return (
    <>
      <PageHead k="Foundations / Accessibility" title="접근성" desc="누구나 읽고 누를 수 있어야 해요. 대비, 누르는 곳 크기, 키보드, 움직임, 대체 글 다섯 가지를 지켜요. 기준은 WCAG 2.2 AA예요." />

      <H2 id="contrast">대비</H2>
      <Table
        head={["대상", "기준", "OPK 값"]}
        rows={[
          ["본문, 작은 글(18px 미만)", "4.5:1 이상", `본문 ${r("#2a3038")}, 보조 ${r("#555d6d")}, 캡션 ${r("#6b7079")}`],
          ["큰 글(24px 이상, 굵은 19px 이상)", "3:1 이상", `초록 글자 ${r("#437d17")}`],
          ["선, 칸, 아이콘(UI)", "3:1 이상", `입력칸 경계 ${r("#868b94")}`],
          ["안내 문구(placeholder)", "4.5:1 이상", `${r("#6b7079")}`],
          ["초록 위 글자", "4.5:1 이상", `검정 ${r("#111111", "#6eb92b")} (흰 글자 ${r("#ffffff", "#6eb92b")} 금지)`],
          ["사진 위 배지", "4.5:1 이상", "검정 62% 바탕 + 흰 글자(밝은 사진 위 약 6.9:1)"],
        ]}
      />

      <H2 id="target">누르는 곳</H2>
      <P>
        버튼, 칩, 탭, 위아래 이동 버튼은 <b>44 × 44px 이상</b>(size-tap)이에요. 글 링크처럼 작아 보이는 것도 위아래 여백으로 누르는 영역을 넓혀요.
      </P>

      <H2 id="keyboard">키보드와 화면 읽기</H2>
      <Table
        head={["항목", "OPK"]}
        rows={[
          ["초점 표시", "2px 잉크 테두리(outline), 지우지 않아요"],
          ["탭, 칩 탭", "SEED 부품 — 화살표 키로 이동, 고른 것 알림"],
          ["열고 닫는 줄", "SEED 아코디언 — Enter / Space, 열림 상태 알림"],
          ["아이콘 버튼", "aria-label 로 이름(예: 「메뉴」 「위로 가기」)"],
          ["본문 건너뛰기", "화면 맨 앞에 「본문으로 건너뛰기」 링크(이 문서에 적용)"],
        ]}
      />

      <H2 id="motion">움직임</H2>
      <P>「움직임 줄이기」를 켠 사람에게는 3D 영상과 등장 효과를 보여 주지 않아요. 자동 재생 영상은 소리가 없고, 화면을 벗어나면 멈춰요.</P>

      <H2 id="alt">대체 글과 이미지 표시</H2>
      <Callout title="AI로 만든 사진은 밝혀요">AI로 만든 사진에는 「AI 연출 이미지」 배지를 붙이고, 공장, 사람, 실제 현장처럼 보이는 사진은 만들지 않아요.</Callout>
      <DoDont
        items={[
          { ok: true, title: "무엇이 보이는지", text: "alt=\"거실에 단 포켓도어, 블랙 프레임에 투명 유리\"" },
          { ok: false, title: "파일 이름이나 「이미지」", text: "alt=\"door_01.jpg\", alt=\"사진\" 은 아무것도 알려 주지 않아요." },
          { ok: true, title: "꾸밈 사진은 비우기", text: "글과 같은 내용을 반복하는 사진은 alt=\"\" 로 비워 화면 읽기에서 건너뛰어요." },
          { ok: false, title: "색으로만 구분", text: "필수 / 오류를 빨간색으로만 알리지 말고 글로도 적어요." },
        ]}
      />
    </>
  );
}
