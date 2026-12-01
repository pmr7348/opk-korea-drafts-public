import type { ReactNode } from "react";
import { Badge, Button, Card, CheckList, FaqItem, FaqList, SectionHead, TextLink } from "@/design-system/custom";
import { CalloutDemo, CheckboxDemo, CheckboxStatesDemo, ChipRadioDemo, ChipStatesDemo, ChipToggleDemo, ChoiceCardDemo, ChoiceStatesDemo, PlayDemo, TextFieldDemo, TextFieldStatesDemo } from "./demos";
import { Code, DoDont, Example, H3, Note, P, Props, Table } from "./blocks";
import { Anatomy, Compare, Hierarchy, Part, Sizes, Spec, States } from "./comp";
import { ComponentDoc, Usage } from "./doc-template";

/*
 * 부품 상세 — 11-26 부터 모두 ComponentDoc 틀(doc-template.tsx)로. 순서와 칸 이름은 틀이 정해요.
 * 머리(반영 상태) → 미리보기 → 언제 쓰나 → 구조 → 종류 → 크기 → 상태 → 가이드라인 → 사이트에서 쓰는 곳 → 디자인 토큰 → 접근성 → 코드 → 관련 부품
 */

const Ul = ({ items }: { items: ReactNode[] }) => (
  <ul className="dsx-ul">
    {items.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
);
const Arr = () => <span className="ods-btn__arrow">→</span>;
const Photo = ({ src, children, pad = 16 }: { src: string; children: ReactNode; pad?: number }) => (
  <span style={{ display: "flex", padding: pad, background: `#9a9a95 url(${src}) center/cover` }}>{children}</span>
);
const PlayIco = ({ stop }: { stop?: boolean }) => <svg viewBox="0 0 12 12">{stop ? <path d="M3 3h6v6H3z" /> : <path d="M3.5 2.2 10 6l-6.5 3.8z" />}</svg>;


/* 11-26 상세 디테일 ④ — 정적 모양 */
const FakeCard = ({ state, shadow, line, w = 170, img = "/media/doors/perfect-sliding-1.jpg" }: { state?: string; shadow?: boolean; line?: boolean; w?: number; img?: string }) => (
  <span className="ods-card" data-state={state} style={{ width: w, background: line ? "#fff" : undefined, outline: line ? "1px solid #e1e1e1" : undefined, boxShadow: shadow ? "0 12px 28px rgba(0,0,0,.18)" : undefined, transform: shadow ? "translateY(-6px)" : undefined }}>
    <span className="ods-card__media">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" />
    </span>
    <span className="ods-card__label">Perfect sliding</span>
    <span className="ods-card__title">퍼펙트 슬라이딩</span>
  </span>
);
const PhotoBox = ({ children, w = 220, h = 140 }: { children?: ReactNode; w?: number; h?: number }) => (
  <span style={{ position: "relative", display: "block", width: w, height: h, background: "#9a9a95 url(/media/doors/hidden-hanger-1.jpg) center/cover" }}>{children}</span>
);
const PlayIcoBtn = ({ big }: { big?: boolean }) => (
  <span className="ods-play" style={big ? { width: 64, height: 64 } : undefined}>
    <svg viewBox="0 0 12 12"><path d="M3.5 2.2 10 6l-6.5 3.8z" /></svg>
  </span>
);
const FakeCallout = ({ tone = "neutral", title, children }: { tone?: "neutral" | "critical"; title?: string; children: ReactNode }) => (
  <span style={{ display: "block", width: 300, padding: 14, fontSize: 13, lineHeight: 1.55, background: tone === "critical" ? "#fdf0f0" : "#f5f5f5", color: tone === "critical" ? "#921708" : "#151715" }}>
    {title && <b style={{ fontWeight: 600, marginRight: 6 }}>{title}</b>}
    {children}
  </span>
);

/* 관련 부품 링크 — 한 곳에서 */
const R = {
  button: { href: "/ds/components/button", t: "버튼", d: "실제 행동 하나 — 상담 신청, 모두 보기" },
  link: { href: "/ds/components/text-link", t: "글 링크", d: "버튼보다 낮은 이동 — 제목 줄 오른쪽, 카드 안" },
  play: { href: "/ds/components/play-button", t: "사진 위 재생 버튼", d: "터치 화면에서 3D 열림 보기" },
  chip: { href: "/ds/components/chip", t: "칩", d: "2개 이상 중 고르기, 거르기" },
  choice: { href: "/ds/components/choice-card", t: "고르는 사진 카드", d: "사진을 보고 하나 고르기" },
  checkbox: { href: "/ds/components/checkbox", t: "체크박스", d: "동의, 여러 개 따로 고르기" },
  field: { href: "/ds/components/text-field", t: "입력칸", d: "이름, 번호 같은 짧은 입력" },
  head: { href: "/ds/components/section-head", t: "구간 머리", d: "라벨 → 제목 → 설명" },
  card: { href: "/ds/components/card", t: "카드", d: "사진이 있는 링크 카드" },
  badge: { href: "/ds/components/badge", t: "배지", d: "사진 위 정보 꼬리표" },
  check: { href: "/ds/components/check", t: "체크 목록", d: "장점, 조건 나열" },
  faq: { href: "/ds/components/faq", t: "자주 묻는 질문", d: "구간 끝 질문 모음" },
  callout: { href: "/ds/components/callout", t: "안내 상자", d: "알아 둘 것, 제출 오류" },
  photo: { href: "/ds/foundations/photo", t: "사진 (파운데이션)", d: "사진 위 유리, 배지 자리" },
  motion: { href: "/ds/foundations/motion", t: "움직임 (파운데이션)", d: "확대 1.05, 시간, 곡선" },
  writing: { href: "/ds/foundations/writing", t: "글쓰기 (파운데이션)", d: "버튼 이름, 오류 문구" },
};

/* ═════════ 버튼 ═════════ */
export function ButtonPage() {
  return (
    <ComponentDoc
      en="Button"
      title="버튼"
      desc="사용자가 다음 행동을 하도록 돕는 알약 모양 버튼이에요. 모양은 강조가 아니라 자리로 정해요. 실제 행동은 채운 버튼, 목록 아래 혼자 있으면 선 버튼, 사진 위에서는 유리 버튼."
      src="OPK"
      seed="SEED ActionButton 대신. 알약 모양, 자리 규칙, 유리 종류가 달라서 커스텀"
      status={{ site: 0, plan: "사이트는 btn2, ts-cta, cf2-cta, sv-btn 등 20여 가지 클래스로 따로 그려요. 부품 바꾸기 4단계(다솜님 확인 뒤)에서 옮겨요." }}
      preview={
        <Example code={`<Button href="/showroom/consult" arrow>상담 신청</Button>\n<Button variant="line">디자인 32개 모두 보기</Button>`}>
          <Button arrow>상담 신청</Button>
          <Button variant="line">디자인 32개 모두 보기</Button>
        </Example>
      }
      when={{
        use: ["상담 신청, 파트너 문의, 신청서 제출처럼 실제로 무언가를 하는 행동", "목록 아래 가운데 혼자 있는 「모두 보기 / 더 보기」", "첫 화면 사진, 영상 위의 행동 하나"],
        not: [
          ["다른 페이지 설명으로 넘어가는 이동", "글 링크"],
          ["네모 카드 안의 행동", "글 링크"],
          ["보기 중에서 고르거나 거르기", "칩"],
          ["사진 위에서 영상 재생 / 멈춤", "사진 위 재생 버튼"],
        ],
      }}
      anatomy={
        <>
          <P>버튼은 컨테이너 안에 글(라벨)이 있고, 다음 단계로 넘어가는 버튼에만 오른쪽 화살표를 붙여요. 왼쪽 아이콘은 쓰지 않아요.</P>
          <Anatomy
            figure={
              <Part n={1} pos="left" className="ods-btn ods-btn--fill ods-btn--arrow">
                <Part n={2}>상담 신청</Part>
                <Part n={3} pos="right" className="ods-btn__arrow">
                  →
                </Part>
              </Part>
            }
            parts={[
              ["컨테이너", "알약 모양 바탕. 높이 48 고정, 폭은 글에 맞춤(Hug) 또는 가득(Fill)."],
              ["라벨", "16 / 600, 자간 0. 무엇을 하는지 + 대상, 명사형 2 ~ 8자(상담 신청, 파트너 문의)."],
              ["화살표", "다음 화면으로 넘어갈 때만. 글과 8 떨어지고, 올리면 3px 오른쪽으로."],
            ]}
          />
        </>
      }
      variants={
        <>
          <P>세 가지뿐이에요. 강조 정도가 아니라 놓이는 자리가 종류를 정해요.</P>
          <States
            items={[
              { t: "fill / 채움", node: <Button arrow>상담 신청</Button> },
              { t: "line / 선", node: <Button variant="line">모두 보기</Button> },
              {
                t: "glass / 유리",
                node: (
                  <Photo src="/media/showroom/sr-homevisit.webp">
                    <Button variant="glass" arrow>
                      둘러보기
                    </Button>
                  </Photo>
                ),
              },
            ]}
          />
          <H3>폭</H3>
          <P>기본은 글에 맞춤(Hug). 폰 화면 아래에 붙는 신청 버튼과 신청서 제출 버튼만 폭 가득(Fill, block)으로 써요.</P>
          <Example code={`<Button block arrow>상담 신청</Button>`} bg="gray">
            <div className="full" style={{ maxWidth: 375, margin: "0 auto", padding: 16, background: "#fff" }}>
              <Button block arrow>
                상담 신청
              </Button>
            </div>
          </Example>
        </>
      }
      sizes={
        <>
          <Sizes
            head={["크기", "높이", "좌우 여백", "화살표 쪽 여백", "글", "쓰는 곳"]}
            rows={[
              ["large (기본)", "48", "24", "20", "16 / 600", "모든 행동 버튼"],
              ["medium", "40", "20", "16", "14 / 600", "표 안, 좁은 띠, 필터 옆"],
            ]}
          />
          <Example code={`<Button size="medium">작게</Button>\n<Button>기본</Button>`}>
            <Button size="medium" arrow>
              medium 40
            </Button>
            <Button arrow>large 48</Button>
          </Example>
          <Note>11-26 사이트 점검: 도어 계열 페이지만 버튼이 폰 44 / 넓은 화면 52 로 달랐던 것(생성 파일 규칙이 이김)을 모든 페이지 48 로 맞췄어요. 마스터 「관심 등록」 44 / 14 도 48 / 16 으로.</Note>
        </>
      }
      states={
        <>
          <States
            items={[
              { t: "기본", node: <span className="ods-btn ods-btn--fill ods-btn--arrow">상담 신청<Arr /></span> },
              { t: "올림 / 누름", node: <span className="ods-btn ods-btn--fill ods-btn--arrow" data-state="hover">상담 신청<Arr /></span> },
              { t: "키보드 초점", node: <span className="ods-btn ods-btn--fill ods-btn--arrow" data-state="focus">상담 신청<Arr /></span> },
              { t: "비활성", node: <span className="ods-btn ods-btn--fill" aria-disabled="true">신청하기</span> },
            ]}
          />
          <States
            items={[
              { t: "선 기본", node: <span className="ods-btn ods-btn--line">모두 보기</span> },
              { t: "선 올림", node: <span className="ods-btn ods-btn--line" data-state="hover">모두 보기</span> },
              { t: "선 초점", node: <span className="ods-btn ods-btn--line" data-state="focus">모두 보기</span> },
              { t: "선 비활성", node: <span className="ods-btn ods-btn--line" aria-disabled="true">모두 보기</span> },
            ]}
          />
        </>
      }
      guidelines={
        <>
          <H3>자리로 정하는 위계</H3>
          <Hierarchy
            rows={[
              ["높음", <code key="f">fill</code>, "화면에 1개", "상담 신청, 파트너 문의, 신청서 제출 같은 실제 행동"],
              ["중간", <code key="l">line</code>, "목록마다 1개", "목록 아래 가운데 혼자 — 모두 보기, 더 보기"],
              ["사진 위", <code key="g">glass</code>, "사진마다 1개", "첫 화면 사진, 영상 위 행동"],
              ["낮음", <code key="t">TextLink</code>, "여러 개", "제목 줄 오른쪽, 글 안, 네모 카드 안 행동"],
            ]}
          />
          <H3>나란히 둘 때</H3>
          <DoDont
            items={[
              { do: true, demo: <><Button arrow>상담 신청</Button><TextLink href="#">쇼룸 위치 보기</TextLink></>, t: "채운 버튼 하나 + 글 링크. 무엇이 중요한지 바로 보여요." },
              { do: false, demo: <><Button>담기</Button><Button>비교</Button><Button>공유</Button></>, t: "채운 버튼 셋 이상 나란히. 모두 같아 보여 고르기 어려워요." },
              { do: true, demo: <TextLink href="#">규격과 조합 보기</TextLink>, t: "네모 카드 안 행동은 글 링크로." },
              { do: false, demo: <div style={{ background: "#fff", padding: 16, outline: "1px solid #e1e1e1" }}><Button variant="line" size="medium">자세히</Button></div>, t: "카드 안 선 버튼. 카드 선과 버튼 선이 겹쳐 보여요." },
            ]}
          />
          <H3>라벨 쓰기</H3>
          <DoDont
            items={[
              { do: true, demo: <Button arrow>상담 신청</Button>, t: "무엇을 하는지 + 대상, 명사형 2 ~ 8자. 같은 동작은 사이트 어디서든 같은 말(소비자 = 상담 신청, 파트너 = 파트너 문의)." },
              { do: false, demo: <Button>여기를 눌러 상담을 신청하세요</Button>, t: "문장처럼 길게, 「확인」 「자세히 보기」처럼 목적지를 모르는 말." },
            ]}
          />
          <H3>아이콘 / 긴 라벨</H3>
          <Ul items={["화살표(→)는 사이트 안 다른 화면으로 넘어가는 버튼에만, 바깥 사이트는 ↗. 같은 화면 안에서 끝나는 행동(담기, 닫기)에는 붙이지 않아요.", "왼쪽 아이콘과 화살표를 함께 쓰지 않아요.", "화살표 버튼은 숫자가 같아도 오른쪽이 넓어 보여서 왼 24 / 오 20 으로 맞춰요(시각 보정).", "버튼 글은 줄을 바꾸지 않아요(nowrap). 영어로 길어져 폰에서 넘칠 것 같으면 폭 가득(block)으로 바꾸거나 글을 줄여요."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare
            head={["버튼", "글 링크", "칩"]}
            rows={[
              ["하는 일", "행동 하나 (신청, 이동)", "다른 곳으로 이동", "정보 고르기, 거르기"],
              ["모양", "알약, 채움 / 선 / 유리", "밑줄 + 화살표 글", "알약, 선 → 고르면 먹색"],
              ["개수", "자리마다 1개", "여러 개", "2개 이상 묶음"],
              ["예", "상담 신청", "거실 문 자세히 보기", "오전 / 오후 / 상관없음"],
            ]}
          />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/button.webp", cap: "홈 — 선 버튼 「문 방식 전체 보기」 (btn2, PC)" }}
          intro="아직 부품을 쓰지 않고 페이지마다 같은 모양을 따로 그려요. 값(높이 48, 16 / 600, 화살표 여백)은 11-26 점검으로 맞춰 둔 상태예요."
          rows={[
            ["홈, 서브 공통", "components/r/Btn.tsx", "btn2 (채움을 ::before 로 그림)"],
            ["도어 첫 화면", "components/r/TopSlides.tsx", "ts-cta"],
            ["관리", "components/b/CareService.tsx", "sv-btn"],
            ["도어 목록 / 상세", "app/(site)/doors/gk-doors.css (생성 파일)", "px-btn, cf2-cta 등"],
          ]}
          note={<Note>바꿀 때: 한 묶음씩 전후 화면 / 숫자 비교, 다솜님 디자인 모양 그대로(부품 바꾸기 4단계).</Note>}
        />
      }
      tokens={
        <>
          <Spec
            title="공통"
            rows={[
              ["기본", "컨테이너", "최소 높이", "--opk-size-button", "48px"],
              ["기본", "컨테이너", "좌우 여백", "--opk-dimension-x6", "24px"],
              ["화살표", "컨테이너", "오른쪽 여백", "--opk-dimension-x5", "20px"],
              ["기본", "컨테이너", "모서리", "--opk-radius-full", "999px"],
              ["기본", "컨테이너", "글 ↔ 화살표", "--opk-dimension-x2", "8px"],
              ["기본", "라벨", "글 크기 / 굵기", "--opk-text-body / --opk-font-weight-semibold", "16px / 600"],
              ["기본", "컨테이너", "색 바뀜", "--opk-duration-d4", "0.2s"],
              ["올림", "화살표", "밀림", "--opk-duration-d5", "0.25s, 3px"],
              ["초점", "컨테이너", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 3px"],
            ]}
          />
          <Spec
            title="fill / 채움"
            rows={[
              ["기본", "컨테이너", "바탕", "--opk-color-bg-neutral-solid", "#151715"],
              ["기본", "라벨", "글", "--opk-color-fg-neutral-inverted", "#ffffff"],
              ["올림", "컨테이너", "바탕", "--opk-color-bg-neutral-solid-pressed", "#000000"],
              ["비활성", "컨테이너", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
              ["비활성", "라벨", "글", "--opk-color-fg-disabled", "#999999"],
            ]}
          />
          <Spec
            title="line / 선"
            rows={[
              ["기본", "컨테이너", "바탕", "transparent", "투명"],
              ["기본", "컨테이너", "선", "--opk-color-stroke-neutral-contrast", "1px #151715"],
              ["기본", "라벨", "글", "--opk-color-fg-neutral", "#151715"],
              ["올림", "컨테이너", "바탕", "--opk-color-bg-neutral-solid", "#151715"],
              ["올림", "라벨", "글", "--opk-color-fg-neutral-inverted", "#ffffff"],
            ]}
          />
          <Spec
            title="glass / 유리"
            rows={[
              ["기본", "컨테이너", "바탕", "--opk-glass-button-bg", "rgba(255, 255, 255, 0.2)"],
              ["기본", "컨테이너", "흐림", "--opk-glass-blur", "10px"],
              ["기본", "컨테이너", "선", "--opk-glass-line", "1px rgba(255, 255, 255, 0.14)"],
              ["기본", "라벨", "글", "고정 흰", "#ffffff"],
              ["올림", "컨테이너", "바탕", "--opk-glass-button-bg-hover", "rgba(255, 255, 255, 0.3)"],
              ["초점", "컨테이너", "테두리", "고정 흰", "2px #ffffff"],
            ]}
          />
          <Spec
            title="medium"
            rows={[
              ["기본", "컨테이너", "최소 높이", "--opk-size-button-sm", "40px"],
              ["기본", "컨테이너", "좌우 여백", "--opk-dimension-x5", "20px (화살표 쪽 16)"],
              ["기본", "라벨", "글 크기", "--opk-text-sub", "14px"],
            ]}
          />
        </>
      }
      a11y={["글이 없는 버튼(아이콘만)은 aria-label 로 이름을 붙여요.", "보이는 높이 48(작게 40). 폰에서 누르는 곳은 44 아래로 내리지 않아요.", "링크로 이동하면 href(a), 같은 화면에서 일어나면 button. 모양이 같아도 태그는 하는 일로 골라요.", "키보드 초점은 잉크 2px 테두리, 사진 위 유리 버튼은 흰 테두리."]}
      code={
        <>
          <Code code={`import { Button } from "@/design-system/custom";\n\n<Button href="/showroom/consult" arrow>상담 신청</Button>          // 링크\n<Button type="submit" block>신청하기</Button>                        // 폼 제출\n<Button variant="line" onClick={more}>더 보기</Button>\n<Button variant="glass" href="/showroom" arrow>쇼룸 둘러보기</Button>`} />
          <Props
            rows={[
              ["variant", '"fill" | "line" | "glass"', '"fill"', "자리에 따른 모양"],
              ["size", '"large" | "medium"', '"large"', "48px / 40px"],
              ["arrow", "boolean", "false", "→ 붙이기. 오른쪽 여백 20 (시각 보정)"],
              ["block", "boolean", "false", "폭 가득"],
              ["href", "string", "", "있으면 Next Link, 없으면 button"],
              ["type", '"button" | "submit"', '"button"', "폼 안에서 제출할 때 submit"],
              ["disabled", "boolean", "false", "회색 바탕, 연한 글, 누를 수 없음"],
              ["onClick", "() => void", "", "누를 때"],
            ]}
          />
        </>
      }
      related={[R.link, R.chip, R.play, R.writing]}
    />
  );
}

/* ═════════ 글 링크 ═════════ */
export function TextLinkPage() {
  return (
    <ComponentDoc
      en="Text link"
      title="글 링크"
      desc="밑줄과 화살표가 붙은 16 / 600 글 링크. 버튼보다 한 단계 낮은 행동으로, 제목 줄 오른쪽, 글 안, 네모 카드 안에 써요."
      src="OPK"
      seed="SEED 에 밑줄 + 화살표 글 링크가 없어서 커스텀"
      status={{ site: 0, plan: "사이트는 구간마다 밑줄 링크 클래스를 따로 써요. 버튼과 함께 부품 바꾸기 4단계에서 옮겨요." }}
      preview={
        <Example code={`<TextLink href="/doors/spaces/living">거실 문 자세히 보기</TextLink>`}>
          <TextLink href="#">거실 문 자세히 보기</TextLink>
        </Example>
      }
      when={{
        use: ["구간 제목 줄 오른쪽 — 「거실 문 자세히 보기 →」", "네모 카드 안의 행동", "설명 문장 끝 — 「개인정보 처리방침 →」"],
        not: [
          ["화면의 주된 행동(신청, 문의)", "채운 버튼"],
          ["목록 아래 가운데 혼자", "선 버튼"],
          ["사진 전체를 누르는 이동", "카드"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={1} pos="left" className="ods-link">
              <Part n={2}>거실 문 자세히 보기</Part>
              <Part n={3} pos="right" className="ods-btn__arrow">
                →
              </Part>
            </Part>
          }
          parts={[
            ["밑줄", "글 아래 1px, 글과 2px. 글 색을 따라가요."],
            ["라벨", "16 / 600, 줄높이 1.3."],
            ["화살표", "글과 6px. 올리면 3px 오른쪽."],
          ]}
        />
      }
      variants={
        <States
          items={[
            { t: "기본 (흰 / 회색 바탕)", node: <TextLink href="#">포켓도어 자세히</TextLink> },
            { t: "inverted (어두운 바탕)", node: <span style={{ display: "flex", padding: 16, background: "#151715" }}><TextLink href="#" inverted>OPK 이야기</TextLink></span> },
          ]}
        />
      }
      sizes={{ none: "한 가지(16 / 600). 글 안에 들어가도 본문과 같은 크기라 따로 크기를 두지 않아요. 작은 자리(바닥, 표 안)는 덧영역으로 누르는 곳만 키워요." }}
      states={
        <States
          items={[
            { t: "기본", node: <span className="ods-link">포켓도어 자세히<Arr /></span> },
            { t: "올림 (화살표 3px →)", node: <span className="ods-link" data-state="hover">포켓도어 자세히<Arr /></span> },
            { t: "키보드 초점", node: <span className="ods-link" data-state="focus">포켓도어 자세히<Arr /></span> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>어디에</H3>
          <Table head={["자리", "예"]} rows={[["구간 제목 줄 오른쪽", "「거실 문 자세히 보기 →」"], ["네모 카드 안 행동", "카드 아래 「규격과 조합 보기 →」"], ["글 안", "설명 문장 끝의 「개인정보 처리방침 →」"]]} />
          <H3>글만 읽어도 어디로 가는지</H3>
          <DoDont
            items={[
              { do: true, demo: <TextLink href="#">거실 문 자세히 보기</TextLink>, t: "대상까지 — 화면 읽기로 링크만 모아 들어도 뜻이 통해요." },
              { do: false, demo: <TextLink href="#">자세히 보기</TextLink>, t: "「자세히 보기」 「여기」만 — 같은 화면에 여럿이면 어디로 가는지 몰라요." },
            ]}
          />
          <H3>카드 안 행동은 글 링크로</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", gap: 12, width: 220, padding: 16, background: "#fff" }}><b style={{ fontSize: 15 }}>퍼펙트 슬라이딩</b><TextLink href="#">규격과 조합 보기</TextLink></span>, t: "카드 선과 겹치지 않고 가볍게." },
              { do: false, demo: <span style={{ display: "grid", gap: 12, width: 220, padding: 16, background: "#fff", outline: "1px solid #e1e1e1" }}><b style={{ fontSize: 15 }}>퍼펙트 슬라이딩</b><span className="ods-btn ods-btn--line ods-btn--medium">규격과 조합 보기</span></span>, t: "카드 안 선 버튼 — 카드 선과 버튼 선이 겹쳐 보여요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["글 링크", "버튼", "경로"]} rows={[["하는 일", "다른 곳으로 이동 (낮은 강조)", "행동 하나 (높은 강조)", "위 단계로 이동"], ["모양", "밑줄 + 화살표 16 / 600", "알약 48", "13 #555, 사이 ›"], ["개수", "여러 개", "자리마다 1개", "페이지에 1줄"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/text-link.webp", cap: "홈 쇼룸 띠 — 「쇼룸 안내 →」 (rst-link, PC)" }}
          intro="아직 부품을 쓰지 않아요. 모양(밑줄 + 화살표 16 / 600)은 11-19 규칙으로 맞춰 둔 상태예요."
          rows={[
            ["홈 쇼룸 띠, 역사, 소식", "components/r/RShowroom.tsx, RHistory.tsx, EntNews.tsx", "rst-link, rw-link"],
            ["홈 / 관리 구간 끝", "components/r/*, components/b/CareService.tsx", "rs-more, rsc-more, sv-link 등 구간마다 다른 클래스"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "라벨", "글 크기 / 굵기", "--opk-text-body / --opk-font-weight-semibold", "16px / 600"],
            ["기본", "라벨", "줄높이", "—", "1.3"],
            ["기본", "라벨", "글", "--opk-color-fg-neutral", "#151715"],
            ["기본", "밑줄", "선 / 거리", "currentColor", "1px, 글과 2px"],
            ["기본", "글 ↔ 화살표", "간격", "—", "6px"],
            ["올림", "화살표", "밀림 / 시간", "--opk-duration-d5", "3px / 0.25s"],
            ["초점", "링크", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 3px"],
            ["inverted", "라벨 / 밑줄", "글", "고정 흰", "#ffffff"],
            ["기본", "덧영역", "누르는 곳", "--opk-size-tap", "위아래 12 · 좌우 6 더해 약 44"],
            ["바깥 사이트", "화살표", "모양", "—", "↗ (사이트 안은 →)"],
          ]}
        />
      }
      a11y={["보이는 글은 짧아도 누르는 곳은 보이지 않는 덧영역으로 44px 안팎.", "새 창으로 열면 「새 창」을 글에 밝혀요.", "같은 화면에 같은 글의 링크가 여럿이면 대상을 붙여 구분해요."]}
      code={
        <>
          <Code code={`import { TextLink } from "@/design-system/custom";\n\n<TextLink href="/doors/spaces/living">거실 문 자세히 보기</TextLink>\n<TextLink href="/brand" inverted>OPK 이야기</TextLink>`} />
          <Props rows={[["href", "string", "", "이동할 곳"], ["inverted", "boolean", "false", "어두운 바탕 위 흰 글"]]} />
        </>
      }
      related={[R.button, R.card, R.writing]}
    />
  );
}

/* ═════════ 재생 버튼 ═════════ */
export function PlayPage() {
  const SRC = "/media/doors/hidden-hanger-1.jpg";
  return (
    <ComponentDoc
      en="Play button"
      title="사진 위 재생 버튼"
      desc="문 카드의 3D 열림 영상을 터치 화면에서 재생하는 36px 원형 유리 버튼. 실사를 먼저 보여 주고, 원할 때만 열리는 모습을 봐요."
      src="OPK"
      seed="SEED 에 사진 위 재생 토글이 없어서"
      status={{ site: 0, plan: "사이트의 폰 ▶ 버튼(도어 카드, 11-25)은 같은 규칙으로 따로 그려요. 카드 부품과 함께 옮겨요." }}
      preview={
        <Example bg="gray" code={`<PlayButton on={on} label="행거도어 여는 모습 3D로 보기" onClick={() => setOn(!on)} />`}>
          <PlayDemo />
        </Example>
      }
      when={{
        use: ["터치 화면에서 문 카드 사진을 3D 열림 영상으로 바꿔 볼 때", "실사가 먼저 보여야 하고, 움직임은 원할 때만 볼 때"],
        not: [
          ["PC 마우스 화면", "카드에 올리면 재생 (버튼 숨김)"],
          ["영상이 본문인 곳(자료실 설치 영상)", "영상 플레이어 (추가 예정)"],
          ["다른 페이지로 넘어가기", "카드 / 버튼"],
        ],
      }}
      anatomy={
        <Anatomy
          bg="photo"
          figure={
            <Part n={1} pos="left" className="ods-play">
              <Part n={2} pos="right">
                <svg viewBox="0 0 12 12" aria-hidden="true" style={{ width: 11, height: 11, fill: "#fff", display: "block" }}>
                  <path d="M3.5 2.2 10 6l-6.5 3.8z" />
                </svg>
              </Part>
            </Part>
          }
          parts={[
            ["유리 원", "36px, 검정 35% 유리 + 흐림 10 + 흰 선 14%. 누르는 곳은 44px."],
            ["아이콘", "▶ 재생 전 / ■ 재생 중. 11px 흰색."],
          ]}
        />
      }
      variants={
        <>
          <P>모양은 한 가지예요. 화면 종류에 따라 버튼이 있고 없고가 달라져요.</P>
          <Table
            head={["화면", "동작"]}
            rows={[
              ["마우스 (PC)", "버튼을 숨기고, 카드에 올리면 재생 / 떼면 사진"],
              ["터치 (폰, 태블릿)", "사진 왼쪽 아래 ▶. 누르면 재생, ■ 로 사진. 화면 밖으로 나가면 멈춤"],
              ["움직임 줄이기", "버튼도 영상도 없음"],
            ]}
          />
        </>
      }
      sizes={{ none: "36px 한 가지. 사진 크기와 상관없이 같은 크기로 둬야 어느 카드에서나 같은 버튼으로 읽혀요." }}
      states={
        <States
          items={[
            { t: "재생 전 ▶", node: <Photo src={SRC} pad={20}><span className="ods-play"><PlayIco /></span></Photo> },
            { t: "재생 중 ■", node: <Photo src={SRC} pad={20}><span className="ods-play" aria-pressed="true"><PlayIco stop /></span></Photo> },
            { t: "키보드 초점", node: <Photo src={SRC} pad={20}><span className="ods-play" data-state="focus"><PlayIco /></span></Photo> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>작게, 왼쪽 아래</H3>
          <DoDont
            items={[
              { do: true, demo: <PhotoBox><span style={{ position: "absolute", left: 12, bottom: 12 }}><PlayIcoBtn /></span><span className="ods-badge ods-badge--photo" style={{ position: "absolute", right: 12, bottom: 16 }}>거실</span></PhotoBox>, t: "36 원, 사진 끝에서 12. 오른쪽 아래 배지와 가운데선을 맞춰요." },
              { do: false, demo: <PhotoBox><span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}><PlayIcoBtn big /></span></PhotoBox>, t: "가운데 큰 ▶ — 사진(문)을 가리고, 영상 플레이어처럼 보여요." },
            ]}
          />
          <H3>실사가 먼저</H3>
          <DoDont
            items={[
              { do: true, t: "실사 사진이 기본, ▶ 를 눌러야 3D — 고객은 실제 문을 먼저 봐요." },
              { do: false, t: "카드가 화면 가운데 오면 저절로 3D — 실사를 볼 수 없어요(11-25 사용자 의견)." },
            ]}
          />
          <Ul items={["버튼은 카드 링크 밖(링크의 부모)에 둬요. 눌러도 다른 페이지로 넘어가지 않아요.", "영상은 누를 때만 받아요(preload none). 저절로 재생하지 않아요.", "화면 밖으로 나가면 멈춰요."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["재생 버튼", "아이콘 버튼", "영상 (자료실)"]} rows={[["하는 일", "사진 ↔ 3D 열림 바꾸기", "이전 · 다음 · 닫기", "설치 영상 보기"], ["자리", "카드 사진 왼쪽 아래", "헤더, 사진 양옆", "목록 썸네일 (길이 배지)"], ["화면", "터치에만 보임", "모두", "모두"]]} />
        </>
      }
      usage={
        <Usage
          intro="부품 대신 같은 규칙으로 따로 그려요(두 사이트 모두 11-25 반영)."
          rows={[
            ["홈 방식 카드 (폰)", "components/gk/site/DoorMotion.tsx", "dm-play (카드 위에 띄워 그림) — 도어 목록 / 디자인 목록은 11-26 중문 종류 목록으로 넘어감"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "원", "크기", "--opk-size-play", "36px"],
            ["기본", "원", "누르는 곳", "--opk-size-tap", "44px"],
            ["기본", "원", "바탕 / 흐림 / 선", "--opk-glass-badge-bg / --opk-glass-blur / --opk-glass-line", "검정 35% / 10px / 흰 14%"],
            ["재생 중", "원", "바탕", "고정", "rgba(21, 23, 21, 0.8)"],
            ["기본", "원", "모서리", "--opk-radius-full", "9999px"],
            ["기본", "아이콘", "크기 / 색", "—", "11px / #ffffff (▶ 재생 전 · ■ 재생 중)"],
            ["기본", "자리", "사진 끝에서", "—", "왼쪽 12 · 아래 12"],
            ["초점", "원", "테두리", "--opk-color-stroke-neutral-contrast", "2px, 바깥 3px"],
            ["움직임 줄이기", "원 / 영상", "표시", "prefers-reduced-motion", "없음"],
          ]}
        />
      }
      a11y={["aria-pressed 로 재생 중인지 알려요.", "이름은 무엇을 보는지까지 — 「행거도어 여는 모습 3D로 보기」.", "움직임 줄이기 설정이면 아예 보이지 않아요."]}
      code={
        <>
          <Code code={`import { PlayButton } from "@/design-system/custom";\n\n<PlayButton on={on} label="행거도어 여는 모습 3D로 보기" onClick={() => setOn(!on)} />`} />
          <Props rows={[["on", "boolean", "", "재생 중이면 ■"], ["label", "string", "", "재생 전 이름 (○○ 여는 모습 3D로 보기)"], ["onClick", "() => void", "", "재생 / 멈춤"]]} />
        </>
      }
      related={[R.card, R.badge, R.motion]}
    />
  );
}

/* ═════════ 칩 ═════════ */
const FakeChips = ({ on = 1, items = ["오전", "오후", "상관없음"] }: { on?: number; items?: string[] }) => (
  <span style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
    {items.map((t, i) => (
      <span key={t} className={`dsx-fakechip${i === on ? " on" : ""}`}>
        {t}
      </span>
    ))}
  </span>
);
export function ChipPage() {
  return (
    <ComponentDoc
      en="Chip"
      title="칩"
      desc="정보를 고르거나 거를 때 쓰는 알약. 2개 이상 묶음으로만 써요. SEED Chip 의 동작(역할, 키보드)은 그대로, 모양만 OPK 로 바꿨어요."
      src="SEED"
      seed="@seed-design/react Chip, recipes/chip.css + opk-seed.css (C01)"
      status={{ site: 0, plan: "사이트 신청서는 ct-seg 등으로 따로 그려요. 부품 바꾸기 3단계(다솜님 확인 뒤)에서 SEED Chip 으로 옮겨요." }}
      preview={
        <Example code={`<Chip.RadioRoot aria-label="희망 시간대" value={v} onValueChange={setV}>\n  <Chip.RadioItem value="오전" variant="outlineWeak" size="large"><Chip.Label>오전</Chip.Label></Chip.RadioItem>\n  …\n</Chip.RadioRoot>`}>
          <ChipRadioDemo />
        </Example>
      }
      when={{
        use: ["2개 이상 보기 중 하나 고르기 — 희망 시간대, 공사 시기", "여러 개 고르기 — 문을 달 공간", "목록 거르기 — 중문 종류, 느낌"],
        not: [
          ["보기가 하나뿐(동의)", "체크박스"],
          ["사진을 봐야 고를 수 있음", "고르는 사진 카드"],
          ["같은 자리 내용 바꾸기", "탭"],
          ["고르는 게 아니라 행동", "버튼"],
          ["누를 수 없는 정보 표시", "배지"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={1} pos="left" className="dsx-fakechip on">
              <Part n={2} pos="right">오후</Part>
            </Part>
          }
          parts={[
            ["컨테이너", "알약, 높이 44(누르는 곳 그대로), 좌우 16. 기본은 옅은 선 1px, 고르면 검정 바탕."],
            ["라벨", "14 / 500, 한두 단어. 고르면 흰 글."],
          ]}
        />
      }
      variants={
        <>
          <Table
            head={["종류", "SEED", "고르는 수", "쓰는 곳"]}
            rows={[
              ["하나 고르기", "Chip.RadioRoot + RadioItem", "1개 (다시 누르면 그대로)", "희망 시간대, 공사 시기"],
              ["여럿 고르기", "Chip.Toggle 묶음", "0개 이상", "문을 달 공간, 목록 거르기"],
            ]}
          />
          <Example code={`<Chip.Toggle variant="outlineWeak" size="large" defaultChecked><Chip.Label>거실</Chip.Label></Chip.Toggle>`}>
            <ChipToggleDemo />
          </Example>
        </>
      }
      sizes={
        <>
          <Sizes head={["크기", "높이", "좌우 여백", "글", "칩 사이", "쓰는 곳"]} rows={[["large (OPK 기본)", "44", "16", "14 / 500", "8", "모든 칩"]]} />
          <Note>SEED 의 medium(36) · small(32) 은 폰 누르는 곳 44 를 못 채워서 쓰지 않아요.</Note>
        </>
      }
      states={<ChipStatesDemo />}
      guidelines={
        <>
          <H3>묶음에는 이름</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", gap: 8 }}><b style={{ fontSize: 14, fontWeight: 600 }}>희망 시간대</b><FakeChips /></span>, t: "묶음 위에 무엇을 고르는지 이름을 둬요. 화면 읽기도 이 이름으로 묶음을 알려요." },
              { do: false, demo: <FakeChips />, t: "이름 없이 칩만 — 오전 / 오후가 무엇의 시간인지 알 수 없어요." },
            ]}
          />
          <H3>2개 이상, 짧게</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeChips items={["거실", "방 사이", "드레스룸", "현관"]} on={0} />, t: "한두 단어. 칩 사이 8, 넘치면 다음 줄로." },
              { do: false, demo: <span style={{ display: "flex", gap: 8 }}><span className="dsx-fakechip on">문 크기를 아직 몰라요</span></span>, t: "칩 하나만, 문장처럼 길게 — 하나면 체크박스, 문장이면 설명 글이에요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare
            head={["칩", "체크박스", "고르는 사진 카드", "탭"]}
            rows={[
              ["하는 일", "짧은 보기 고르기 · 거르기", "동의, 따로 켜고 끄기", "사진으로 하나 고르기", "같은 자리 내용 바꾸기"],
              ["보기 수", "2 ~ 8개", "1개부터", "2 ~ 4개", "2 ~ 6개"],
              ["고른 표시", "검정 바탕", "검정 네모 + 체크", "먹색 2px + 체크", "글 폭 밑줄"],
            ]}
          />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/chip.webp", cap: "상담 신청서 — 희망 시간대 (ct-seg, PC). 모양이 칩이 아니라 붙은 칸이에요 — 바꿀 때 확인" }}
          intro="아직 SEED Chip 을 쓰지 않아요. 같은 모양을 클래스로 그려요."
          rows={[
            ["상담 신청서 — 시간대, 시기, 공간", "components/site/ConsultForm.tsx", "ct-seg, ct-spaces"],
            ["중문 종류 목록 거르기 /doors/all", "components/gk/c/DoorsCatalog.tsx", "목록 거르기 버튼 (다솜님 작업 영역)"],
          ]}
        />
      }
      tokens={
        <Spec
          note="SEED 가 읽는 --seed-* 를 OPK 토큰으로 이었고(opk-tokens.css), 모양은 opk-seed.css C01 에서 덮었어요(11-26 고른 칩 바탕이 SEED 회색으로 지던 것 바로잡음)."
          rows={[
            ["기본", "컨테이너", "높이", "--opk-size-tap", "44px"],
            ["기본", "컨테이너", "좌우 여백", "--opk-dimension-x4", "16px"],
            ["기본", "컨테이너", "모서리", "--opk-radius-full", "9999px"],
            ["기본", "컨테이너", "선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["기본", "컨테이너", "바탕", "--opk-color-bg-layer-default", "#ffffff"],
            ["기본", "라벨", "글 크기 / 굵기 / 색", "--opk-text-sub / --opk-font-weight-medium / --opk-color-fg-neutral", "14px / 500 / #151715"],
            ["올림", "컨테이너", "선", "--opk-color-stroke-neutral-contrast", "1px #151715"],
            ["고름", "컨테이너", "바탕", "--opk-color-bg-neutral-solid", "#151715"],
            ["고름", "라벨", "글", "--opk-color-fg-neutral-inverted", "#ffffff"],
            ["고름 + 올림", "컨테이너", "바탕", "--opk-color-bg-neutral-solid-pressed", "#000000"],
            ["초점", "컨테이너", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 2px"],
            ["비활성", "컨테이너 / 라벨", "바탕 / 글", "--opk-color-bg-neutral-weak / --opk-color-fg-disabled", "#f5f5f5 / #999999"],
            ["기본", "칩 사이", "간격", "--opk-dimension-x2", "8px"],
          ]}
        />
      }
      a11y={["SEED 가 radio / checkbox 역할과 키보드(화살표, 스페이스)를 맡아요.", "묶음에 aria-label 또는 aria-labelledby(보이는 이름과 이어 둠).", "고른 표시는 바탕색 하나라 색만으로 알리지 않게 — 화면 읽기는 「선택됨」으로 읽어요."]}
      code={
        <>
          <Code code={`import { Chip } from "@/design-system/seed/ui/chip";\n\n<Chip.RadioRoot aria-labelledby="time-lb" value={time} onValueChange={(v) => v && setTime(v)}>\n  {["오전", "오후", "상관없음"].map((t) => (\n    <Chip.RadioItem key={t} value={t} variant="outlineWeak" size="large">\n      <Chip.Label>{t}</Chip.Label>\n    </Chip.RadioItem>\n  ))}\n</Chip.RadioRoot>`} />
          <Props
            rows={[
              ["variant", '"outlineWeak"', '"outlineWeak"', "OPK 는 이 하나만 (C01)"],
              ["size", '"large"', '"large"', "높이 44 — medium / small 쓰지 않음"],
              ["value / onValueChange", "string / (v) => void", "", "RadioRoot — 고른 값"],
              ["checked / onCheckedChange", "boolean / (c) => void", "", "Toggle — 켜짐"],
              ["defaultChecked", "boolean", "false", "Toggle 처음 값"],
              ["disabled", "boolean", "false", "#f5f5f5 바탕, #999 글"],
            ]}
          />
        </>
      }
      related={[R.checkbox, R.choice, R.button, R.badge]}
    />
  );
}

/* ═════════ 고르는 사진 카드 ═════════ */
export function ChoicePage() {
  return (
    <ComponentDoc
      en="Choice card"
      title="고르는 사진 카드"
      desc="사진을 보고 하나를 고르는 카드(상담 방법, 샘플 종류). 고른 카드는 먹색 2px 테두리, 체크, 진초록 제목 세 가지로만 표시해요."
      src="OPK"
      seed="SEED 에 사진이 있는 radio 카드가 없어서"
      status={{ site: 0, plan: "사이트 신청서 상담 방법 카드(ct-card)가 같은 규칙으로 따로 그려요. 부품 바꾸기 3단계에서 옮겨요." }}
      preview={
        <Example pad={false} code={`<ChoiceCard name="way" value="전화 상담" checked={v === "전화 상담"} onChange={setV}\n  img="/media/contact/ct-call.webp" label="Call" title="전화 상담" meta={["평일 09:00~18:00", "전화 상담 무료"]} />`}>
          <div style={{ padding: 24, width: "100%" }}>
            <ChoiceCardDemo />
          </div>
        </Example>
      }
      when={{
        use: ["사진이 고르는 데 도움이 될 때 — 상담 방법(전화 / 방문 / 쇼룸)", "보기가 2 ~ 4개로 적을 때"],
        not: [
          ["글만으로 충분하거나 보기가 많음", "칩"],
          ["고르는 게 아니라 다른 페이지로 이동", "카드"],
          ["여러 개를 따로 켜고 끄기", "체크박스"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "flex", gap: 16, alignItems: "center", padding: 12, background: "#fff", outline: "2px solid #151715", outlineOffset: -2, width: 300 }}>
              <Part n={1} pos="top" as="div" className="dsx-anat-img">
                <Part n={2} pos="right" className="dsx-anat-tick">✓</Part>
              </Part>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <Part n={3} pos="right"><small style={{ fontSize: 12, fontWeight: 600, color: "#478419" }}>CALL</small></Part>
                <Part n={4} pos="right"><b style={{ fontSize: 18, fontWeight: 500, color: "#478419" }}>전화 상담</b></Part>
                <Part n={5} pos="bottom"><span className="ods-badge ods-badge--tag">상담 무료</span></Part>
              </div>
            </div>
          }
          parts={[
            ["사진", "폰 88 × 88, PC 4 : 3. 올리면 사진만 1.05."],
            ["체크", "초록 원 + 흰 체크 — PC 28, 폰 20. 고를 때만 보여요."],
            ["영문 라벨", "12 / 600 진초록 대문자."],
            ["제목", "18 / 500. 고르면 진초록."],
            ["정보 칩", "26 회색 알약 12 / 600. 고른 뒤에도 회색 그대로."],
          ]}
        />
      }
      variants={{ none: "한 가지. 화면 폭에 따라 배치만 바뀌어요(아래 크기)." }}
      sizes={
        <>
          <Sizes head={["화면", "배치", "사진", "설명", "안쪽"]} rows={[["PC", "사진 위 / 글 아래, 세 장 나란히", "4 : 3", "보임", "16 · 20"], ["폰 (760 이하)", "사진 왼쪽 + 글 오른쪽 한 줄", "88 × 88", "숨김 (칩만)", "12"]]} />
        </>
      }
      states={<ChoiceStatesDemo />}
      guidelines={
        <>
          <H3>고른 표시는 세 가지만</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "flex", gap: 6 }}><span className="ods-badge ods-badge--tag">평일 09:00~18:00</span><span className="ods-badge ods-badge--tag">상담 무료</span></span>, t: "고른 카드도 정보 칩은 회색 그대로 — 테두리, 체크, 제목만 바뀌어요." },
              { do: false, demo: <span style={{ display: "flex", gap: 6 }}><span className="ods-badge ods-badge--brand">평일 09:00~18:00</span><span className="ods-badge ods-badge--brand">상담 무료</span></span>, t: "고르면 칩까지 초록 — 칩을 따로 고른 것처럼 읽혀요(11-25 상담 카드 QA)." },
            ]}
          />
          <H3>선은 outline 2px</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 120, height: 60, background: "#fff", outline: "2px solid #151715", outlineOffset: -2 }} />, t: "2px — 화면 배율이 바뀌어도 고른 카드가 또렷해요." },
              { do: false, demo: <span style={{ display: "block", width: 120, height: 60, background: "#fff", outline: "1px solid #151715", outlineOffset: -1 }} />, t: "1px — 배율에 따라 기본 카드(회색 1px)와 구분이 안 돼요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["고르는 사진 카드", "카드", "칩"]} rows={[["하는 일", "폼 안에서 하나 고르기", "다른 페이지로 이동", "짧은 보기 고르기"], ["누르면", "고른 표시가 남음", "페이지가 바뀜", "검정 바탕으로 남음"], ["사진", "있음 (고르는 근거)", "있음 (주인공)", "없음"]]} />
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/choice-card.webp", cap: "상담 신청서 — 상담 방법 (ct-ways, PC)" }} rows={[["상담 신청서 — 상담 방법", "components/site/ConsultForm.tsx", "ct-ways, ct-card (11-25 선택 2px)"]]} />}
      tokens={
        <Spec
          rows={[
            ["기본", "컨테이너", "선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1 (outline, 안쪽)"],
            ["기본", "컨테이너", "바탕 / 모서리", "--opk-color-bg-layer-default / --opk-radius-none", "#ffffff / 0"],
            ["고름", "컨테이너", "선", "--opk-color-stroke-neutral-contrast", "2px #151715"],
            ["초점", "컨테이너", "테두리", "--opk-color-stroke-neutral-contrast", "2px, 바깥 2px"],
            ["고름", "체크", "바탕 / 크기", "--opk-color-bg-brand-solid", "#6eb92b / PC 28 · 폰 20"],
            ["고름", "제목", "글", "--opk-color-fg-brand", "#478419"],
            ["기본", "제목", "글 크기 / 굵기", "--opk-font-size-t6 / --opk-font-weight-medium", "18px / 500"],
            ["기본", "영문 라벨", "글", "--opk-font-size-t2 / --opk-color-fg-brand", "12px / 600 #478419"],
            ["기본", "정보 칩", "바탕 / 높이 / 글", "--opk-color-bg-neutral-weak / --opk-size-chip", "#f5f5f5 / 26px / 12px 600 #555"],
            ["올림", "사진", "확대 / 시간", "--opk-scale-zoom / --opk-duration-zoom", "1.05 / 1.2s"],
            ["기본", "글 묶음", "안쪽", "--opk-dimension-x4 / x5", "위 16 · 좌우 20"],
            ["폰", "컨테이너", "안쪽 / 사진", "--opk-dimension-x3", "12px / 88px"],
          ]}
        />
      }
      a11y={["안에 진짜 input type=radio — 화살표 키로 옮겨 다녀요.", "묶음에 role=radiogroup 과 이름.", "영문 라벨은 화면 읽기에서 숨겨요(aria-hidden). 제목만 읽혀요."]}
      code={
        <>
          <Code code={`import { ChoiceCard } from "@/design-system/custom";\n\n<div role="radiogroup" aria-label="상담 방법">\n  <ChoiceCard name="way" value="전화 상담" checked={v === "전화 상담"} onChange={setV}\n    img="/media/contact/ct-call.webp" label="Call" title="전화 상담" meta={["평일 09:00~18:00"]} />\n</div>`} />
          <Props
            rows={[
              ["name / value / checked", "string / string / boolean", "", "진짜 radio 값"],
              ["onChange", "(v: string) => void", "", "고를 때"],
              ["img", "string", "", "사진"],
              ["label / title / desc", "string / ReactNode", "", "영문 라벨, 제목, 설명(폰에서 숨김)"],
              ["meta", "string[]", "[]", "회색 정보 칩"],
            ]}
          />
        </>
      }
      related={[R.chip, R.card, R.checkbox]}
    />
  );
}

/* ═════════ 체크박스 ═════════ */
const FakeBox = ({ on, off, label }: { on?: boolean; off?: boolean; label: string }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, fontSize: 16, color: off ? "#999" : "#151715" }}>
    <i style={{ display: "grid", placeItems: "center", width: 24, height: 24, flex: "none", background: on ? "#151715" : off ? "#f5f5f5" : "#fff", boxShadow: on ? "none" : off ? "inset 0 0 0 1px #e1e1e1" : "inset 0 0 0 1px #999", color: "#fff", fontSize: 14, fontStyle: "normal" }}>{on ? "✓" : ""}</i>
    {label}
  </span>
);
export function CheckboxPage() {
  return (
    <ComponentDoc
      en="Checkbox"
      title="체크박스"
      desc="동의, 여러 개 따로 켜고 끄기. SEED Checkbox 를 tone=neutral 로 써서 고르면 먹색 네모예요."
      src="SEED"
      seed="@seed-design/react Checkbox, recipes/checkbox.css + opk-seed.css (C05)"
      status={{ site: 0, plan: "사이트 신청서 동의 칸(ct-terms)은 따로 그려요. 부품 바꾸기 3단계에서 옮겨요." }}
      preview={
        <Example code={`<Checkbox tone="neutral" size="large" label="개인정보 수집과 이용에 동의해요 (필수)" />`}>
          <CheckboxDemo />
        </Example>
      }
      when={{
        use: ["약관, 개인정보 수집 동의", "서로 상관없는 여러 항목을 따로 켜고 끄기"],
        not: [
          ["보기 중 하나만 고르기", "칩 (하나 고르기)"],
          ["사진을 보고 고르기", "고르는 사진 카드"],
          ["누를 수 없는 장점 나열", "체크 목록"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={3} pos="bottom" as="div">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 6px" }}>
                <Part n={1} pos="top"><i style={{ display: "grid", placeItems: "center", width: 24, height: 24, background: "#151715", color: "#fff", fontSize: 14, fontStyle: "normal" }}>✓</i></Part>
                <Part n={2} pos="right"><span style={{ fontSize: 16 }}>개인정보 수집 동의 (필수)</span></Part>
              </span>
            </Part>
          }
          parts={[
            ["네모", "24 × 24, 직각. 기본은 #999 선 1px(입력 부품 선), 고르면 먹색 바탕 + 흰 체크."],
            ["라벨", "16 / 400, 네모와 8. 라벨을 눌러도 체크돼요."],
            ["줄", "높이 44 — 누르는 곳."],
          ]}
        />
      }
      variants={
        <>
          <P>tone=neutral 한 가지만 써요.</P>
          <DoDont
            items={[
              { do: true, demo: <FakeBox on label="neutral — 먹색" />, t: "OPK — 먹색 네모. 초록은 점과 선에만 써요." },
              { do: false, demo: <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16 }}><i style={{ display: "grid", placeItems: "center", width: 24, height: 24, background: "#6eb92b", color: "#fff", fontSize: 14, fontStyle: "normal" }}>✓</i>brand — 초록</span>, t: "SEED 기본(tone=brand) — 넓은 초록 면이 생겨요. 쓰지 않아요." },
            ]}
          />
        </>
      }
      sizes={<Sizes head={["크기", "네모", "줄 높이", "글", "네모 ↔ 글"]} rows={[["large (OPK 기본)", "24", "44", "16 / 400", "8"]]} />}
      states={<CheckboxStatesDemo />}
      guidelines={
        <>
          <H3>동의는 비워 둔 채로</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeBox label="소식 받기 (선택)" />, t: "처음엔 비어 있게. 사람이 직접 눌러 동의해요." },
              { do: false, demo: <FakeBox on label="소식 받기 (선택)" />, t: "미리 체크 — 모르고 동의하게 돼요." },
            ]}
          />
          <H3>필수 / 선택은 라벨 끝에</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeBox label="개인정보 수집 동의 (필수)" />, t: "라벨 끝 괄호로 — 읽는 순서대로 알 수 있어요." },
              { do: false, demo: <FakeBox label="* 개인정보 수집 동의" />, t: "별표만 — 무엇을 뜻하는지 따로 설명이 필요해요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["체크박스", "칩 (여럿 고르기)", "체크 목록"]} rows={[["하는 일", "동의, 따로 켜고 끄기", "짧은 보기 여럿 고르기", "장점 나열 (누를 수 없음)"], ["모양", "네모 + 라벨", "알약", "진초록 체크 선 + 글"], ["한 줄", "긴 문장도 됨", "한두 단어", "한 줄 안팎"]]} />
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/checkbox.webp", cap: "상담 신청서 — 개인정보 동의 (ct-terms, PC)" }} rows={[["상담 신청서 — 동의", "components/site/ConsultForm.tsx", "ct-terms, ct-tick"]]} />}
      tokens={
        <Spec
          note="opk-seed.css C05 — 11-26 줄 높이가 SEED 36 으로 남던 것, 빈 네모 선이 #e1e1e1 로 거의 안 보이던 것, 비활성 바탕이 SEED 회색이던 것 바로잡음."
          rows={[
            ["기본", "네모", "크기 / 모서리", "--opk-radius-none", "24 × 24 / 0"],
            ["기본", "네모", "선", "--opk-color-stroke-neutral-muted", "1px #999999 (입력 부품 선, 3 : 1)"],
            ["올림", "네모", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
            ["고름", "네모", "바탕", "--seed-color-bg-neutral-solid → --opk-color-bg-neutral-solid", "#151715"],
            ["고름", "체크", "색", "--opk-color-fg-neutral-inverted", "#ffffff"],
            ["초점", "네모", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 2px (SEED 파랑 대신)"],
            ["비활성", "네모 / 라벨", "바탕 / 글", "--opk-color-bg-neutral-weak / --opk-color-fg-disabled", "#f5f5f5 / #999999"],
            ["기본", "라벨", "글", "--opk-text-body / --opk-color-fg-neutral", "16px / 400 #151715"],
            ["기본", "줄", "최소 높이", "--opk-size-tap", "44px"],
            ["기본", "네모 ↔ 라벨", "간격", "--opk-dimension-x2", "8px"],
            ["기본", "묶음 안 줄 사이", "간격", "—", "4px"],
          ]}
        />
      }
      a11y={["label 을 꼭 넣어요 — 라벨 글을 눌러도 체크돼요.", "묶음이면 CheckboxGroup 과 이름.", "필수 동의를 빠뜨리면 제출 때 오류 글로 알려요(색만으로 알리지 않음)."]}
      code={
        <>
          <Code code={`import { Checkbox } from "@/design-system/seed/ui/checkbox";\n\n<Checkbox tone="neutral" size="large" label="개인정보 수집과 이용에 동의해요 (필수)" checked={ok} onCheckedChange={setOk} />`} />
          <Props
            rows={[
              ["tone", '"neutral"', '"neutral"', "OPK 는 이 하나만 (brand 쓰지 않음)"],
              ["size", '"large"', '"large"', "네모 24, 줄 44"],
              ["label", "ReactNode", "", "라벨 (필수)"],
              ["checked / defaultChecked", "boolean", "false", "켜짐"],
              ["onCheckedChange", "(c: boolean) => void", "", "바뀔 때"],
              ["disabled", "boolean", "false", "#f5f5f5 네모, #999 글"],
            ]}
          />
        </>
      }
      related={[R.chip, R.field, R.check, R.callout]}
    />
  );
}

/* ═════════ 입력칸 ═════════ */
const FakeField = ({ label, v, ph, err, help, state }: { label: string; v?: string; ph?: string; err?: string; help?: string; state?: "focus" | "error" }) => (
  <span style={{ display: "grid", gap: 6, width: 220 }}>
    <b style={{ fontSize: 14, fontWeight: 500 }}>{label}</b>
    <span style={{ padding: "10px 12px", fontSize: 14, color: v ? "#151715" : "#999", background: "#fff", boxShadow: state === "error" ? "inset 0 0 0 2px #e5484d" : state === "focus" ? "inset 0 0 0 2px #151715" : "inset 0 0 0 1px #999" }}>{v || ph}</span>
    {(err || help) && <small style={{ fontSize: 12, color: err ? "#e5484d" : "#555" }}>{err || help}</small>}
  </span>
);
export function TextFieldPage() {
  return (
    <ComponentDoc
      en="Text field"
      title="입력칸"
      desc="이름, 번호 입력. SEED TextField 에 직각 모서리, #999 선, 잉크 초점을 입혔어요."
      src="SEED"
      seed="@seed-design/react TextField, recipes/text-input.css + opk-seed.css (C07)"
      status={{ site: 0, plan: "사이트 신청서 입력칸(ct-f)은 따로 그려요. 부품 바꾸기 3단계에서 옮겨요." }}
      preview={
        <Example code={`<TextField label="휴대폰 번호" description="숫자만 적어 주세요." required>\n  <TextFieldInput placeholder="01012345678" inputMode="numeric" />\n</TextField>`}>
          <TextFieldDemo />
        </Example>
      }
      when={{
        use: ["이름, 휴대폰 번호, 주소처럼 짧은 자유 입력"],
        not: [
          ["정해진 보기 중 고르기", "칩"],
          ["동의 한 줄", "체크박스"],
          ["여러 줄 글(요청 사항)", "여러 줄 입력칸 (추가 예정)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <span style={{ display: "grid", gap: 6, width: 260 }}>
              <Part n={1} pos="left"><b style={{ fontSize: 14, fontWeight: 500 }}>휴대폰 번호 *</b></Part>
              <Part n={2} pos="left" as="div"><span style={{ display: "block", padding: "12px 14px", fontSize: 15, color: "#999", background: "#fff", boxShadow: "inset 0 0 0 1px #999" }}>01012345678</span></Part>
              <Part n={3} pos="left"><small style={{ fontSize: 12, color: "#555" }}>숫자만 적어 주세요.</small></Part>
              <Part n={4} pos="left"><small style={{ fontSize: 12, color: "#e5484d" }}>01로 시작하는 10~11자리 번호를 적어 주세요.</small></Part>
            </span>
          }
          parts={[
            ["라벨", "16 / 500, 늘 보여요. 필수면 * (화면 읽기는 「필수」)."],
            ["입력칸", "높이 52, 안쪽 16, 직각, 선 #999 1px. 글 16."],
            ["설명", "14 / 400 #555 — 무엇을 어떻게 적는지 한 줄."],
            ["오류", "14 / 400 빨강 — 고치는 방법까지. 오류일 땐 설명 대신."],
          ]}
        />
      }
      variants={<Table head={["종류", "모양", "다른 점"]} rows={[["글 (기본)", "같음", "inputMode=\"text\" — 글 자판"], ["숫자 (휴대폰, 우편번호)", "같음", "inputMode=\"numeric\" — 숫자 자판, 자리 글 01012345678"]]} />}
      sizes={<Sizes head={["크기", "높이", "안쪽 좌우", "글", "라벨 ↔ 칸"]} rows={[["large (OPK 기본)", "52", "16", "16 / 400", "8"]]} />}
      states={<TextFieldStatesDemo />}
      guidelines={
        <>
          <H3>오류는 고치는 방법으로</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeField label="휴대폰 번호" v="123456789" err="01로 시작하는 10~11자리 번호를 적어 주세요." state="error" />, t: "무엇을 어떻게 고치면 되는지 한 문장." },
              { do: false, demo: <FakeField label="휴대폰 번호" v="123456789" err="잘못된 값입니다." state="error" />, t: "「잘못된 값」 — 무엇을 고쳐야 할지 몰라요." },
            ]}
          />
          <H3>라벨은 칸 위에 늘</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeField label="이름" v="김다" state="focus" />, t: "적는 동안에도 무엇을 적는 칸인지 보여요." },
              { do: false, demo: <span style={{ display: "block", width: 220, padding: "10px 12px", fontSize: 14, background: "#fff", boxShadow: "inset 0 0 0 2px #151715" }}>김다</span>, t: "자리 글을 라벨 대신 — 적기 시작하면 사라져요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["입력칸", "칩", "체크박스"]} rows={[["하는 일", "자유롭게 적기", "정해진 보기 고르기", "동의, 켜고 끄기"], ["잘못될 수 있음", "있음 — 오류 글", "없음", "필수 빠뜨림만"]]} />
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/text-field.webp", cap: "상담 신청서 첫 칸 — 방문 희망 날짜 (ct-f, PC). 사이트는 밑줄 입력칸, 디자인 시스템은 사방 선이에요 — 바꿀 때 확인" }} rows={[["상담 신청서 — 이름, 번호, 주소", "components/site/ConsultForm.tsx", "ct-f, ct-lb"]]} />}
      tokens={
        <Spec
          note="opk-seed.css C07 — 11-26 선이 SEED 기본 #e1e1e1(대비 부족)로 남던 것을 규칙대로 #999 로 바로잡음."
          rows={[
            ["기본", "입력칸", "높이 / 모서리", "--opk-radius-none", "52px / 0"],
            ["기본", "입력칸", "선", "--opk-color-stroke-neutral-muted", "1px #999999"],
            ["기본", "입력칸", "안쪽 좌우", "--opk-dimension-x4", "16px"],
            ["기본", "값", "글", "--opk-text-body / --opk-color-fg-neutral", "16px / #151715"],
            ["기본", "자리 글", "글", "--opk-color-fg-disabled", "#999999"],
            ["초점", "입력칸", "선", "--opk-color-stroke-neutral-contrast", "2px #151715"],
            ["오류", "입력칸", "선", "--opk-color-stroke-critical-solid", "2px #e5484d"],
            ["오류", "오류 글", "글", "--opk-color-fg-critical", "14px #e5484d"],
            ["비활성", "입력칸", "바탕 / 선", "--opk-color-bg-neutral-weak / --opk-color-stroke-neutral-weak", "#f5f5f5 / 1px #e1e1e1"],
            ["기본", "라벨", "글", "--opk-text-body / --opk-font-weight-medium", "16px / 500"],
            ["기본", "설명", "글", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555"],
            ["기본", "라벨 ↔ 칸 ↔ 설명", "간격", "--opk-dimension-x2", "8px"],
          ]}
        />
      }
      a11y={["label 을 늘 보이게. placeholder 를 label 대신 쓰지 않아요.", "숫자 입력은 inputMode=numeric 으로 숫자 자판.", "오류 글은 입력칸과 이어 둬서(aria-describedby) 화면 읽기가 함께 읽어요.", "필수는 required — 화면 읽기가 「필수」로 읽어요."]}
      code={
        <>
          <Code code={`import { TextField, TextFieldInput } from "@/design-system/seed/ui/text-field";\n\n<TextField label="휴대폰 번호" required invalid={bad} errorMessage="01로 시작하는 10~11자리 번호를 적어 주세요.">\n  <TextFieldInput inputMode="numeric" placeholder="01012345678" />\n</TextField>`} />
          <Props
            rows={[
              ["label", "ReactNode", "", "라벨 (늘 보임)"],
              ["description", "ReactNode", "", "설명 한 줄"],
              ["errorMessage / invalid", "ReactNode / boolean", "", "오류 글 / 오류 상태 (빨강 2px)"],
              ["required", "boolean", "false", "필수 — 라벨에 *"],
              ["disabled", "boolean", "false", "#f5f5f5 바탕"],
              ["TextFieldInput inputMode / placeholder", "string", "", "자판 종류 / 자리 글 (#999)"],
            ]}
          />
        </>
      }
      related={[R.checkbox, R.chip, R.callout, R.writing]}
    />
  );
}

/* ═════════ 구간 머리 ═════════ */
export function SectionHeadPage() {
  return (
    <ComponentDoc
      en="Section head"
      title="구간 머리"
      desc="모든 구간이 같은 순서와 간격으로 시작해요. 영문 대문자 초록 라벨 → 8 → 제목 → 16 → 설명 → 48 이상 → 내용."
      src="OPK"
      seed="SEED 에 없는 페이지 구성 단위"
      status={{ site: 0, plan: "사이트는 구간마다 머리를 따로 그려요(값은 11-19 규칙으로 맞춤). 버튼 다음 차례로 옮겨요." }}
      preview={
        <Example center={false} code={`<SectionHead eyebrow="Showroom" title="쇼룸에서 직접 열어 보세요" desc="8가지 방식을 실제 크기로 열어 볼 수 있어요." />`}>
          <SectionHead eyebrow="Showroom" title="쇼룸에서 직접 열어 보세요" desc="8가지 방식을 실제 크기로 열어 보고, 유리와 프레임 샘플을 대 볼 수 있어요." />
        </Example>
      }
      when={{
        use: ["페이지 안 모든 구간의 시작", "자주 묻는 질문 왼쪽 4 칸의 제목"],
        not: [
          ["카드 안 작은 제목", "카드 글 묶음 (라벨 → 제목 4px)"],
          ["페이지 첫 화면 큰 제목", "첫 화면 머리 (추가 예정)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, width: 320 }}>
              <Part n={1} pos="right"><span className="ods-head__eyebrow" style={{ display: "block" }}>Showroom</span></Part>
              <Part n={2} pos="right"><span className="ods-head__title" style={{ display: "block", margin: 0, fontSize: 28 }}>쇼룸에서 직접 열어 보세요</span></Part>
              <Part n={3} pos="right"><span className="ods-head__desc" style={{ display: "block", margin: "8px 0 0" }}>8가지 방식을 실제 크기로 열어 볼 수 있어요.</span></Part>
            </div>
          }
          parts={[
            ["영문 라벨", "14 / 600, 대문자, 진초록. 자간 0."],
            ["제목", "PC 40 / 폰 28, 600, -0.02em, 줄높이 1.3. 두 줄까지."],
            ["설명", "PC 18 / 폰 16, 400, #555. 한두 문장."],
          ]}
        />
      }
      variants={
        <>
          <P>정렬만 두 가지예요. 기본은 왼쪽, 혼자 가운데 놓이는 구간(자주 묻는 질문 단독, 끝맺음 띠)만 가운데.</P>
          <Example code={`<SectionHead center eyebrow="FAQ" title="자주 묻는 질문" />`}>
            <SectionHead center eyebrow="FAQ" title="자주 묻는 질문" />
          </Example>
        </>
      }
      sizes={<Sizes head={["화면", "라벨", "제목", "설명", "머리 → 내용"]} rows={[["PC (1440)", "14 / 600", "40 / 600", "18 / 400", "48 이상"], ["폰 (390)", "14 / 600", "28 / 600", "16 / 400", "32 이상"]]} />}
      states={{ none: "누를 수 없는 글이라 상태가 없어요." }}
      guidelines={
        <>
          <H3>라벨과 제목은 바짝, 내용은 넓게</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", gap: 6, width: 230 }}><small style={{ fontSize: 11, fontWeight: 600, color: "#478419" }}>SHOWROOM</small><b style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>쇼룸에서 직접 열어 보세요</b><span style={{ fontSize: 12, color: "#555", marginTop: 6 }}>8가지 방식을 실제 크기로.</span></span>, t: "라벨 → 8 → 제목 → 16 → 설명. 한 덩어리로 읽혀요." },
              { do: false, demo: <span style={{ display: "grid", gap: 26, width: 230 }}><small style={{ fontSize: 11, fontWeight: 600, color: "#478419" }}>SHOWROOM</small><b style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>쇼룸에서 직접 열어 보세요</b><span style={{ fontSize: 12, color: "#555" }}>8가지 방식을 실제 크기로.</span></span>, t: "라벨 · 제목 · 설명이 같은 간격으로 떨어짐 — 라벨이 다른 덩어리처럼 보여요." },
            ]}
          />
          <H3>제목은 두 줄까지</H3>
          <DoDont
            items={[
              { do: true, demo: <b style={{ display: "block", width: 230, fontSize: 20, fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.02em" }}>쇼룸에서 직접<br />열어 보세요</b>, t: "짧게, 두 줄 안. 길면 설명으로 내려요." },
              { do: false, demo: <b style={{ display: "block", width: 230, fontSize: 20, fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.02em" }}>8가지 방식을 실제 크기로 열어 보고 유리와 프레임 샘플을 대 볼 수 있는 쇼룸</b>, t: "네 줄 제목 — 설명이 할 일을 제목이 해요." },
            ]}
          />
          <Ul items={["h2 든 h3 든 구간 제목이면 같은 크기. 태그가 아니라 자리로 정해요.", "홈보다 큰 제목은 없어요(큰 영문 장식 글자 Showroom. 같은 것만 예외).", "영문 라벨은 장식 — 국문 제목이 뜻을 다 말해야 해요."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["구간 머리", "카드 글 묶음", "시트 제목"]} rows={[["제목", "PC 40 / 폰 28 · 600", "18 / 600", "22 / 600"], ["라벨 ↔ 제목", "8", "4", "4"], ["쓰는 곳", "구간 시작", "카드 안", "창 머리"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/section-head.webp", cap: "파트너 — 「유형별 조건 비교」 구간 머리 (PC)" }}
          intro="아직 부품을 쓰지 않아요. 클래스는 다르지만 값은 같게 맞춰 둔 상태예요."
          rows={[
            ["서브 공통", "components/gk/site/sub.tsx", "SubSecHead (px-head)"],
            ["홈 구간", "components/r/*", "구간마다 h2 + 라벨 클래스"],
            ["관리, 회사", "components/b/*", "b-k (라벨) + h2"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "영문 라벨", "글 크기 / 굵기 / 색", "--opk-text-label / --opk-color-fg-brand", "14px / 600 / #478419, 대문자"],
            ["기본", "라벨 → 제목", "간격", "--opk-space-label-title", "8px"],
            ["PC", "제목", "글 크기", "--opk-text-section-title", "40px"],
            ["폰", "제목", "글 크기", "--opk-text-section-title-mo", "28px"],
            ["기본", "제목", "굵기 / 자간 / 줄높이", "--opk-font-weight-semibold / --opk-letter-spacing-title", "600 / -0.02em / 1.3"],
            ["기본", "제목 → 설명", "간격", "--opk-space-title-desc", "16px"],
            ["PC", "설명", "글 크기 / 색", "--opk-text-desc / --opk-color-fg-neutral-muted", "18px / #555555"],
            ["폰", "설명", "글 크기", "--opk-text-body", "16px"],
            ["PC", "머리 → 내용", "간격", "--opk-space-head-content", "48px 이상"],
            ["폰", "머리 → 내용", "간격", "—", "32px 이상"],
            ["기본", "설명", "폭", "—", "약 40자 (두 줄 안팎)"],
          ]}
        />
      }
      a11y={["제목 태그는 문서 순서에 맞게(h1 → h2 → h3). 크기 때문에 태그를 바꾸지 않아요.", "영문 라벨은 장식이라 화면 읽기가 제목만 읽어도 뜻이 통해야 해요."]}
      code={
        <>
          <Code code={`import { SectionHead } from "@/design-system/custom";\n\n<SectionHead eyebrow="Showroom" title="쇼룸에서 직접 열어 보세요" desc="8가지 방식을 실제 크기로 열어 볼 수 있어요." />\n<SectionHead center eyebrow="FAQ" title="자주 묻는 질문" as="h3" />`} />
          <Props rows={[["eyebrow", "string", "", "영문 라벨"], ["title", "ReactNode", "", "제목"], ["desc", "ReactNode", "", "설명"], ["center", "boolean", "false", "가운데 정렬"], ["as", '"h1" | "h2" | "h3"', '"h2"', "태그 (크기는 같음)"]]} />
        </>
      }
      related={[R.faq, R.card, { href: "/ds/foundations/typography", t: "글자 (파운데이션)", d: "제목 40 / 28, 굵기 세 가지" }]}
    />
  );
}

/* ═════════ 카드 ═════════ */
export function CardPage() {
  return (
    <ComponentDoc
      en="Card"
      title="카드"
      desc="사진이 있는 직각 링크 카드. 올리면 테두리, 그림자, 떠오름 없이 사진만 1.05 커져요."
      src="OPK"
      seed="SEED 에 사진 링크 카드가 없어서"
      status={{ site: 0, plan: "사이트 문 카드, 공간 카드는 페이지마다 따로 그려요. 사진 배지는 이미 부품(Badge) — 카드 틀은 버튼 다음 차례로." }}
      preview={
        <Example bg="gray" code={`<Card href="/doors/perfect-sliding" img="/media/doors/perfect-sliding-1.jpg" label="Perfect sliding"\n  title="퍼펙트 슬라이딩 도어" desc="여러 짝이 한쪽으로 겹쳐 열려요." badge={<Badge>거실</Badge>} />`}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, width: "100%" }}>
            <Card href="#" img="/media/doors/perfect-sliding-1.jpg" label="Perfect sliding" title="퍼펙트 슬라이딩 도어" desc="여러 짝이 한쪽으로 겹쳐 열려요." badge={<Badge>거실</Badge>} />
            <Card href="#" img="/media/doors/bi-parting-sliding-1.jpg" label="Bi-parting" title="양개 슬라이딩 도어" desc="가운데에서 양쪽으로 함께 열려요." />
          </div>
        </Example>
      }
      when={{
        use: ["사진과 함께 다른 페이지로 넘어가는 묶음 — 문 방식, 공간, 디자인"],
        not: [
          ["사진을 보고 하나 고르기(폼 안)", "고르는 사진 카드"],
          ["사진 없는 정보 나열", "체크 목록 / 표"],
          ["카드 안에서 따로 누르는 행동", "글 링크 (카드는 링크 하나)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <span style={{ display: "grid", width: 200 }}>
              <Part n={1} pos="left" as="div">
                <span style={{ position: "relative", display: "block", aspectRatio: "4 / 3", background: "url(/media/doors/perfect-sliding-1.jpg) center/cover" }}>
                  <span style={{ position: "absolute", right: 8, bottom: 8 }}><Part n={2} pos="right"><span className="ods-badge ods-badge--photo" style={{ height: 22, fontSize: 10, padding: "0 8px" }}>거실</span></Part></span>
                </span>
              </Part>
              <Part n={3} pos="left"><small style={{ display: "block", marginTop: 12, fontSize: 11, fontWeight: 600, color: "#478419" }}>Perfect sliding</small></Part>
              <Part n={4} pos="left"><b style={{ display: "block", marginTop: 2, fontSize: 15, fontWeight: 600 }}>퍼펙트 슬라이딩 도어</b></Part>
              <Part n={5} pos="left"><span style={{ display: "block", marginTop: 8, fontSize: 12, color: "#555" }}>여러 짝이 한쪽으로 겹쳐 열려요.</span></Part>
            </span>
          }
          parts={[
            ["사진", "4 : 3, 직각, 바탕 #f5f5f5. 카드 전체가 링크."],
            ["배지 (선택)", "사진 오른쪽 아래, 끝에서 16."],
            ["영문 라벨", "12 / 600 진초록, 사진과 16."],
            ["제목", "18 / 600, 라벨과 4 (한 덩어리)."],
            ["설명 (선택)", "14 / 400 #555, 제목과 12."],
          ]}
        />
      }
      variants={{ none: "한 가지. 배지와 설명은 있으면 넣는 칸이에요." }}
      sizes={{ none: "카드 크기는 놓이는 격자(3열 / 2열 / 1열)가 정해요. 사진 비율 4 : 3 과 글 크기는 같아요." }}
      states={
        <States
          cols={3}
          items={[
            { t: "기본", node: <FakeCard /> },
            { t: "올림 — 사진만 1.05", node: <FakeCard state="hover" /> },
            { t: "키보드 초점 — 바깥 2px", node: <FakeCard state="focus" /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>올리면 사진만</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeCard state="hover" />, t: "사진만 1.05 — 사진이 주인공으로 남아요." },
              { do: false, demo: <FakeCard shadow line />, t: "테두리, 그림자, 위로 떠오름 — 카드가 사진보다 눈에 띄어요." },
            ]}
          />
          <H3>회색 바탕 위 흰 카드엔 선 없이</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "flex", gap: 12, padding: 12, background: "#f5f5f5" }}><span style={{ width: 90, height: 70, background: "#fff" }} /><span style={{ width: 90, height: 70, background: "#fff" }} /></span>, t: "바탕색이 이미 나눠 줘요." },
              { do: false, demo: <span style={{ display: "flex", gap: 12, padding: 12, background: "#f5f5f5" }}><span style={{ width: 90, height: 70, background: "#fff", outline: "1px solid #e1e1e1" }} /><span style={{ width: 90, height: 70, background: "#fff", outline: "1px solid #e1e1e1" }} /></span>, t: "회색 선까지 — 두 번 나뉘어 보여요." },
            ]}
          />
          <Ul items={["카드 안에 다른 링크, 버튼을 겹치지 않아요(재생 버튼은 링크 밖).", "한 줄 카드 수는 PC 3 / 태블릿 2 / 폰 1 ~ 2 — 마지막 줄에 하나만 남지 않게.", "제목은 한 줄 안, 설명은 두 줄 안."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["카드", "고르는 사진 카드", "정보 줄"]} rows={[["누르면", "다른 페이지로", "고른 표시가 남음", "— (누를 수 없음)"], ["사진", "주인공 4 : 3", "고르는 근거", "없음"], ["쓰는 곳", "목록 · 묶음", "신청서", "요약"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/card.webp", cap: "중문 종류 목록 — 첫 카드 (PC, 다솜님 작업 영역)" }}
          rows={[
            ["중문 종류 목록 /doors/all", "components/gk/c/DoorsCatalog.tsx", "목록 카드 (다솜님 작업 영역)"],
            ["도어 상세 — 카드 묶음", "components/gk/site/sub.tsx (SubCards)", "sbx-cards (배지는 Badge)"],
            ["홈 방식 / 공간", "components/r/RMethods.tsx, RSpaces", "구간마다 카드 클래스"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "사진", "비율 / 모서리", "--opk-radius-none", "4 : 3 / 0"],
            ["기본", "사진", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
            ["올림", "사진", "확대 / 시간", "--opk-scale-zoom / --opk-duration-zoom", "1.05 / 1.2s"],
            ["기본", "사진", "곡선", "--opk-timing-function-zoom", "cubic-bezier(0.2, 0.75, 0.2, 1)"],
            ["초점", "카드", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 4px"],
            ["기본", "사진 → 라벨", "간격", "--opk-dimension-x4", "16px"],
            ["기본", "영문 라벨", "글", "--opk-font-size-t2 / --opk-color-fg-brand", "12px / 600 #478419"],
            ["기본", "라벨 → 제목", "간격", "--opk-dimension-x1", "4px"],
            ["기본", "제목", "글", "--opk-font-size-t6 / --opk-font-weight-semibold", "18px / 600, 줄높이 1.4"],
            ["기본", "제목 → 설명", "간격", "--opk-dimension-x3", "12px"],
            ["기본", "설명", "글", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555"],
            ["기본", "배지", "사진 끝에서", "--opk-space-photo-badge", "16px"],
          ]}
        />
      }
      a11y={["카드 전체가 링크 하나. 안에 다른 링크, 버튼을 겹치지 않아요(재생 버튼은 링크 밖).", "장식 사진은 alt 비우고, 정보가 있는 사진은 무엇이 보이는지 적어요."]}
      code={
        <>
          <Code code={`import { Badge, Card } from "@/design-system/custom";\n\n<Card href="/doors/perfect-sliding" img="/media/doors/perfect-sliding-1.jpg" label="Perfect sliding"\n  title="퍼펙트 슬라이딩 도어" desc="여러 짝이 한쪽으로 겹쳐 열려요." badge={<Badge>거실</Badge>} />`} />
          <Props rows={[["href", "string", "", "이동할 곳 (카드 전체)"], ["img", "string", "", "사진 4 : 3"], ["label", "string", "", "영문 라벨"], ["title", "ReactNode", "", "제목"], ["desc", "ReactNode", "", "설명 (선택)"], ["badge", "ReactNode", "", "사진 위 배지 (선택)"]]} />
        </>
      }
      related={[R.badge, R.play, R.choice, R.motion]}
    />
  );
}

/* ═════════ 배지 ═════════ */
export function BadgePage() {
  return (
    <ComponentDoc
      en="Badge"
      title="배지"
      desc="상태나 짧은 정보를 알리는 작은 알약. 누를 수 없어요. 사진 위는 검정 유리, 흰 바탕은 회색 또는 연초록."
      src="OPK"
      seed="SEED Badge 는 tone 이 6가지라 OPK 세 가지로 좁힘"
      status={{ site: 18, where: "정보 꼬리표 18곳(Badge), 11-26 부품 바꾸기 2단계(방식 / 공간 / 느낌 / 디자인 목록이 중문 종류 목록으로 넘어가 21 → 18). 「AI 연출 이미지」 배지는 11-26 다솜님 결정으로 사이트에서 뺌" }}
      preview={
        <Example bg="photo" code={`<Badge>거실</Badge>\n<Badge dot>열리는 모습</Badge>\n<Badge>전시 예정</Badge>`}>
          <Badge>거실</Badge>
          <Badge dot>열리는 모습</Badge>
          <Badge>전시 예정</Badge>
        </Example>
      }
      when={{
        use: ["사진 위 짧은 정보 — 전시 예정, 거실, 단계 이름, Before / After", "흰 바탕 작은 정보 — 약 1시간, 상담 무료"],
        not: [
          ["눌러서 고르거나 거르기", "칩"],
          ["행동", "버튼"],
          ["사진을 설명하는 긴 문장", "사진 설명 글"],
          ["AI 로 만든 사진의 출처 표시", "쓰지 않음 (11-26 결정)"],
          ["도면 / 3D 위 이름표", "그림 설명 (배지 규칙 밖)"],
        ],
      }}
      anatomy={
        <Anatomy
          bg="photo"
          figure={
            <Part n={1} pos="left" className="ods-badge ods-badge--photo">
              <Part n={2} pos="top" className="ods-badge__dot"><i /></Part>
              <Part n={3} pos="right">열리는 모습</Part>
            </Part>
          }
          parts={[
            ["컨테이너", "28px 알약, 검정 35% 유리"],
            ["점 (선택)", "6px 초록 — 지금 일어나는 상태(재생 중)만"],
            ["라벨", "13 / 500 흰 글, 둥근 끝에서 12 이상"],
          ]}
        />
      }
      variants={
        <>
          <Example code={`<Badge variant="tag">약 1시간</Badge>\n<Badge variant="brand">잘 맞아요</Badge>`}>
            <Badge variant="tag">약 1시간</Badge>
            <Badge variant="tag">상담 무료</Badge>
            <Badge variant="brand">잘 맞아요</Badge>
          </Example>
          <Table head={["variant", "바탕", "쓰는 곳"]} rows={[["photo", "검정 35% 유리", "사진 위 — 전시 예정, 거실, 3D"], ["tag", "회색 #f5f5f5", "흰 바탕 정보 — 시간, 비용, 지역"], ["brand", "연초록 #eef5e7", "추천, 잘 맞음 — 한 화면에 적게"]]} />
        </>
      }
      sizes={<Sizes head={["종류", "높이", "글", "좌우 여백"]} rows={[["photo", "28", "13 / 500", "12"], ["tag, brand", "26", "12 / 600", "10"]]} />}
      states={
        <>
          <P>누를 수 없어서 올림 / 초점 상태는 없어요. 지금 일어나는 일이 있을 때만 점을 켜요.</P>
          <States
            items={[
              { t: "기본", node: <Photo src="/media/doors/hidden-hanger-1.jpg"><Badge>3D</Badge></Photo> },
              { t: "진행 중 (점)", node: <Photo src="/media/doors/hidden-hanger-1.jpg"><Badge dot>열리는 모습</Badge></Photo> },
            ]}
          />
        </>
      }
      guidelines={
        <>
          <H3>「AI 연출 이미지」 배지는 쓰지 않아요</H3>
          <Note tone="warn">
            <b>11-26 다솜님 결정</b> 사진 위 「AI 연출 이미지」 출처 배지를 사이트 전체에서 뺐어요. <code>AiBadge</code> 부품은 남아 있지만 아무것도 그리지 않아요(design-system/custom/badge.tsx 주석을 되살리면 모든 자리에서 다시 켜져요). 사진 위 배지는 정보 꼬리표만 써요.
          </Note>
          <H3>사진 하나에 두 개까지, 그림자 없이</H3>
          <DoDont
            items={[
              { do: true, demo: <PhotoBox><span className="ods-badge ods-badge--photo" style={{ position: "absolute", left: 16, top: 16 }}>전시 예정</span><span className="ods-badge ods-badge--photo" style={{ position: "absolute", right: 16, bottom: 16 }}>3D</span></PhotoBox>, t: "정보 꼬리표 두 개까지. 유리 알약이라 어떤 사진에서도 읽혀요." },
              { do: false, demo: <PhotoBox><span style={{ position: "absolute", left: 12, top: 12, color: "#fff", fontSize: 13, textShadow: "0 1px 4px rgba(0,0,0,.6)" }}>전시 예정 · 3D · 거실</span><span style={{ position: "absolute", right: 12, bottom: 12, color: "#fff", fontSize: 13, textShadow: "0 1px 4px rgba(0,0,0,.6)" }}>3D</span></PhotoBox>, t: "글자 그림자 맨 글, 세 개 이상 — 밝은 사진에서 안 읽히고 사진이 어지러워요." },
            ]}
          />
          <Ul items={["사진 끝에서 16 안쪽.", "작은 썸네일 안이라도 한 줄 — 넘치면 글을 줄이지 배지를 줄이지 않아요.", "도면 · 3D 위 이름표는 그림 설명이라 이 규칙 밖이에요."]} />
          <Note>예외 — 도어 상세 「사진 고르기」 썸네일 안 이름표(24 / 12)는 탭 버튼의 일부라 배지가 아니에요. 「비교함에 담기」는 누르는 버튼이라 버튼 부품에서 다뤄요.</Note>
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["배지", "칩", "사진 위 재생 버튼"]} rows={[["누름", "없음", "있음 (고르기)", "있음 (재생)"], ["모양", "28 유리 알약 / 26 회색 · 연초록", "44 알약, 선", "36 유리 원"], ["글", "13 / 500 (tag 12 / 600)", "14 / 500", "없음 (▶)"]]} />
        </>
      }
      usage={
        <>
          <figure className="dsx-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/site/badge.webp" alt="지금 사이트 화면 — 도어 상세 카드 묶음 — 정보 꼬리표 「현관」 (sbx-badge, PC)" loading="lazy" />
            <figcaption>
              <b>지금 사이트</b> 도어 상세 카드 묶음 — 정보 꼬리표 「현관」 (sbx-badge, PC)
            </figcaption>
          </figure>
          <P>
            모양(높이, 바탕, 흐림, 선, 글)은 부품이 맡고, 함께 붙인 페이지 클래스는 자리(위치)와 숨김만 맡아요. 정보 꼬리표는 <code>{'<Badge className="…">글</Badge>'}</code>. 사진 설명 자리면 <code>as=&quot;figcaption&quot;</code>, 바뀌는 문장이면 <code>as=&quot;p&quot;</code>.
          </P>
          <Table
            head={["페이지 클래스 (자리)", "글", "쓰는 곳"]}
            rows={[
              ["rh-staged, ts-staged", "AI 연출 이미지 — 11-26 뺌 (AiBadge 가 그리지 않음)", "홈 첫 화면 / 공간 탭 / 역사 / 쇼룸 띠 / Before / After, 도어 첫 화면"],
              ["sbx-image-note", "AI 연출 이미지 — 11-26 뺌 (AiBadge 가 그리지 않음)", "서브 첫 화면 사진, 엔터프라이즈, 쇼룸, 방문 순서"],
              ["pp-note, ep-note, cb-note", "AI 연출 이미지 — 11-26 뺌 (AiBadge 가 그리지 않음)", "파트너, 시스템, 자료실, 엔터프라이즈 경로, 비교 보드"],
              ["sbx-badge", "거실, 밝은 미니멀 …", "도어 상세 카드 묶음 (방식 / 공간 / 느낌 / 디자인 목록의 dc-badge / sbx-badge 는 11-26 주소 넘김으로 없어짐)"],
              ["srx-live, srx-3d, srx-tag, srx-day-clock", "전시 예정, 3D, 시간표", "쇼룸"],
              ["vfv-cap", "단계 번호 / 이름", "쇼룸 방문 순서"],
              ["sy-hw-tag", "한국형, 표준", "시스템 & 하드웨어"],
              ["lb-role-n, lb-dur", "자료 수, ▶ 영상 길이", "자료실"],
              ["rsc-no", "01 …", "홈 매끄러운 과정 카드"],
              ["bas-tag", "Before, After", "엔터프라이즈 비교 슬라이더"],
              ["dd-3d, (figcaption)", "이 구성으로 만든 3D, 사진 설명", "도어 상세"],
              ["(없음)", "01 가격 …", "관리 타일"],
            ]}
          />
        </>
      }
      tokens={
        <Spec
          rows={[
            ["photo", "컨테이너", "높이 / 바탕", "--opk-size-badge / --opk-glass-badge-bg", "28px / rgba(21, 23, 21, 0.35)"],
            ["photo", "컨테이너", "흐림 / 선", "--opk-glass-blur / --opk-glass-line", "10px / 1px 흰 14%"],
            ["photo", "컨테이너", "좌우 여백", "--opk-dimension-x3", "12px"],
            ["photo", "라벨", "글", "--opk-text-badge / --opk-font-weight-medium", "13px / 500 #ffffff, 그림자 없음"],
            ["photo", "컨테이너", "사진 끝에서", "--opk-space-photo-badge", "16px"],
            ["tag", "컨테이너", "높이 / 바탕", "--opk-size-chip / --opk-color-bg-neutral-weak", "26px / #f5f5f5"],
            ["tag", "라벨", "글", "--opk-font-size-t2 / --opk-color-fg-neutral-muted", "12px / 600 #555555"],
            ["tag · brand", "컨테이너", "좌우 여백", "—", "10px"],
            ["brand", "컨테이너 / 라벨", "바탕 / 글", "--opk-color-bg-brand-weak / --opk-color-fg-brand", "#eef5e7 / #478419"],
            ["점", "점", "크기 / 바탕", "--opk-color-palette-green-500", "6px / #6eb92b, 글과 6"],
            ["기본", "컨테이너", "모서리", "--opk-radius-full", "9999px"],
          ]}
        />
      }
      a11y={["누를 수 없는 표시라 span(사진 설명 자리면 figcaption) — 버튼처럼 보이게 만들지 않아요.", "사진 alt 에도 「AI 연출 이미지」를 함께 적어요(배지가 화면 읽기에 사진과 따로 읽히지 않게).", "움직임 표시(3D)를 장식으로만 쓸 때는 aria-hidden."]}
      code={
        <>
          <Code code={`import { Badge } from "@/design-system/custom";\n\n// AiBadge 는 11-26 부터 아무것도 그리지 않아요(다솜님 결정) — 사진 위는 정보 꼬리표만\n<Badge className="srx-live">전시 예정</Badge>\n<Badge as="p" className="vfv-cap"><b>01</b> / 06 / 도착</Badge>\n<Badge variant="tag">약 1시간</Badge>`} />
          <Props rows={[["variant", '"photo" | "tag" | "brand"', '"photo"', "자리"], ["dot", "boolean", "false", "초록 점 (진행 중)"], ["as", '"span" | "figcaption" | "p"', '"span"', "사진 설명이면 figcaption, 바뀌는 문장이면 p"], ["className", "string", "", "페이지 자리(위치) / 숨김용 클래스"], ["…rest", "HTML 속성", "", "aria-hidden, style 등"]]} />
        </>
      }
      related={[R.card, R.play, R.chip, R.photo]}
    />
  );
}

/* ═════════ 체크 목록 ═════════ */
export function CheckPage() {
  return (
    <ComponentDoc
      en="Check list"
      title="체크 목록"
      desc="장점, 조건을 나열하는 목록. 원 바탕 없이 진초록 체크 선만. 목록 14px, 표 16px."
      src="OPK"
      seed="SEED 에 체크 아이콘 목록이 없어서"
      status={{ site: 0, plan: "사이트는 목록마다 체크 아이콘을 따로 그려요(11-19 규칙으로 모양은 같음). 카드와 함께 옮겨요." }}
      preview={
        <Example code={`<CheckList items={["실측비는 설치하면 빼 드려요", "방문 전날까지 취소하면 전액 돌려드려요"]} />`}>
          <CheckList items={["실측비는 설치하면 빼 드려요", "방문 전날까지 취소하면 전액 돌려드려요", "설치한 날부터 부품 5년 무상 보증"]} />
        </Example>
      }
      when={{
        use: ["장점, 포함된 것, 조건을 나열할 때", "비교 표 안 「있음」 표시"],
        not: [
          ["사용자가 눌러서 고르는 항목", "체크박스"],
          ["순서가 있는 단계", "단계 표시 (추가 예정)"],
          ["질문과 답", "자주 묻는 질문"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <span style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 14 }}>
              <Part n={1} pos="left">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ display: "block", marginTop: 4, color: "#478419" }}><path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Part>
              <Part n={2} pos="right"><span style={{ color: "#555" }}>실측비는 설치하면 빼 드려요</span></Part>
            </span>
          }
          parts={[
            ["체크", "진초록 선 체크, 원 바탕 없음. 목록 14 / 표 16, 글 첫 줄 가운데에 맞춤."],
            ["글", "14 / 400 #555, 체크와 8. 줄 사이 8."],
          ]}
        />
      }
      variants={<Table head={["자리", "체크", "글"]} rows={[["목록 (흰 / 회색 바탕)", "14px", "14 / 400"], ["표 안", "16px", "표 글 크기"]]} />}
      sizes={{ none: "자리에 따라 14 / 16 두 가지 — 위 종류 표와 같아요." }}
      states={{ none: "누를 수 없는 목록이라 상태가 없어요." }}
      guidelines={
        <>
          <H3>선만 있는 진초록 체크</H3>
          <DoDont
            items={[
              { do: true, demo: <CheckList items={["바닥 레일이 없어요"]} />, t: "선만 — 목록이 가벼워요." },
              { do: false, demo: <span style={{ display: "inline-flex", gap: 8, alignItems: "center", fontSize: 14 }}><i style={{ width: 18, height: 18, borderRadius: 9, background: "#6eb92b", display: "inline-block" }} />바닥 레일이 없어요</span>, t: "초록 원 바탕 — 목록이 무거워 보이고 넓은 초록 면이 생겨요." },
            ]}
          />
          <H3>장점과 조건은 나눠서</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", gap: 10 }}><CheckList items={["부품 5년 무상 보증", "바닥 레일 없음"]} /><span style={{ fontSize: 12, color: "#555" }}>유의 — 천장 보강이 필요할 수 있어요.</span></span>, t: "체크는 장점만. 조건은 따로 글로." },
              { do: false, demo: <CheckList items={["부품 5년 무상 보증", "천장 보강이 필요할 수 있어요"]} />, t: "조건까지 체크 — 좋은 점처럼 읽혀요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["체크 목록", "체크박스", "단계 표시"]} rows={[["누름", "없음", "있음", "없음"], ["순서", "없음", "없음", "있음 (01, 02 …)"], ["쓰는 곳", "장점, 포함된 것", "동의", "과정"]]} />
        </>
      }
      usage={
        <Usage
          rows={[
            ["상담 신청서 — 받는 것", "components/site/ConsultForm.tsx", "ct-tick 안 체크 아이콘"],
            ["도어 상세, 비교 표", "components/gk/site/*", "체크 아이콘 클래스"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["목록", "체크", "크기 / 색", "--opk-color-fg-brand", "14px / #478419"],
            ["표", "체크", "크기", "--opk-color-fg-brand", "16px"],
            ["기본", "체크", "선 굵기", "—", "1.8 (16 상자 기준)"],
            ["기본", "체크", "자리", "—", "글 첫 줄 가운데"],
            ["기본", "글", "글 크기 / 색", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555"],
            ["기본", "글", "줄높이", "—", "1.6"],
            ["기본", "체크 ↔ 글", "간격", "--opk-dimension-x2", "8px"],
            ["기본", "줄 사이", "간격", "--opk-dimension-x2", "8px"],
          ]}
        />
      }
      a11y={["체크 아이콘은 aria-hidden — 글만 읽혀요.", "목록은 ul / li 로 — 화면 읽기가 항목 수를 알려요."]}
      code={
        <>
          <Code code={`import { CheckList } from "@/design-system/custom";\n\n<CheckList items={["실측비는 설치하면 빼 드려요", "설치한 날부터 부품 5년 무상 보증"]} />`} />
          <Props rows={[["items", "ReactNode[]", "", "항목"]]} />
        </>
      }
      related={[R.checkbox, R.faq, R.card]}
    />
  );
}

/* ═════════ 자주 묻는 질문 ═════════ */
export function FaqPage() {
  return (
    <ComponentDoc
      en="FAQ"
      title="자주 묻는 질문"
      desc="모든 페이지가 같은 틀. 위 옅은 선, 줄마다 옅은 선, 초록 Q, 질문 18 / 500, 오른쪽 + (열면 ×), 답 16 #555."
      src="OPK"
      seed="SEED 에 질문 목록 부품이 없어서 details / summary 로"
      status={{ site: 5, where: "관리, 도어 상세, 파트너, 쇼룸, 마스터 — 11-26 부품 바꾸기 1단계" }}
      preview={
        <Example center={false} code={`<FaqList>\n  <FaqItem q="실측비는 얼마인가요?">30,000원이에요. 설치하면 최종 금액에서 빼 드려요.</FaqItem>\n</FaqList>`}>
          <div className="full">
            <FaqList>
              <FaqItem q="실측비는 얼마인가요?" open>
                30,000원이에요. 설치하면 최종 금액에서 빼 드려요.
              </FaqItem>
              <FaqItem q="행거도어는 바닥에 레일이 없나요?">네. 문이 천장에 매달려 움직여서 바닥에 문턱이 없어요.</FaqItem>
            </FaqList>
          </div>
        </Example>
      }
      when={{
        use: ["페이지 끝, 고객이 자주 묻는 질문 3 ~ 8개", "답이 길어 처음엔 접어 두는 게 나을 때"],
        not: [
          ["질문이 한두 개", "본문 글"],
          ["본문 설명을 접어 두기", "펼침 상자 (추가 예정)"],
          ["장점 나열", "체크 목록"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <span style={{ display: "block", width: 300, borderTop: "1px solid #e1e1e1" }}>
              <span style={{ display: "grid", gridTemplateColumns: "22px 1fr 14px", gap: 10, alignItems: "center", padding: "14px 0" }}>
                <Part n={1} pos="left"><b style={{ fontSize: 13, fontWeight: 600, color: "#478419" }}>Q</b></Part>
                <Part n={2} pos="top"><span style={{ fontSize: 15, fontWeight: 500 }}>실측비는 얼마인가요?</span></Part>
                <Part n={3} pos="right"><span style={{ fontSize: 14 }}>×</span></Part>
              </span>
              <Part n={4} pos="left" as="div"><span style={{ display: "block", padding: "0 0 14px 32px", fontSize: 13, color: "#555" }}>30,000원이에요. 설치하면 빼 드려요.</span></Part>
              <Part n={5} pos="bottom" as="div"><i style={{ display: "block", height: 1, background: "#e1e1e1" }} /></Part>
            </span>
          }
          parts={[
            ["Q", "16 / 600 진초록, 28 칸."],
            ["질문", "18 / 500, 줄높이 1.45."],
            ["+ / ×", "16px, 선 1.5px. 열면 45° 돌아 ×."],
            ["답", "16 / 400 #555, 줄높이 1.7, 질문 글줄에 맞춰 왼쪽 40."],
            ["줄 선", "목록 위 · 줄마다 아래 옅은 선 1px."],
          ]}
        />
      }
      variants={{ none: "한 가지. 모든 페이지 같은 틀이 이 부품의 목적이에요." }}
      sizes={
        <>
          <P>부품은 한 크기. 배치는 PC 왼쪽 제목(설명) 4 : 오른쪽 질문 7, 사이 64. 폰은 제목 아래에 질문이 이어져요. 구간 머리와 배치는 각 페이지가 맡아요.</P>
        </>
      }
      states={
        <States
          items={[
            { t: "닫힘 (+)", node: <div style={{ width: 300 }}><FaqList><FaqItem q="실측비는 얼마인가요?">30,000원이에요.</FaqItem></FaqList></div> },
            { t: "열림 (×)", node: <div style={{ width: 300 }}><FaqList><FaqItem q="실측비는 얼마인가요?" open>30,000원이에요.</FaqItem></FaqList></div> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>앞 표시는 늘 Q</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: 10, width: 260, padding: "12px 0", borderTop: "1px solid #e1e1e1", borderBottom: "1px solid #e1e1e1", fontSize: 14 }}><b style={{ color: "#478419" }}>Q</b>레일 청소는 어떻게 하나요?</span>, t: "모든 페이지 같은 Q — 질문이라는 게 바로 보여요." },
              { do: false, demo: <span style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: 10, width: 260, padding: "12px 0", borderTop: "1px solid #e1e1e1", borderBottom: "1px solid #e1e1e1", fontSize: 14 }}><b style={{ color: "#555" }}>01</b>레일 청소는 어떻게 하나요?</span>, t: "번호 01 — 순서가 있는 과정처럼 읽혀요(11-26 전 쇼룸 · 파트너 · 관리)." },
            ]}
          />
          <H3>답은 결론부터</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 260, fontSize: 13, color: "#555" }}><b style={{ color: "#151715", fontWeight: 500 }}>30,000원이에요.</b> 설치하면 최종 금액에서 빼 드려요.</span>, t: "첫 문장에 답, 다음에 이유." },
              { do: false, demo: <span style={{ display: "block", width: 260, fontSize: 13, color: "#555" }}>실측은 현장 상황과 문 크기에 따라 달라질 수 있으며, 설치를 진행하시는 경우에는…</span>, t: "돌려 말하기 — 얼마인지 끝까지 읽어야 나와요." },
            ]}
          />
          <Ul items={["질문은 고객 말투로 — 「실측비는 얼마인가요?」", "첫 질문만 열어 둘 수 있어요(마스터). 나머지는 닫힘."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["자주 묻는 질문", "정보 줄", "안내 상자"]} rows={[["모양", "질문 목록, 눌러서 열기", "이름 : 값, 늘 보임", "회색 상자 한두 문장"], ["쓰는 곳", "구간 끝 질문 3 ~ 8개", "요약", "꼭 알아야 할 것 하나"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/faq.webp", cap: "쇼룸 — 자주 묻는 질문 (FaqItem, PC)" }}
          intro="구간 머리와 4 : 7 배치는 각 페이지가 맡고, 부품은 목록만 그려요. 바깥 클래스는 배치용으로 남겼어요."
          rows={[
            ["관리 /brand/care", "components/b/Care.tsx", "FaqList.cfq-list (전: 번호 01 …, 열면 −)"],
            ["도어 상세 /doors/…/d1", "components/gk/site/DesignDetail.tsx", "FaqList.mg-faq-list (전: Q 없음, 폰 초록 +)"],
            ["파트너 /enterprise/partners", "components/gk/site/PartnerPlus.tsx", "FaqList.pp-faq (전: 번호 01 …)"],
            ["쇼룸 /showroom", "components/gk/site/ShowroomPlus.tsx", "FaqList.srx-faq (전: 번호 01 …)"],
            ["마스터 /enterprise/master", "components/site/MasterFilm.tsx", "FaqList.mf-faq2-list (첫 질문 열림)"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "목록 위", "선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["기본", "줄 사이", "선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["기본", "Q", "글 / 칸", "--opk-color-fg-brand", "16px / 600 #478419 / 28"],
            ["기본", "질문", "글", "--opk-font-size-t6 / --opk-font-weight-medium", "18px / 500, 줄높이 1.45"],
            ["기본", "Q · 질문 · +", "칸 사이", "--opk-dimension-x3", "12px"],
            ["기본", "+", "크기 / 선", "--opk-color-fg-neutral", "16px / 1.5px"],
            ["열림", "+", "회전 / 시간", "—", "45° (×) / 0.4s"],
            ["열림", "답", "글", "--opk-color-fg-neutral-muted", "16px #555555, 줄높이 1.7"],
            ["열림", "답", "안쪽", "—", "왼쪽 40 (질문 글줄) · 오른쪽 28 · 아래 24"],
            ["열림", "답", "나타남", "—", "투명 → 보임, 6px 위에서 (0.35s)"],
            ["기본", "질문 위아래", "여백", "--opk-dimension-x6", "24px"],
            ["PC", "배치", "제목 : 목록", "—", "4 : 7, 사이 64"],
          ]}
        />
      }
      a11y={["details / summary — 자바스크립트 없이 엔터, 스페이스로 열려요.", "Q 표시와 + 는 aria-hidden — 질문 글만 읽혀요."]}
      code={
        <>
          <Code code={`import { FaqItem, FaqList } from "@/design-system/custom";\n\n<FaqList className="cfq-list">\n  {items.map((f, i) => (\n    <FaqItem key={f.q} q={f.q} open={i === 0} rv delay={i * 0.04}>{f.a}</FaqItem>\n  ))}\n</FaqList>`} />
          <Props rows={[["q", "ReactNode", "", "질문"], ["children", "ReactNode", "", "답"], ["open", "boolean", "false", "처음부터 열기"], ["rv / delay", "boolean / number", "", "등장 효과(data-rv, --d) 넘기기"], ["className", "string", "", "페이지 배치용 클래스 (FaqList, FaqItem 모두)"]]} />
        </>
      }
      related={[R.head, R.check, R.callout]}
    />
  );
}

/* ═════════ 안내 상자 ═════════ */
export function CalloutPage() {
  return (
    <ComponentDoc
      en="Callout"
      title="안내 상자"
      desc="화면 안에서 알아 둘 것, 오류를 알리는 상자. SEED Callout 을 직각으로 써요."
      src="SEED"
      seed="@seed-design/react Callout, recipes/callout.css + opk-seed.css (C06)"
      status={{ site: 0, plan: "사이트의 「오픈 준비 중」 안내 등은 따로 그려요. 신청서(부품 바꾸기 3단계) 오류 안내부터 옮겨요." }}
      preview={
        <Example code={`<Callout tone="neutral" title="쇼룸은 오픈 준비 중이에요" description="…" />\n<Callout tone="critical" description="휴대폰 번호를 다시 확인해 주세요." />`}>
          <CalloutDemo />
        </Example>
      }
      when={{
        use: ["그 화면에서 꼭 알아야 할 것 — 오픈 전, 지역 제한", "제출을 막는 오류를 폼 위에 모아 알릴 때"],
        not: [
          ["입력칸 하나의 오류", "입력칸 오류 글"],
          ["문단을 돋보이게 하려는 장식", "쓰지 않음 — 구간 머리, 본문"],
          ["잠깐 떴다 사라지는 알림", "알림 토스트 (추가 예정)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={1} pos="left" as="div">
              <span style={{ display: "block", width: 240, padding: 14, fontSize: 13, lineHeight: 1.55, background: "#f5f5f5" }}>
                <Part n={2} pos="top"><b style={{ fontWeight: 600 }}>쇼룸은 오픈 준비 중이에요</b></Part>{" "}
                <Part n={3} pos="bottom"><span>지금은 전화 상담과 집 방문 실측을 신청할 수 있어요.</span></Part>
              </span>
            </Part>
          }
          parts={[
            ["상자", "직각, 안쪽 14. neutral 회색 #f5f5f5 / critical 연분홍 #fdf0f0."],
            ["제목 (선택)", "14 / 600 — 설명과 한 줄로 이어져요."],
            ["설명", "14 / 400, 한두 문장. critical 은 진한 빨강 #921708."],
          ]}
        />
      }
      variants={<Table head={["tone", "쓰는 곳"]} rows={[["neutral", "알아 둘 것 — 오픈 전, 지역 제한"], ["critical", "제출을 막는 오류"]]} />}
      sizes={{ none: "한 가지. 폭은 놓인 칸을 채워요." }}
      states={{ none: "누를 수 없는 안내라 상태가 없어요. 닫기 버튼도 두지 않아요(중요한 안내만 쓰기 때문)." }}
      guidelines={
        <>
          <H3>한 화면에 하나</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeCallout title="쇼룸은 오픈 준비 중이에요">지금은 전화 상담과 실측을 신청할 수 있어요.</FakeCallout>, t: "꼭 알아야 할 것 하나만 상자로." },
              { do: false, demo: <span style={{ display: "grid", gap: 6 }}><FakeCallout>실측비는 30,000원이에요.</FakeCallout><FakeCallout>주말에도 상담할 수 있어요.</FakeCallout><FakeCallout>설치는 약 2주 걸려요.</FakeCallout></span>, t: "문단마다 상자 — 어느 것이 중요한지 사라져요." },
            ]}
          />
          <H3>오류는 고치는 방법으로</H3>
          <DoDont
            items={[
              { do: true, demo: <FakeCallout tone="critical">휴대폰 번호를 다시 확인해 주세요. 01로 시작하는 10~11자리예요.</FakeCallout>, t: "무엇을 어떻게 고치면 되는지." },
              { do: false, demo: <FakeCallout tone="critical">오류가 발생했습니다.</FakeCallout>, t: "무엇이 잘못됐는지 몰라요." },
            ]}
          />
          <Ul items={["중요한 안내만. 모든 문단을 상자로 감싸지 않아요.", "닫기 버튼을 두지 않아요 — 중요한 안내만 쓰기 때문."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["안내 상자", "입력칸 오류 글", "시트"]} rows={[["범위", "화면 · 폼 전체", "칸 하나", "따로 여는 창"], ["모양", "회색 / 연분홍 상자", "칸 아래 빨간 글", "덮개 + 창"]]} />
        </>
      }
      usage={<Usage rows={[["쇼룸 — 오픈 준비 중", "components/gk/site/ShowroomPlus.tsx", "페이지 클래스로 따로"], ["상담 신청서 — 제출 오류", "components/site/ConsultForm.tsx", "페이지 클래스로 따로"]]} />}
      tokens={
        <Spec
          note="실측값(11-26). opk-seed.css C06 — 제목 SEED 700 → 600 바로잡음, critical 글은 SEED critical-contrast 그대로(연분홍 바탕 위 대비 충분)."
          rows={[
            ["기본", "상자", "모서리", "--opk-radius-none", "0"],
            ["기본", "상자", "안쪽", "—", "14px"],
            ["neutral", "상자", "바탕", "--seed-color-bg-neutral-weak → --opk-color-bg-neutral-weak", "#f5f5f5"],
            ["neutral", "글", "색", "--opk-color-fg-neutral", "#151715"],
            ["critical", "상자", "바탕", "--seed-color-bg-critical-weak", "#fdf0f0"],
            ["critical", "글", "색", "--seed-color-fg-critical-contrast", "#921708"],
            ["기본", "제목", "글", "--opk-font-weight-semibold", "14px / 600"],
            ["기본", "설명", "글", "—", "14px / 400, 줄높이 약 1.25"],
            ["기본", "아이콘 ↔ 글", "간격", "—", "12px (아이콘을 쓸 때)"],
          ]}
        />
      }
      a11y={["제출할 때 새로 나타나는 오류 상자는 화면 읽기에 바로 알려지게 aria-live 영역 안에 둬요.", "색만으로 구분하지 않고 글로 무엇이 문제인지 말해요."]}
      code={
        <>
          <Code code={`import { Callout } from "@/design-system/seed/ui/callout";\n\n<Callout tone="neutral" title="쇼룸은 오픈 준비 중이에요" description="오픈 소식은 문자로 알려 드려요." />\n<Callout tone="critical" description="휴대폰 번호를 다시 확인해 주세요." />`} />
          <Props rows={[["tone", '"neutral" | "critical"', '"neutral"', "알아 둘 것 / 제출을 막는 오류"], ["title", "ReactNode", "", "제목 (선택, 14 / 600)"], ["description", "ReactNode", "", "설명 한두 문장"]]} />
        </>
      }
      related={[R.field, R.checkbox, R.writing]}
    />
  );
}
