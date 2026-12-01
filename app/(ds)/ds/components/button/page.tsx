import Link from "next/link";
import { Callout, DoDont, Table } from "@/components/ds/blocks";
import DsFrame from "@/components/ds/DsFrame";
import { A11y, Size, UsageRelated, When } from "@/components/ds/extra";
import { DetailHead, H2, H3, P, Parts, SpecTables } from "@/components/ds/detail";
import spec from "@/content/ds/spec/button.json";

export const metadata = { title: "버튼" };

const PARTS = { root: "1 틀", label: "2 글 칸", arrow: "3, 4 화살표 칸", fill: "채움 면(::before)" };

export default function ButtonDesign() {
  return (
    <>
      <DetailHead
        k="Components / Button"
        title="버튼"
        desc="다음 화면으로 이동하거나 무언가를 시작하게 하는 두 칸 버튼 [글 | →]이에요. 사이트 전체 50여 곳에서 같은 모양으로 써요."
        where="구간 머리 오른쪽, 페이지 끝 띠, 첫 화면, 상담 신청, 맞춤 옵션"
        base="/ds/components/button"
        tab="design"
        updated={spec.generated}
      />

      <When slug="button" />

      <H2 id="anatomy">구조</H2>
      <DsFrame demo="button-anatomy" label="번호는 아래 목록과 같아요" mobile={false} />
      <Parts
        items={[
          { n: 1, name: "틀", en: "root", desc: "1px 잉크 선 직각 상자. 높이 48px(PC와 폰 같음). 안쪽에 채움 면(::before)이 숨어 있다가 올리면 차올라요" },
          { n: 2, name: "글 칸", en: "label", desc: "누르면 일어나는 일. 좌우 22px, 16px 굵게(600)" },
          { n: 3, name: "나눔 선", en: "arrow 왼쪽 선", desc: "글 칸과 화살표 칸 사이 1px 세로선. 채움 버튼에서는 흰 35%" },
          { n: 4, name: "화살표 칸", en: "arrow", desc: "46 × 46 정사각. 안쪽 링크는 →, 바깥 링크는 ↗" },
        ]}
      />

      <H2 id="properties">속성</H2>
      <H3 id="look">모양 look</H3>
      <P>바탕에 따라 세 가지예요. 한 화면에서 가장 중요한 행동 하나만 fill이에요.</P>
      <DsFrame demo="button-looks" label="line / fill / light / 외부 링크 / button 요소" />
      <Table
        head={["look", "모양", "쓰는 곳"]}
        rows={[
          [<code key="a">line</code>, "흰 바탕, 잉크 선과 글 (기본값)", "구간 머리 오른쪽, 카드 묶음 아래, 두 번째 행동"],
          [<code key="b">fill</code>, "잉크 바탕, 흰 글", "한 화면의 가장 중요한 행동 하나 — 상담 신청, 구성 바꿔 보기"],
          [<code key="c">light</code>, "투명 바탕, 흰 선과 글", "사진, 검정 구간, 첫 화면 영상 위"],
        ]}
      />
      <H3 id="state">상태 state</H3>
      <P>올리면(hover) 채움 면이 0.45초에 걸쳐 차오르며 색이 뒤집히고, 화살표가 오른쪽으로 빠졌다 다시 들어와요. 아래는 사이트 CSS의 실제 올림 / 초점 규칙을 그대로 고정한 모습이에요.</P>
      <DsFrame demo="button-states" label="기본 / 올림 / 초점 / 누름 — look 마다" />
      <Table
        className="ds-kv"
        head={["상태", "무엇이 바뀌나"]}
        rows={[
          ["기본", "line 흰 바탕, fill 잉크 바탕, light 투명"],
          ["올림 hover", "채움 면이 꽉 차며 글과 선 색이 뒤집힘(line → 잉크 바탕 흰 글, fill → 흰 바탕 잉크 글). 터치 화면에는 없음"],
          ["초점 focus", "2px 테두리를 3px 띄워 그림(키보드 이동). 색은 글 색과 같음"],
          ["누름 active", "올림과 같은 모양(따로 정하지 않음)"],
          ["사용 안 함", "없음 — 사이트에서 막힌 버튼을 쓰지 않아요. 누를 수 없을 때는 버튼 대신 안내 문구를 둬요"],
        ]}
      />
      <H3 id="icon">화살표</H3>
      <DsFrame demo="button-icon" label="안쪽 링크 → / 바깥 링크 ↗" mobile={false} />
      <P>
        <code>external</code> 을 주면 화살표가 ↗ 로 바뀌고 새 창으로 열려요(지도, 외부 자료). 안쪽 페이지는 늘 → 예요.
      </P>
      <H3 id="element">요소</H3>
      <Table
        head={["요소", "언제", "어떻게"]}
        rows={[
          [<code key="a">{"<a>"}</code>, "다른 페이지로 갈 때 (대부분)", <code key="a2">{"<Btn href>"}</code>],
          [<code key="b">{"<button>"}</code>, "같은 화면에서 동작할 때 — 패널 열기, 폼 제출", <span key="b2">같은 className(<code>btn2 btn2-fill</code>)을 직접 써요</span>],
        ]}
      />
      <H3 id="width">폭</H3>
      <P>PC 는 글 길이만큼이에요. 폰(900px 이하)에서는 A 행동 버튼이 놓인 칸 폭을 꽉 채워요 — 페이지 구간이면 여백 안쪽 전체, 카드 안이면 카드 폭. 두 개 이상이면 위아래로 8px 간격, 주 행동(채움)이 위. 넓어지면 글 칸이 남은 폭을 채우고 글은 가운데, 화살표 칸은 오른쪽 끝이에요(11-25). B 도구 버튼, C 칩, D 글 링크는 폰에서도 내용만큼이고, 따라오는 장면 위에 떠 있는 버튼(OPK 마스터 「관심 등록」)과 비교함은 예외예요.</P>

      <H3 id="kinds">종류와 크기 (11-25 사이트 전체 통일)</H3>
      <P>사이트의 누르는 것은 네 가지뿐이에요. 같은 묶음 안의 버튼은 높이를 같게 두고, 칸이 좁으면 같은 폭으로 위아래에 둬요.</P>
      <DsFrame demo="button-kinds" label="A 행동 / B 도구 / B 아이콘 / C 칩 / D 글 링크 — 실제 부품" />
      <Table
        head={["종류", "쓰는 곳", "규격"]}
        rows={[
          ["A 행동 버튼", "상담 신청, 구성 바꿔 보기, 자세히, 쇼룸 방문 신청", "두 칸(글 | →) 48px, 16px / 600. 주 행동 채움 1개, 나머지 선, 어두운 바탕 위 흰. 폼 마지막 제출만 56px. 폰은 칸 폭 꽉 채움"],
          ["B 작은 도구 버튼", "공유하기, 맞춤 옵션, 지도 보기, 카탈로그 PDF, 열림 보기, 3D 보기 전환, 거르기", "한 칸 + 아이콘 40px, 14px / 600, 흰 바탕 1px 잉크 선(누르면 잉크). 누르는 영역 44px"],
          ["B 아이콘", "사진 위 비교 담기 +, 3D 열림 ▶", "36px 정사각, 누르는 영역 44px"],
          ["C 고르는 칩", "공간 / 느낌 / 방식, 1S · 2S, 아침 / 저녁, 거르기 시트 칸", "44px, 14px / 500(고른 것 600)"],
          ["D 글 링크", "「~ 보기 →」, 「~ 자세히 알아보기 →」", "상자 없이 밑줄 + 화살표"],
        ]}
      />
      <P>초록은 점과 선에만 써요 — 버튼을 초록으로 채우지 않아요. 두 칸 버튼은 글 안에 → 문자를 넣지 않아요(화살표 칸이 따로 있음). 측정 기록: <code>_workspace/qa-2026-11-25-buttons</code>.</P>

      <Size slug="button" />

      <H2 id="guidelines">쓰는 법</H2>
      <H3 id="one-fill">한 화면에 fill 하나</H3>
      <P>버튼 두 개를 나란히 둘 때는 중요한 것을 fill로 왼쪽에, 나머지를 line으로 오른쪽에 둬요.</P>
      <DoDont
        items={[
          { ok: true, title: "fill 하나 + line", text: "어느 것을 먼저 눌러야 할지 바로 보여요.", demo: <DsFrame demo="button-pair" bare mobile={false} minH={120} /> },
          { ok: false, title: "fill 두 개", text: "둘 다 중요해 보여서 어느 쪽도 먼저 보이지 않아요.", demo: <DsFrame demo="button-dont-fill2" bare mobile={false} minH={100} /> },
        ]}
      />
      <H3 id="label">글은 할 일을 짧게</H3>
      <DoDont
        items={[
          { ok: true, title: "명사형 2 ~ 10자", text: "상담 신청, 문 방식 보기, 규격표 받기(B2B)" },
          { ok: false, title: "긴 문장과 「여기를 눌러」", text: "글 칸이 길어지면 화살표 칸과 균형이 깨지고 폰에서 두 줄이 돼요.", demo: <DsFrame demo="button-dont-long" bare mobile={false} minH={100} /> },
        ]}
      />
      <H3 id="dark">어두운 바탕에서는 light</H3>
      <P>사진, 검정 구간, 첫 화면 영상 위에서는 line 대신 light를 써요. 사진 위에 흰 버튼(line)을 얹으면 사진과 겹쳐 무거워 보여요.</P>
      <H3 id="same">같은 행동은 같은 버튼</H3>
      <P>「파트너 문의」, 「상담 신청」처럼 같은 행동은 어느 페이지에서나 같은 두 칸 버튼이에요. 알약 모양이나 글만 있는 버튼과 섞지 않아요.</P>

      <A11y slug="button" rows={[
          ["역할", "이동은 a(링크), 같은 화면 동작은 button — 화면 읽기가 「링크」 / 「버튼」으로 알맞게 읽어요"],
          ["화살표", "aria-hidden — 글만 읽혀요(「상담 신청 링크」)"],
          ["초점", "2px 테두리, 3px 띄움 — 지우지 않아요"],
          ["누르는 영역", "48 × (글 + 46)px — 44px 기준을 넘어요"],
          ["바깥 링크", "새 창(target=_blank, rel=noreferrer). 화살표 ↗ 가 새 창임을 보여 줘요"],
          ["대비", "line 잉크 / 흰 18.9:1, fill 흰 / 잉크 18.9:1, 나눔 선(fill) 흰 35%는 장식"],
        ]} />

      <H2 id="spec">스펙</H2>
      <SpecTables
        comp="button"
        parts={PARTS}
        groups={[
          { key: "look=line", title: "look=line", desc: "채움 면 변형: 「숨김 scaleX(0)」 은 접혀 안 보임, 「없음 (none)」 은 꽉 차서 색이 뒤집힌 상태예요." },
          { key: "look=fill", title: "look=fill" },
          { key: "look=light", title: "look=light", desc: "검정 바탕 위에서 읽은 값이에요." },
        ]}
      />

      <UsageRelated slug="button" />
      <Callout tone="note" title="더 볼 것">
        코드와 props는 <Link href="/ds/components/button/code">코드 탭</Link>, 함께 쓰는 부품은 <Link href="/ds/components/section-head">구간 머리</Link>예요.
      </Callout>
    </>
  );
}
