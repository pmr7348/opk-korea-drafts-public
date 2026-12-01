import Link from "next/link";
import { Callout, DoDont, Table } from "@/components/ds/blocks";
import DsFrame from "@/components/ds/DsFrame";
import { A11y, Size, UsageRelated, When } from "@/components/ds/extra";
import { DetailHead, H2, H3, P, Parts, SpecTables } from "@/components/ds/detail";
import spec from "@/content/ds/spec/faq.json";

export const metadata = { title: "자주 묻는 질문" };

const PARTS = { list: "5 묶음 위 선", item: "5 줄 아래 선", question: "2 질문 줄", "q-mark": "1 Q 표시", icon: "3 열고 닫기 표시", answer: "4 답" };

export default function AccordionDesign() {
  return (
    <>
      <DetailHead
        k="Components / Accordion"
        title="자주 묻는 질문"
        desc="질문 줄을 눌러 답을 여닫는 목록이에요. 고객이 실제로 묻는 말을 질문으로 두고, 답은 필요할 때만 열어 봐요."
        seed="details / summary (질문 목록), Accordion (정보 줄 SubBox)"
        where="방식 상세, 쇼룸, 끝까지 책임, 파트너의 「자주 묻는 질문」 / 서브 페이지의 정보 줄"
        base="/ds/components/accordion"
        tab="design"
        updated={spec.generated}
      />

      <When slug="accordion" />

      <H2 id="anatomy">구조</H2>
      <DsFrame demo="faq-anatomy" label="첫 질문이 열린 모습 — 번호는 아래 목록과 같아요" mobile={false} />
      <Parts
        items={[
          { n: 1, name: "Q 표시", en: "q-mark", desc: "질문 앞 초록 Q(48px 칸). 그림이 아니라 글자(::before)예요" },
          { n: 2, name: "질문 줄", en: "question", desc: "18px 중간 굵기. 줄 전체가 누르는 곳(높이 64px 이상)" },
          { n: 3, name: "열고 닫기 표시", en: "icon", desc: "닫히면 +, 열리면 − (14px, 0.3초에 돌아감)" },
          { n: 4, name: "답", en: "answer", desc: "질문 글과 같은 시작선(왼쪽 48px)에서 열림, 16px 보조 글" },
          { n: 5, name: "구분선", en: "item / list", desc: "줄마다 아래 1px 연한 선, 묶음 위도 1px 연한 선" },
        ]}
      />

      <H2 id="properties">속성</H2>
      <H3 id="open">열림 open</H3>
      <DsFrame demo="faq-open" label="닫힘 / 열림" mobile={false} />
      <Table
        className="ds-kv"
        head={["열림", "모양"]}
        rows={[
          ["닫힘 (기본)", "질문만 보이고 오른쪽 +"],
          ["열림", "답이 질문 아래로 열리고 + 가 − 로 돌아감"],
        ]}
      />
      <H3 id="kind">종류</H3>
      <DsFrame demo="accordion" label="질문 목록 / 정보 줄(SubBox)" />
      <Table
        head={["종류", "모양", "쓰는 곳", "부품"]}
        rows={[
          ["질문 목록", "Q + 질문, 답은 글", "자주 묻는 질문", <code key="a">MethodFaq</code>],
          ["정보 줄", "제목 + −/+, 열면 이름 | 값 표(4칸 격자)", "사양, 시스템 구성, 짧은 정리", <code key="b">SubBox</code>],
        ]}
      />
      <H3 id="state">상태 state</H3>
      <P>올리면 질문 글과 + 가 초록(fg-brand)으로 바뀌어요. 누르면 답이 열리고 + 의 세로 획이 0.3초에 누우며 − 가 돼요. 아래는 사이트 CSS의 실제 올림 / 초점 규칙을 그대로 고정한 모습이에요.</P>
      <DsFrame demo="accordion-states" label="기본 / 올림 / 초점 / 누름 / 열림 — 사이트 CSS 그대로" mobile={false} />
      <Table
        className="ds-kv"
        head={["상태", "무엇이 바뀌나"]}
        rows={[
          ["기본", "잉크 글 18px / 500, 초록 Q, 오른쪽 + (14px)"],
          ["올림 hover", "질문 글과 + 가 초록(fg-brand) — 누를 수 있는 줄임을 알려 줘요. 터치 화면에는 없음"],
          ["초점 focus", "질문 줄에 2px 잉크 테두리, 3px 띄움(키보드 Tab). 마우스로 누를 때는 그리지 않음(:focus:not(:focus-visible) 지움)"],
          ["누름 active", "따로 정하지 않음 — 마우스로는 올림과 같은 초록 글"],
          ["열림 open", "+ → −(0.3초), 답이 질문 아래로 열림(왼쪽 48px 시작선, 16px 보조 글)"],
          ["사용 안 함", "없음 — 질문 줄을 막지 않아요. 답이 아직 없으면 질문을 빼요"],
        ]}
      />
      <Callout title="11-24 고침">
        이식한 CSS(ent-port-1123.css)가 덮어 올림에 변화가 없던 것을 원래 의도대로 초록 글로 되돌렸어요(visual-1124.css).
      </Callout>
      <H3 id="multi">여러 개 열기</H3>
      <DsFrame demo="faq-multi" label="첫째와 셋째를 함께 연 모습" mobile={false} />
      <P>질문마다 따로 여닫아요. 하나를 열어도 다른 질문은 그대로예요.</P>
      <H3 id="width">폭 / 놓는 법</H3>
      <P>질문 목록은 구간 머리(「자주 묻는 질문」) 바로 아래, 페이지 여백 안쪽 전체 폭에 놓여요. 답 글은 46em 에서 줄을 바꿔 너무 길게 늘어지지 않아요.</P>
      <Table
        head={["폭", "질문 줄", "답"]}
        rows={[
          ["PC", "18px / 500, 위아래 24px(줄 높이 약 75px)", "16px, 줄 간격 1.7, 왼쪽 48px 시작선"],
          ["폰 (900px 이하)", "질문 16px, 줄 56px — 11-27 고침(옮겨 온 18px 규칙이 폰에서도 걸리던 것, T31)", "답 14px"],
        ]}
      />

      <Size slug="accordion" />

      <H2 id="guidelines">쓰는 법</H2>
      <H3 id="min">질문은 2개 이상</H3>
      <DoDont
        items={[
          { ok: true, title: "같은 주제 질문을 묶어서", text: "방식 하나에 3 ~ 6개. 고객이 실제로 묻는 순서대로.", demo: <DsFrame demo="faq-multi" bare mobile={false} minH={200} /> },
          { ok: false, title: "질문 하나만", text: "하나뿐이면 접지 말고 본문으로 바로 보여 줘요.", demo: <DsFrame demo="faq-dont-single" bare mobile={false} minH={90} /> },
        ]}
      />
      <H3 id="touch">누르는 곳은 질문 줄 전체</H3>
      <P>+ 표시만이 아니라 질문 줄 전체(높이 64px, 폰 56px)를 누르면 열려요. 질문 글 안에 다른 링크를 넣지 않아요.</P>
      <H3 id="behavior">여러 개 열기와 하나만 열기</H3>
      <Table
        head={["동작", "설명", "쓰는 곳"]}
        rows={[
          ["여러 개 열기", "질문마다 따로 열림. 비교하며 읽기 좋음", "자주 묻는 질문 (지금 사이트 전부)"],
          ["하나만 열기", "하나를 열면 나머지가 닫힘. 긴 목록에서 자리를 아낌", "쓰지 않음 — 필요하면 SEED Accordion 의 단일 열기"],
        ]}
      />
      <H3 id="scroll">답 안에서 스크롤하지 않기</H3>
      <P>답이 길어도 상자 안에 스크롤을 만들지 않고 페이지가 길어지게 둬요. 답이 다섯 줄을 넘으면 질문을 나눠요.</P>
      <H3 id="writing">질문과 답 쓰기</H3>
      <DoDont
        items={[
          { ok: true, title: "고객의 말로 묻고, 첫 문장에 답", text: "레일 청소는 어떻게 하나요? → 낮은 바닥 레일은 청소기 솔로 한 번 훑으면 돼요.", demo: <DsFrame demo="accordion-do-voice" bare mobile={false} minH={150} /> },
          { ok: false, title: "회사 말로 묻기", text: "「OPK 레일 시스템의 유지보수 정책은?」 은 고객이 쓰는 말이 아니고, 답도 할 일을 알려 주지 않아요.", demo: <DsFrame demo="accordion-dont-voice" bare mobile={false} minH={150} /> },
        ]}
      />

      <A11y slug="accordion" rows={[
          ["요소", "details / summary — 브라우저가 열림 상태를 알리고 Enter 나 Space 로 여닫아요"],
          ["정보 줄", "SEED Accordion — 버튼 역할, aria-expanded, 키보드 이동"],
          ["Q 표시", "글자(::before)라 화면 읽기가 「Q」 를 읽을 수 있어요. 질문 앞 「Q」 가 반복되면 aria-hidden 처리할지 정할 거리"],
          ["+ / − 표시", "aria-hidden — 열림은 요소가 알려 줘요"],
          ["대비", "질문 잉크 18.9:1, Q 초록 900 5.0:1, 답 보조 글 6.6:1"],
        ]} />

      <H2 id="spec">스펙</H2>
      <SpecTables
        comp="faq"
        parts={PARTS}
        groups={[
          { key: "base", title: "질문 목록 — 기본 / 올림 / 초점", desc: "기본이 아닌 상태는 기본과 달라진 값만 적었어요." },
          { key: "open", title: "열림 — 답" },
        ]}
      />

      <UsageRelated slug="accordion" />
      <Callout tone="note" title="더 볼 것">
        코드와 props는 <Link href="/ds/components/accordion/code">코드 탭</Link>에 있어요.
      </Callout>
    </>
  );
}
