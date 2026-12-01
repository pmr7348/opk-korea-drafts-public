import type { ReactNode } from "react";
import { Breadcrumb, IconButton, SectionBar } from "@/design-system/custom";
import { ChipTabsDemo, PaginationDemo, TabsDemo } from "./demos";
import { Code, DoDont, Example, H3, Note, P, Props, Table } from "./blocks";
import { Anatomy, Compare, Part, Sizes, Spec, States } from "./comp";
import { ComponentDoc, Usage } from "./doc-template";

/*
 * 이동 부품 (11-26 추가) — 탭 · 경로 · 구간 이동 막대 · 페이지네이션 · 아이콘 버튼
 * 값은 사이트에서 잰 것(PC 1440 / 폰 390, 계산된 스타일)을 기준으로, 색 기준(읽는 글 4.5 : 1)에 어긋나던 #999 글만 #555 로 정함 → 「확인 필요」
 */

const Ul = ({ items }: { items: ReactNode[] }) => (
  <ul className="dsx-ul">
    {items.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
);
const Ask = ({ children }: { children: ReactNode }) => (
  <Note tone="warn">
    <b>확인 필요</b> {children}
  </Note>
);
const Photo = ({ children, h }: { children: ReactNode; h?: number }) => (
  <span style={{ display: "flex", alignItems: h ? "flex-end" : undefined, justifyContent: h ? "center" : undefined, gap: 12, width: h ? 200 : undefined, height: h, padding: h ? "0 0 14px" : 20, background: "#9a9a95 url(/media/doors/hidden-hanger-1.jpg) center/cover" }}>{children}</span>
);
const DEMO_SECTIONS = ["구성", "움직임", "미리 볼 점", "우리 집에 맞는지", "크기 / 가격", "방식 비교", "상담 준비"].map((t, i) => ({ label: t, href: `#s${i}` }));


/* 11-26 상세 디테일 — 상태 그림용 정적 모양 */
const TabRow = ({ cur = 0, focus, hover, off }: { cur?: number; focus?: number; hover?: number; off?: number }) => (
  <span style={{ display: "flex", gap: 24, fontSize: 16 }}>
    {["전체 21", "카탈로그 9", "도면 4"].map((t, i) => (
      <span key={t} style={{ padding: "10px 0", fontWeight: i === cur ? 600 : 500, color: i === off ? "#999" : i === cur || i === hover ? "#151715" : "#555", boxShadow: i === cur ? "inset 0 -2px #151715" : undefined, outline: i === focus ? "2px solid #151715" : undefined, outlineOffset: -2 }}>
        {t}
      </span>
    ))}
  </span>
);
const Pill = ({ on, hover, focus, children }: { on?: boolean; hover?: boolean; focus?: boolean; children: ReactNode }) => (
  <span style={{ display: "inline-flex", alignItems: "center", height: 32, padding: "0 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, background: on ? "#151715" : hover ? "#f5f5f5" : "transparent", color: on ? "#fff" : "#555", outline: focus ? "2px solid #151715" : undefined, outlineOffset: 2 }}>{children}</span>
);
const Crumb = ({ state }: { state?: "hover" | "focus" }) => (
  <span className="ods-crumb">
    <ol>
      <li>
        <a href="#" tabIndex={-1} data-state={state}>도어</a>
        <i className="ods-crumb__sep" aria-hidden="true">›</i>
      </li>
      <li>
        <span aria-current="page">중문 종류</span>
      </li>
    </ol>
  </span>
);
const SnavRow = ({ cur = 1, state, at = 0 }: { cur?: number; state?: "hover" | "focus"; at?: number }) => (
  <div style={{ width: 300, padding: "0 12px", background: "#fff" }}>
    <nav className="ods-snav" aria-hidden="true">
      <ul>
        {["구성", "움직임", "미리 볼 점"].map((t, i) => (
          <li key={t}>
            <a href="#" tabIndex={-1} aria-current={i === cur ? "location" : undefined} data-state={i === at ? state : undefined}>
              {t}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);
const PagerRow = ({ cur = 1, state, at = 2, first = true }: { cur?: number; state?: "hover" | "focus"; at?: number; first?: boolean }) => (
  <span className="ods-pager__in" aria-hidden="true">
    <span className="ods-pager__arrow" style={first ? { color: "#999" } : undefined}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3 5 8l5 5" /></svg>
    </span>
    {[1, 2, 3].map((n) => (
      <span key={n} className="ods-pager__n" aria-current={n === cur ? "page" : undefined} data-state={n === at ? state : undefined}>
        {n}
      </span>
    ))}
    <span className="ods-pager__arrow">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 3 5 5-5 5" /></svg>
    </span>
  </span>
);
const IB = ({ v = "line", state, icon = "m6 3 5 5-5 5", dis }: { v?: string; state?: string; icon?: string; dis?: boolean }) => (
  <span className={`ods-ibtn ods-ibtn--${v} ods-ibtn--md`} data-state={state} style={dis ? { color: "#999", borderColor: "transparent", background: "none" } : undefined} aria-hidden="true">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
  </span>
);
const Dots = ({ cur = 0, n = 4, tone = "light", state }: { cur?: number; n?: number; tone?: string; state?: string }) => (
  <span className={`ods-dots ods-dots--horizontal ods-dots--${tone}`} aria-hidden="true">
    {Array.from({ length: n }, (_, i) => (
      <span key={i} className="ods-dots__i" aria-current={i === cur ? "true" : undefined} data-state={i === cur ? state : undefined} />
    ))}
  </span>
);

const R = {
  tabs: { href: "/ds/components/tabs", t: "탭", d: "같은 자리의 내용 바꾸기" },
  crumb: { href: "/ds/components/breadcrumb", t: "경로", d: "지금 위치와 위 단계" },
  snav: { href: "/ds/components/section-bar", t: "구간 이동 막대", d: "긴 페이지 안 구간으로 이동" },
  pager: { href: "/ds/components/pagination", t: "페이지네이션", d: "긴 목록을 쪽으로 나누기" },
  ibtn: { href: "/ds/components/icon-button", t: "아이콘 버튼", d: "글 없는 원 버튼 — 이전, 다음, 닫기" },
  chip: { href: "/ds/components/chip", t: "칩", d: "2개 이상 중 고르기, 거르기" },
  button: { href: "/ds/components/button", t: "버튼", d: "글이 있는 행동 버튼" },
  head: { href: "/ds/components/section-head", t: "구간 머리", d: "라벨 → 제목 → 설명" },
  link: { href: "/ds/components/text-link", t: "글 링크", d: "다른 페이지로 이동" },
  layout: { href: "/ds/foundations/layout", t: "레이아웃 (파운데이션)", d: "헤더 높이, 붙는 막대 자리" },
};

/* ═════════ 탭 ═════════ */
export function TabsPage() {
  return (
    <ComponentDoc
      en="Tabs"
      title="탭"
      desc="같은 자리에서 보는 내용을 바꾸는 탭. 기본은 글 폭 밑줄 탭, 보기 방식(3D / 도면)만 알약 탭이에요. SEED Tabs / ChipTabs 의 동작(역할, 화살표 키)은 그대로, 모양만 OPK 로 덮었어요."
      src="SEED"
      seed="@seed-design/react Tabs (triggerLayout=hug) / ChipTabs, recipes/tabs.css / chip-tabs.css + opk-seed.css (C10, C11)"
      status={{ site: 0, plan: "사이트는 탭을 페이지마다 따로 그려요(자료실 lb-tabs, 시스템 sy-view-tg, 홈 rsx-tabs). 모양이 세 가지로 갈려 있어 옮길 때 다솜님 확인." }}
      preview={
        <Example center={false} code={`<TabsRoot triggerLayout="hug" size="medium" defaultValue="전체 21">\n  <TabsList aria-label="자료 종류">\n    <TabsTrigger value="전체 21">전체 21</TabsTrigger>\n    <TabsTrigger value="카탈로그 9">카탈로그 9</TabsTrigger>\n  </TabsList>\n  <TabsContent value="전체 21">…</TabsContent>\n</TabsRoot>`}>
          <TabsDemo />
        </Example>
      }
      when={{
        use: ["같은 자리에서 내용 묶음을 바꿔 볼 때 — 자료 종류, 공간", "보기 방식을 바꿀 때 — 3D / 도면 (알약 탭)"],
        not: [
          ["다른 페이지로 넘어가기", "글 링크 / 버튼"],
          ["긴 페이지 안 구간으로 이동", "구간 이동 막대"],
          ["목록을 거르기(여러 개 겹쳐 고름)", "칩"],
          ["사진 고르기(썸네일)", "갤러리 썸네일 (탭 역할, 모양은 사진)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
              <Part n={1} pos="left">
                <span style={{ display: "inline-block", padding: "10px 0", fontWeight: 600, borderBottom: "2px solid #151715" }}>전체 21</span>
              </Part>
              <Part n={2} pos="bottom">
                <span style={{ display: "inline-block", padding: "10px 0", fontWeight: 500, color: "#555" }}>카탈로그 9</span>
              </Part>
            </div>
          }
          parts={[
            ["고른 탭", "16 / 600 검정 + 글 폭 밑줄 2px. 밑줄은 고를 때 옆으로 미끄러져요(SEED 표시줄)."],
            ["다른 탭", "16 / 500 #555. 탭 사이 24, 위아래 10 — 누르는 곳 44."],
          ]}
        />
      }
      variants={
        <>
          <Table
            head={["종류", "SEED", "쓰는 곳"]}
            rows={[
              ["밑줄 (기본)", "Tabs triggerLayout=\"hug\" size=\"medium\"", "자료 종류, 공간 고르기"],
              ["알약 (보기 전환)", "ChipTabs size=\"medium\" variant=\"neutralSolid\"", "3D / 도면처럼 같은 것을 다른 방식으로 볼 때, 2 ~ 3개"],
            ]}
          />
          <Example code={`<ChipTabsRoot size="medium" variant="neutralSolid" defaultValue="3D">\n  <ChipTabsList aria-label="보기 방식">\n    <ChipTabsTrigger value="3D">3D</ChipTabsTrigger>\n    <ChipTabsTrigger value="도면">도면</ChipTabsTrigger>\n  </ChipTabsList>\n</ChipTabsRoot>`} bg="gray">
            <ChipTabsDemo />
          </Example>
        </>
      }
      sizes={<Sizes head={["종류", "높이", "글", "사이"]} rows={[["밑줄", "44 (위아래 10)", "16 / 500 → 600", "24"], ["알약", "32 (누르는 곳 44)", "13 / 600", "2, 틀 안쪽 4"]]} />}
      states={
        <>
          <States
            cols={2}
            items={[
              { t: "밑줄 — 기본", node: <TabRow cur={0} /> },
              { t: "올림 (글 검정)", node: <TabRow cur={0} hover={1} /> },
              { t: "키보드 초점", node: <TabRow cur={0} focus={1} /> },
              { t: "비활성", node: <TabRow cur={0} off={2} /> },
            ]}
          />
          <States
            items={[
              { t: "알약 — 기본 / 고름", node: <span style={{ display: "flex", gap: 2, padding: 4, background: "#fff" }}><Pill on>3D</Pill><Pill>도면</Pill></span> },
              { t: "알약 — 올림", node: <span style={{ display: "flex", gap: 2, padding: 4, background: "#fff" }}><Pill on>3D</Pill><Pill hover>도면</Pill></span> },
              { t: "알약 — 키보드 초점", node: <span style={{ display: "flex", gap: 2, padding: 4, background: "#fff" }}><Pill on>3D</Pill><Pill focus>도면</Pill></span> },
            ]}
          />
        </>
      }
      guidelines={
        <>
          <H3>이름은 짧게, 개수는 뒤에</H3>
          <DoDont
            items={[
              { do: true, demo: <TabRow cur={0} />, t: "한두 단어 + 개수. 무엇이 몇 개인지 탭만 보고 알아요." },
              { do: false, demo: <span style={{ display: "flex", gap: 24, fontSize: 16 }}><b style={{ padding: "10px 0", fontWeight: 600, boxShadow: "inset 0 -2px #151715" }}>모든 자료 보기</b><span style={{ padding: "10px 0", color: "#555" }}>카탈로그만 보기</span></span>, t: "「○○ 보기」 문장 — 길어서 한 줄에 몇 개 못 들어가요." },
            ]}
          />
          <H3>고른 표시는 글 폭 검정 밑줄 하나</H3>
          <DoDont
            items={[
              { do: true, demo: <TabRow cur={0} />, t: "검정 600 + 글 폭 밑줄 2px. 사이트 탭은 이 모양 하나로." },
              { do: false, demo: <span style={{ display: "flex", gap: 24, fontSize: 16 }}><span style={{ padding: "10px 0", position: "relative" }}>전체 21<i style={{ position: "absolute", left: 0, bottom: 4, width: 24, height: 2, background: "#6eb92b" }} /></span><span style={{ padding: "10px 0", color: "#555" }}>카탈로그 9</span></span>, t: "짧은 초록 밑줄 + 400 — 홈 공간 탭(rsx-tabs)만 이 모양이에요(확인 필요)." },
            ]}
          />
          <Ul items={["탭이 화면보다 길면 가로로 밀어 봐요(스크롤바 숨김). 줄을 바꾸지 않아요.", "처음 고른 탭은 가장 많이 보는 것 — 보통 「전체」.", "탭 아래 내용이 바뀌어도 페이지는 움직이지 않아요(스크롤 위치 그대로)."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare
            head={["탭", "칩 (거르기)", "구간 이동 막대"]}
            rows={[
              ["하는 일", "같은 자리 내용 바꾸기", "목록 거르기 (여러 개 겹쳐 고름)", "같은 페이지 다른 구간으로 이동"],
              ["고르는 수", "늘 하나", "0개 이상", "지금 보는 구간 하나 (자동)"],
              ["페이지", "그대로", "목록만 바뀜", "스크롤됨"],
            ]}
          />
          <H3>사이트에 있는 다른 모양</H3>
          <Compare
            head={["자료실 lb-tabs", "홈 공간 rsx-tabs", "시스템 sy-view-tg"]}
            rows={[
              ["고른 표시", "검정 600 + 글 폭 밑줄 2px 검정", "검정 400 + 짧은 초록 밑줄 24 × 2", "검정 알약 바탕"],
              ["이 문서 기준", "밑줄 (기본) 과 같음", "다름 — 초록 짧은 밑줄", "알약 (보기 전환) 과 같음"],
            ]}
          />
          <Note tone="warn">
            <b>확인 필요</b> 홈 공간 탭(rsx-tabs)만 고른 표시가 초록 짧은 밑줄이에요. 홈 연출로 남길지, 밑줄 탭으로 맞출지 다솜님과 정해요(검토지 항목).
          </Note>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/tabs.webp", cap: "자료실 — 자료 종류 탭 (lb-tabs, PC)" }}
          intro="아직 SEED 탭을 쓰지 않아요. 같은 역할(role=tablist)을 페이지마다 따로 그려요."
          rows={[
            ["자료실", "components/gk/site/LibraryPlus.tsx", "lb-tabs — 밑줄 (기준과 같음)"],
            ["시스템 & 하드웨어", "components/gk/site/SystemPlus.tsx", "sy-view-tg — 알약 (기준과 같음)"],
            ["홈 공간 고르기", "components/r/RSpaceTabs.tsx", "rsx-tabs — 초록 짧은 밑줄 (다름)"],
            ["도어 상세 사진 고르기", "components/gk/site/DesignGallery.tsx", "dg-thumbs — 썸네일 탭 (모양은 사진, 이 부품 밖)"],
          ]}
        />
      }
      tokens={
        <>
          <Spec
            title="밑줄 (C10)"
            rows={[
              ["기본", "탭", "글 크기 / 굵기", "--opk-text-body / --opk-font-weight-medium", "16px / 500"],
              ["기본", "탭", "글", "--opk-color-fg-neutral-muted", "#555555"],
              ["고름", "탭", "글 / 굵기", "--opk-color-fg-neutral / --opk-font-weight-semibold", "#151715 / 600"],
              ["고름", "표시줄", "높이 / 바탕", "--opk-color-fg-neutral", "2px / #151715"],
              ["기본", "탭 사이", "간격", "--opk-dimension-x6", "24px"],
              ["기본", "탭", "누르는 곳", "--opk-size-tap", "44px (위아래 10)"],
              ["기본", "목록", "아래 선", "없음", "SEED 기본 선을 지움"],
            ]}
          />
          <Spec
            title="알약 (C11)"
            rows={[
              ["기본", "틀", "바탕 / 안쪽", "--opk-color-bg-layer-default", "#ffffff / 4px"],
              ["기본", "알약", "높이 / 글", "—", "32px / 13px 600"],
              ["기본", "알약", "좌우 여백", "--opk-dimension-x4", "16px"],
              ["고름", "알약", "바탕 / 글", "--opk-color-bg-neutral-solid / --opk-color-fg-neutral-inverted", "#151715 / #ffffff"],
              ["올림", "알약", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
            ]}
          />
        </>
      }
      a11y={["SEED 가 role=tablist / tab / tabpanel, aria-selected, 좌우 화살표 / Home / End 키를 맡아요.", "목록에 aria-label 로 무엇을 고르는지(자료 종류, 보기 방식).", "글 굵기만으로 고른 탭을 알리지 않아요 — 밑줄(알약은 바탕)과 함께."]}
      code={
        <>
          <Code code={`import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "@/design-system/seed/ui/tabs";\nimport { ChipTabsRoot, ChipTabsList, ChipTabsTrigger } from "@/design-system/seed/ui/chip-tabs";\n\n<TabsRoot triggerLayout="hug" size="medium" value={tab} onValueChange={setTab}>\n  <TabsList aria-label="자료 종류">…</TabsList>\n  <TabsContent value="전체">…</TabsContent>\n</TabsRoot>`} />
          <Props
            rows={[
              ["triggerLayout", '"hug" | "fill"', '"hug"', "OPK 는 늘 hug (글 폭 밑줄)"],
              ["size", '"medium" | "small"', '"medium"', "OPK 는 medium (누르는 곳 44)"],
              ["value / defaultValue", "string", "", "고른 탭"],
              ["onValueChange", "(v: string) => void", "", "바뀔 때"],
              ["stickyList", "boolean", "false", "목록을 위에 붙이기 — 긴 내용이면 구간 이동 막대를 먼저 생각"],
            ]}
          />
        </>
      }
      related={[R.snav, R.chip, R.pager]}
    />
  );
}

/* ═════════ 경로 ═════════ */
export function BreadcrumbPage() {
  return (
    <ComponentDoc
      en="Breadcrumb"
      title="경로"
      desc="지금 페이지가 사이트 어디에 있는지 보여 주는 한 줄. 위 단계는 링크, 마지막은 지금 페이지예요. 13 / 400 #555, 사이 ›."
      src="OPK"
      seed="SEED 에 경로 부품이 없어서"
      status={{ site: 0, plan: "서브 머리(sub-crumbs)와 중문 종류 목록(dcat-crumb)가 따로 그려요. 중문 종류 목록는 다솜님 작업 영역이라 확인 뒤 옮겨요." }}
      preview={
        <Example code={`<Breadcrumb items={[{ label: "도어", href: "/doors" }, { label: "중문 종류" }]} />`}>
          <Breadcrumb items={[{ label: "도어", href: "#" }, { label: "중문 종류" }]} />
        </Example>
      }
      when={{
        use: ["2단계 이상 깊은 페이지 첫 화면 위 — 도어 › 중문 종류, 도어 › 디자인 비교"],
        not: [
          ["1단계 페이지(도어, 브랜드)", "쓰지 않음 — 메뉴로 충분"],
          ["같은 페이지 안 구간 이동", "구간 이동 막대"],
          ["뒤로 가기 하나만", "아이콘 버튼 (이전)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, color: "#555" }}>
              <Part n={1} pos="top">도어</Part>
              <Part n={2} pos="bottom"><span style={{ color: "#999" }}>›</span></Part>
              <Part n={3} pos="top">중문 종류</Part>
            </div>
          }
          parts={[
            ["위 단계 링크", "13 / 400 #555. 올리면 검정 + 밑줄. 누르는 곳은 덧영역으로 44."],
            ["나눔 ›", "#999, 장식이라 화면 읽기에서 숨김. 사이 6."],
            ["지금 페이지", "링크 아님. aria-current=page."],
          ]}
        />
      }
      variants={{ none: "한 가지. 사진 위에는 두지 않아요(흰 바탕 페이지 머리에만)." }}
      sizes={{ none: "13 한 가지. 제목보다 먼저 눈에 띄지 않게 작게 둬요." }}
      states={
        <States
          items={[
            { t: "기본", node: <Crumb /> },
            { t: "올림 (검정 + 밑줄)", node: <Crumb state="hover" /> },
            { t: "키보드 초점", node: <Crumb state="focus" /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>자리와 글</H3>
          <Ul items={["페이지 제목 바로 위, 왼쪽 맞춤. 제목과 12 안팎.", "이름은 메뉴 이름과 같게(도어, 중문 종류).", "지금 페이지는 링크 아님 — 마지막 칸."]} />
          <H3>색은 읽히게</H3>
          <DoDont
            items={[
              { do: true, demo: <Crumb />, t: "#555 — 작아도 읽혀요(7.5 : 1)." },
              { do: false, demo: <span style={{ fontSize: 13, color: "#999" }}>도어 › 중문 종류</span>, t: "#999 — 13px 에서 2.8 : 1, 읽는 글 기준(4.5) 아래." },
            ]}
          />
          <H3>단계는 짧게</H3>
          <DoDont
            items={[
              { do: true, demo: <span className="ods-crumb"><ol><li><span>도어</span><i className="ods-crumb__sep">›</i></li><li><span aria-current="page">디자인 비교</span></li></ol></span>, t: "2 ~ 3단계. 한 줄에 다 보여요." },
              { do: false, demo: <span className="ods-crumb"><ol><li><span>홈</span><i className="ods-crumb__sep">›</i></li><li><span>도어</span><i className="ods-crumb__sep">›</i></li><li><span>중문 종류</span><i className="ods-crumb__sep">›</i></li><li><span>퍼펙트 슬라이딩</span><i className="ods-crumb__sep">›</i></li><li><span aria-current="page">밀크 라인</span></li></ol></span>, t: "「홈」부터 5단계 — 폰에서 두 줄이 되고, 첫 칸(홈)은 로고가 이미 해요." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["경로", "구간 이동 막대", "아이콘 버튼 (이전)"]} rows={[["보여 주는 것", "사이트 안 위치 (위 단계)", "이 페이지 안 구간", "바로 전 화면 하나"], ["자리", "제목 위", "헤더 밑에 붙음", "헤더 왼쪽"]]} />
          <Ask>중문 종류 목록 경로(dcat-crumb)는 지금 13px #999 예요. 이 문서 기준 #555 로 맞출지 다솜님과 정해요(검토지 항목). 서브 머리 경로(sub-crumbs)는 이미 #555.</Ask>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/breadcrumb.webp", cap: "중문 종류 목록 — 경로 (dcat-crumb, PC, #999)" }}
          rows={[
            ["서브 페이지 머리 (도어 비교, 소식 등)", "components/gk/site/SubHead.tsx", "sub-crumbs — 13 / #555, 링크 높이 32"],
            ["중문 종류 목록 /doors/all", "components/gk/c/DoorsCatalog.tsx", "dcat-crumb — 13 / #999 (다름)"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "글", "크기 / 줄높이", "—", "13px / 1.6"],
            ["기본", "링크", "글", "--opk-color-fg-neutral-muted", "#555555"],
            ["기본", "지금 페이지", "글", "--opk-color-fg-neutral-muted", "#555555 (링크 아님)"],
            ["기본", "나눔 ›", "글", "--opk-color-fg-disabled", "#999999 (장식)"],
            ["기본", "칸 사이", "간격", "—", "6px (› 양옆)"],
            ["올림", "링크", "글 / 밑줄", "--opk-color-fg-neutral", "#151715, 밑줄 3px 아래"],
            ["초점", "링크", "테두리", "--opk-color-stroke-neutral-contrast", "2px #151715, 바깥 2px"],
            ["기본", "링크", "누르는 곳", "--opk-size-tap", "위아래 12px 덧영역 (약 44)"],
            ["기본", "자리", "제목과", "--opk-dimension-x3", "12px 위"],
          ]}
        />
      }
      a11y={["nav aria-label=\"현재 위치\" 안의 ol — 화면 읽기가 「현재 위치, 목록 2개」로 읽어요.", "지금 페이지는 aria-current=page, 링크 아님.", "› 는 aria-hidden."]}
      code={
        <>
          <Code code={`import { Breadcrumb } from "@/design-system/custom";\n\n<Breadcrumb items={[{ label: "도어", href: "/doors" }, { label: "중문 종류" }]} />`} />
          <Props rows={[["items", "{ label: string; href?: string }[]", "", "위 단계 → 지금 페이지 순. 마지막은 링크 아님"], ["label", "string", '"현재 위치"', "nav 이름"]]} />
        </>
      }
      related={[R.head, R.snav, R.ibtn]}
    />
  );
}

/* ═════════ 구간 이동 막대 ═════════ */
export function SectionBarPage() {
  return (
    <ComponentDoc
      en="Section bar"
      title="구간 이동 막대"
      desc="긴 상세 페이지에서 헤더 바로 밑에 붙어 따라오며, 구간으로 바로 이동하는 막대. 지금 보는 구간에 검정 밑줄."
      src="OPK"
      seed="SEED Tabs(stickyList)와 비슷하지만 같은 페이지 안 이동(링크)이라 커스텀"
      status={{ site: 0, plan: "도어 상세가 같은 모양으로 따로 그려요(SectionNav .snav). 지금 구간 계산은 그 부품이 그대로 맡고, 모양만 이 부품으로 옮겨요." }}
      preview={
        <Example center={false} pad={false} code={`<SectionBar sticky items={[{ label: "구성", href: "#config" }, …]} current={1} />`}>
          <div style={{ width: "100%", padding: "0 24px", background: "#fff" }}>
            <SectionBar items={DEMO_SECTIONS} current={1} />
          </div>
        </Example>
      }
      when={{
        use: ["구간이 5개 넘고 폰에서 아주 긴 페이지 — 도어 상세(폰 약 19,000px, 구간 17개)"],
        not: [
          ["같은 자리 내용 바꾸기", "탭"],
          ["구간이 서너 개뿐인 짧은 페이지", "쓰지 않음 — 스크롤로 충분"],
          ["다른 페이지로 이동", "글 링크 / 경로"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ width: 300, background: "#fff", borderBottom: "1px solid #e1e1e1", display: "flex", gap: 20, padding: "0 12px" }}>
              <Part n={1} pos="left"><span style={{ display: "flex", alignItems: "center", height: 52, color: "#555", fontWeight: 500 }}>구성</span></Part>
              <Part n={2} pos="top"><span style={{ display: "flex", alignItems: "center", height: 52, fontWeight: 600, boxShadow: "inset 0 -2px #151715" }}>움직임</span></Part>
              <Part n={3} pos="bottom"><span style={{ display: "flex", alignItems: "center", height: 52, color: "#555", fontWeight: 500 }}>미리 볼 점</span></Part>
            </div>
          }
          parts={[
            ["구간 링크", "16 / 500 #555 (폰 14). 높이 52."],
            ["지금 구간", "검정 600 + 밑줄 2px. 밑줄은 막대 아래 선 위에 겹쳐요."],
            ["막대", "흰 바탕, 아래 옅은 선 1px. 넘치면 가로로 밀어 봐요."],
          ]}
        />
      }
      variants={{ none: "한 가지. 붙는지(sticky)는 놓는 자리가 정해요 — 페이지 안에서는 늘 붙임." }}
      sizes={<Sizes head={["화면", "높이", "글", "사이", "붙는 자리"]} rows={[["PC (1440)", "52", "16 / 500", "32", "헤더 아래 (84)"], ["폰 (390)", "52", "14 / 500", "20, 끝 32 여백", "헤더 아래 (64)"]]} />}
      states={
        <States
          items={[
            { t: "기본 · 지금 구간", node: <SnavRow cur={1} /> },
            { t: "올림 (글 검정)", node: <SnavRow cur={1} state="hover" at={2} /> },
            { t: "키보드 초점", node: <SnavRow cur={1} state="focus" at={0} /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>헤더 바로 밑, 틈 없이</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", width: 260 }}><i style={{ display: "block", height: 22, background: "#151715" }} /><SnavRow /></span>, t: "헤더에 바로 붙어요. 붙어 있는 동안 헤더도 흰 바탕." },
              { do: false, demo: <span style={{ display: "grid", gap: 10, width: 260 }}><i style={{ display: "block", height: 22, background: "#151715" }} /><SnavRow /></span>, t: "헤더와 막대 사이 틈 — 그 사이로 내용이 비쳐 보여요." },
            ]}
          />
          <H3>지금 구간은 굵기 + 밑줄</H3>
          <DoDont
            items={[
              { do: true, demo: <SnavRow cur={1} />, t: "검정 600 + 밑줄 2px. 어디쯤인지 한눈에." },
              { do: false, demo: <div style={{ width: 300, padding: "0 12px", background: "#fff", borderBottom: "1px solid #e1e1e1", display: "flex", gap: 32, fontSize: 16 }}><span style={{ padding: "16px 0", color: "#555" }}>구성</span><span style={{ padding: "16px 0", color: "#151715", fontWeight: 500 }}>움직임</span><span style={{ padding: "16px 0", color: "#555" }}>미리 볼 점</span></div>, t: "글 색만 진하게 — 지금 구간이 잘 안 보여요." },
            ]}
          />
          <Ul items={["붙는 막대에는 등장 효과(아래로 밀림)를 쓰지 않아요.", "지금 구간은 화면 위 40% 지점을 지난 마지막 구간(11-26 폰 재검수).", "지금 항목이 막대 밖이면 막대 안에서만 가로로 따라가요 — 페이지는 움직이지 않아요.", "마지막 구간을 지나 쇼룸 띠 · 바닥에 오면 막대를 놓아 줘요."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["구간 이동 막대", "탭"]} rows={[["누르면", "그 구간으로 스크롤", "같은 자리 내용이 바뀜"], ["지금 표시", "스크롤에 따라 자동", "누른 것"], ["자리", "헤더 밑에 붙음", "내용 바로 위"]]} />
          <Ask>사이트 막대 글은 지금 PC 15 / 폰 14 예요. 15 는 글자 단계에 없어서 이 문서는 16 으로 정했어요(검토지 항목).</Ask>
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/section-bar.webp", cap: "도어 상세 — 구간 이동 막대 (snav, PC)" }} rows={[["도어 상세 /doors/…/d1", "components/gk/site/SectionNav.tsx", ".snav — 붙는 위치 / 지금 구간 계산 / 가로 따라가기"]]} />}
      tokens={
        <Spec
          rows={[
            ["기본", "막대", "바탕", "--opk-color-bg-layer-default", "#ffffff"],
            ["기본", "막대", "아래 선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["기본", "링크", "높이", "—", "52px"],
            ["기본", "링크", "글 크기 / 굵기", "--opk-text-body / --opk-font-weight-medium", "16px (폰 14) / 500"],
            ["기본", "링크", "글", "--opk-color-fg-neutral-muted", "#555555"],
            ["올림", "링크", "글", "--opk-color-fg-neutral", "#151715"],
            ["지금", "링크", "글 / 굵기", "--opk-color-fg-neutral / --opk-font-weight-semibold", "#151715 / 600"],
            ["지금", "밑줄", "높이 / 바탕", "--opk-color-fg-neutral", "2px / #151715, 아래 선 위에 겹침"],
            ["초점", "링크", "테두리", "--opk-color-stroke-neutral-contrast", "2px 안쪽"],
            ["기본", "링크 사이", "간격", "—", "PC 32 / 폰 20, 폰 끝 여백 32"],
            ["붙음", "막대", "위치", "--hh (헤더 높이)", "PC 84 / 폰 64"],
            ["기본", "글", "색 바뀜", "--opk-duration-d4", "0.2s"],
          ]}
        />
      }
      a11y={["nav aria-label=\"이 페이지 구간\".", "지금 구간은 aria-current=location — 글 굵기 / 밑줄과 함께.", "링크는 진짜 #구간 주소 — 자바스크립트가 없어도 이동해요."]}
      code={
        <>
          <Code code={`import { SectionBar } from "@/design-system/custom";\n\n// 모양만. 지금 구간 계산 / 붙는 위치 / 가로 따라가기는 components/gk/site/SectionNav.tsx\n<SectionBar sticky current={cur} items={[{ label: "구성", href: "#config" }, { label: "움직임", href: "#motion" }]} />`} />
          <Props rows={[["items", "{ label: string; href: string }[]", "", "구간"], ["current", "number", "", "지금 구간 번호"], ["sticky", "boolean", "false", "헤더 아래(--hh)에 붙기"], ["label", "string", '"이 페이지 구간"', "nav 이름"]]} />
        </>
      }
      related={[R.tabs, R.crumb, R.layout]}
    />
  );
}

/* ═════════ 페이지네이션 ═════════ */
export function PaginationPage() {
  return (
    <ComponentDoc
      en="Pagination"
      title="페이지네이션"
      desc="긴 목록을 쪽으로 나눠 넘기는 줄. 테두리 / 채움 없는 숫자, 지금 쪽은 검정 + 짧은 밑줄, 양 끝 꺾쇠 화살표."
      src="OPK"
      seed="SEED 에 쪽 넘기기 부품이 없어서"
      status={{ site: 0, plan: "중문 종류 목록(dcat-pager)이 따로 그려요(11-26 D-38 한 모양, 디자인 목록은 중문 종류 목록으로 넘어감). 숫자 색 확인 뒤 옮겨요." }}
      preview={
        <Example code={`<Pagination page={page} pages={4} onChange={setPage} info="56개 중 1~16" />`}>
          <PaginationDemo />
        </Example>
      }
      when={{
        use: ["한 화면에 다 보이지 않는 목록(16개 넘음) — 중문 종류 목록"],
        not: [
          ["목록이 16개 이하", "쓰지 않음 — 모두 보이기"],
          ["사진을 옆으로 넘기기", "아이콘 버튼 (이전 / 다음)"],
          ["같은 자리 내용 바꾸기", "탭"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Part n={1} pos="left"><span style={{ display: "grid", placeItems: "center", width: 40, height: 44, color: "#999" }}>‹</span></Part>
              <Part n={2} pos="top"><span style={{ display: "grid", placeItems: "center", width: 40, height: 44, fontWeight: 600, boxShadow: "inset 0 -10px #fff, inset 0 -8px 0 0 transparent", position: "relative" }}>1<i style={{ position: "absolute", left: 12, bottom: 8, width: 16, height: 2, background: "#151715" }} /></span></Part>
              <Part n={3} pos="bottom"><span style={{ display: "grid", placeItems: "center", width: 40, height: 44, color: "#555", fontWeight: 500 }}>2</span></Part>
              <Part n={4} pos="right"><span style={{ display: "grid", placeItems: "center", width: 40, height: 44 }}>›</span></Part>
            </div>
          }
          parts={[
            ["이전 화살표", "꺾쇠 16. 첫 쪽이면 비활성(#999)."],
            ["지금 쪽", "16 / 600 검정 + 밑줄 16 × 2, 칸 아래에서 8."],
            ["다른 쪽", "16 / 500 #555. 칸 40 × 44."],
            ["다음 화살표", "꺾쇠 16 검정. 마지막 쪽이면 비활성."],
          ]}
        />
      }
      variants={{ none: "한 가지. 쪽 정보(56개 중 1~16)는 있으면 아래에 붙여요." }}
      sizes={<Sizes head={["", "칸", "글", "칸 사이", "쪽 정보"]} rows={[["기본 (한 가지)", "40 × 44 (누르는 곳)", "16 / 500 (지금 600)", "4", "14 / 400, 아래 8"]]} />}
      states={
        <States
          cols={2}
          items={[
            { t: "기본 · 지금 쪽 1", node: <PagerRow cur={1} /> },
            { t: "올림 (숫자 검정)", node: <PagerRow cur={1} state="hover" at={2} /> },
            { t: "키보드 초점", node: <PagerRow cur={1} state="focus" at={3} /> },
            { t: "가운데 쪽 — 앞뒤 모두 켜짐", node: <PagerRow cur={2} first={false} at={0} /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>숫자만, 조용하게</H3>
          <DoDont
            items={[
              { do: true, demo: <PagerRow cur={1} />, t: "테두리 · 채움 없이 숫자만 — 목록 사진보다 눈에 띄지 않아요." },
              { do: false, demo: <span style={{ display: "flex", gap: 6 }}>{[1, 2, 3].map((n) => <span key={n} style={{ display: "grid", placeItems: "center", width: 36, height: 36, fontSize: 15, background: n === 1 ? "#151715" : "#fff", color: n === 1 ? "#fff" : "#151715", boxShadow: "inset 0 0 0 1px #e1e1e1" }}>{n}</span>)}</span>, t: "숫자마다 네모 테두리, 지금 쪽 검정 채움 — 목록 아래가 무거워져요(D-38 전)." },
            ]}
          />
          <H3>쪽이 많으면 가운데를 줄여요</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "flex", gap: 4, fontSize: 16, color: "#555" }}>{["1", "…", "4", "5", "6", "…", "12"].map((n, i) => <span key={i} style={{ display: "grid", placeItems: "center", width: 32, height: 44, color: n === "5" ? "#151715" : undefined, fontWeight: n === "5" ? 600 : 500, boxShadow: n === "5" ? "inset 0 -10px #fff, inset 0 -12px #151715" : undefined }}>{n}</span>)}</span>, t: "처음 · 지금 앞뒤 · 끝만. 7칸 안에서 끝나요." },
              { do: false, demo: <span style={{ display: "flex", gap: 2, fontSize: 14, color: "#555" }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ width: 22, textAlign: "center" }}>{i + 1}</span>)}</span>, t: "12쪽을 모두 — 폰에서 넘쳐요." },
            ]}
          />
          <Ul items={["목록 아래 가운데. 쪽을 넘기면 목록 맨 위로 올라가요(머리 아래).", "쪽 정보는 14 #555 — 몇 개 중 어디를 보는지(56개 중 1~16)."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["페이지네이션", "슬라이드 점", "더 보기 버튼"]} rows={[["쓰는 곳", "긴 목록 (16개 넘음)", "사진 3 ~ 6장 넘기기", "이어 붙여 더 보기"], ["지금 위치", "숫자", "긴 점", "없음"]]} />
          <Ask>사이트 숫자는 지금 #999 예요(16px 에서 2.8 : 1). 이 문서는 읽는 글 기준으로 #555 로 정했어요(검토지 항목).</Ask>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/pagination.webp", cap: "중문 종류 목록 — 쪽 넘기기 (dcat-pager, PC)" }}
          rows={[
            ["중문 종류 목록 /doors/all", "components/gk/c/DoorsCatalog.tsx", "dcat-pager — 숫자 #999 (다름), 쪽 정보 14 #999"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "칸", "크기", "--opk-size-tap", "40 × 44px"],
            ["기본", "숫자", "글 크기 / 굵기", "--opk-text-body / --opk-font-weight-medium", "16px / 500"],
            ["기본", "숫자", "글", "--opk-color-fg-neutral-muted", "#555555"],
            ["올림", "숫자", "글", "--opk-color-fg-neutral", "#151715"],
            ["지금", "숫자", "글 / 굵기", "--opk-color-fg-neutral / --opk-font-weight-semibold", "#151715 / 600"],
            ["지금", "밑줄", "크기 / 자리", "--opk-color-fg-neutral", "16 × 2px, 칸 아래에서 8px"],
            ["기본", "화살표", "아이콘 / 색", "--opk-color-fg-neutral", "꺾쇠 16, 선 1.5 / #151715"],
            ["비활성", "화살표", "색", "--opk-color-fg-disabled", "#999999"],
            ["초점", "칸", "테두리", "--opk-color-stroke-neutral-contrast", "2px 안쪽"],
            ["기본", "칸 사이", "간격", "--opk-dimension-x1", "4px"],
            ["기본", "쪽 정보", "글", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555, 숫자 줄 아래 8"],
          ]}
        />
      }
      a11y={["nav aria-label=\"쪽 넘기기\".", "지금 쪽은 aria-current=page, 숫자 버튼 이름은 「2쪽」.", "화살표는 「이전 쪽 / 다음 쪽」, 끝이면 disabled."]}
      code={
        <>
          <Code code={`import { Pagination } from "@/design-system/custom";\n\n<Pagination page={page} pages={pages} onChange={(p) => { setPage(p); listTop.current?.scrollIntoView(); }}\n  info={\`\${total}개 중 \${from}~\${to}\`} />`} />
          <Props rows={[["page", "number", "", "지금 쪽"], ["pages", "number", "", "모든 쪽 수"], ["onChange", "(p: number) => void", "", "쪽 바꿀 때"], ["info", "ReactNode", "", "쪽 정보 (선택)"]]} />
        </>
      }
      related={[R.tabs, R.ibtn, R.button]}
    />
  );
}

/* ═════════ 아이콘 버튼 ═════════ */
export function IconButtonPage() {
  return (
    <ComponentDoc
      en="Icon button"
      title="아이콘 버튼"
      desc="글 없이 아이콘만 있는 원 버튼 — 이전 / 다음, 닫기, 위로. 보이는 크기는 28 또는 40, 누르는 곳은 늘 44. 이름은 화면 읽기용 글로 꼭 붙여요."
      src="OPK"
      seed="SEED 에 원형 아이콘 버튼 종류가 맞지 않아서(유리 / 떠 있는 흰 원)"
      status={{ site: 0, plan: "헤더 「<」(ch-entback), 홈 넘기기(rm-nav), 쪽 화살표, 시트 닫기가 따로 그려요. 버튼 단계에서 함께 옮겨요." }}
      preview={
        <Example code={`<IconButton icon="prev" label="이전 사진" variant="line" />\n<IconButton icon="next" label="다음 사진" variant="line" />\n<IconButton icon="close" label="닫기" />`}>
          <IconButton icon="prev" label="이전 사진" variant="line" />
          <IconButton icon="next" label="다음 사진" variant="line" />
          <IconButton icon="close" label="닫기" />
        </Example>
      }
      when={{
        use: ["뜻이 아이콘만으로 분명한 행동 — 이전 / 다음, 닫기, 위로", "자리가 좁아 글을 넣기 어려울 때(헤더, 사진 위)"],
        not: [
          ["뜻을 글로 말해야 하는 행동(상담 신청, 공유)", "버튼"],
          ["사진 위 영상 재생", "사진 위 재생 버튼"],
          ["쪽 번호와 함께 넘기기", "페이지네이션"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={1} pos="left" className="ods-ibtn ods-ibtn--line ods-ibtn--md ods-ibtn--dir-next">
              <Part n={2} pos="right">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="m6 3 5 5-5 5" />
                </svg>
              </Part>
            </Part>
          }
          parts={[
            ["원", "28 또는 40. 안쪽 여백 0, 가운데 정렬(D-31). 누르는 곳은 덧영역으로 44."],
            ["아이콘", "16(작게 14), 선 1.5. 방향 꺾쇠만 무게만큼 .5px 시각 보정."],
          ]}
        />
      }
      variants={
        <States
          items={[
            { t: "ghost — 흰 바탕 위 (쪽 화살표, 닫기)", node: <IconButton icon="close" label="닫기" /> },
            { t: "line — 흰 바탕 위 원 (넘기기)", node: <IconButton icon="next" label="다음" variant="line" /> },
            { t: "glass — 사진 / 어두운 헤더 위", node: <Photo><IconButton icon="prev" label="이전" variant="glass" size="sm" /><IconButton icon="next" label="다음" variant="glass" /></Photo> },
            { t: "float — 사진 위 떠 있는 흰 원", node: <Photo><IconButton icon="prev" label="이전" variant="float" /><IconButton icon="next" label="다음" variant="float" /></Photo> },
          ]}
        />
      }
      sizes={<Sizes head={["크기", "원", "아이콘", "누르는 곳", "쓰는 곳"]} rows={[["sm", "28", "14", "44 (덧영역)", "헤더 「<」, 좁은 줄"], ["md (기본)", "40", "16", "44 (덧영역)", "넘기기, 닫기, 쪽 화살표"]]} />}
      states={
        <>
          <States
            cols={2}
            items={[
              { t: "line 기본", node: <IB /> },
              { t: "line 올림 (선 검정)", node: <IB state="hover" /> },
              { t: "키보드 초점", node: <IB state="focus" /> },
              { t: "비활성", node: <IB dis /> },
            ]}
          />
          <States
            items={[
              { t: "glass 기본", node: <Photo><IB v="glass" icon="M10 3 5 8l5 5" /></Photo> },
              { t: "glass 올림 (흰 30%)", node: <Photo><IB v="glass" state="hover" icon="M10 3 5 8l5 5" /></Photo> },
              { t: "glass 초점 (흰 테두리)", node: <Photo><IB v="glass" state="focus" icon="M10 3 5 8l5 5" /></Photo> },
            ]}
          />
        </>
      }
      guidelines={
        <>
          <H3>뜻이 분명한 아이콘만</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "flex", gap: 12 }}><IB icon="M10 3 5 8l5 5" /><IB /><IB v="ghost" icon="M4 4l8 8M12 4l-8 8" /></span>, t: "이전 / 다음 / 닫기 / 위로 네 가지만. 누구나 같은 뜻으로 읽어요." },
              { do: false, demo: <span style={{ display: "flex", gap: 12 }}><span className="ods-ibtn ods-ibtn--line ods-ibtn--md" style={{ fontSize: 14 }}>♡</span><span className="ods-ibtn ods-ibtn--line ods-ibtn--md" style={{ fontSize: 14 }}>⇪</span></span>, t: "하트, 공유처럼 뜻이 갈리는 아이콘만 — 글 버튼으로 써요." },
            ]}
          />
          <H3>바탕에 맞는 종류</H3>
          <DoDont
            items={[
              { do: true, demo: <Photo><IB v="float" icon="M10 3 5 8l5 5" /><IB v="float" /></Photo>, t: "사진 위는 float(흰 94%) 또는 glass — 어떤 사진에서도 보여요." },
              { do: false, demo: <Photo><IB v="ghost" icon="M10 3 5 8l5 5" /><IB v="ghost" /></Photo>, t: "사진 위 ghost — 검정 꺾쇠가 사진에 묻혀요." },
            ]}
          />
          <Ul items={["원 안 여백 없이 가운데 — 꺾쇠는 무게가 쏠려 .5px 옮겨요(D-31).", "글자 링크용 밑줄 효과를 받지 않게(D-31 헤더 「<」 사례).", "보이는 원이 28 이어도 누르는 곳은 44."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["아이콘 버튼", "버튼", "사진 위 재생 버튼"]} rows={[["글", "없음 (이름은 화면 읽기)", "있음", "없음"], ["하는 일", "이전 · 다음 · 닫기 · 위로", "행동 하나", "3D 재생 / 멈춤"], ["모양", "원 28 / 40", "알약 48", "유리 원 36"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/icon-button.webp", cap: "홈 방식 카드 — 다음 넘기기 흰 원 (rm-nav, 폰)" }}
          rows={[
            ["엔터프라이즈 헤더 「<」", "components/c/CHeader.tsx", "ch-entback — 28 유리 (sm / glass), 모양은 c.css"],
            ["홈 방식 넘기기 (폰)", "components/r/RMethods.tsx", "rm-nav — 40 흰 94% (float)"],
            ["중문 종류 목록 쪽 화살표", "components/gk/c/DoorsCatalog.tsx", "dcat-pg-arrow — 40 × 44 (ghost)"],
            ["중문 종류 목록 시트 닫기", "components/gk/c/DoorsCatalog.tsx", "dcat-sheet-x (ghost)"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "원", "크기", "—", "sm 28 / md 40"],
            ["기본", "원", "누르는 곳", "--opk-size-tap", "44px (덧영역)"],
            ["기본", "아이콘", "크기 / 선", "—", "16 (sm 14) / 1.5"],
            ["ghost 올림", "원", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
            ["line", "원", "선 / 바탕", "--opk-color-stroke-neutral-weak / --opk-color-bg-layer-default", "1px #e1e1e1 / #ffffff"],
            ["line 올림", "원", "선", "--opk-color-stroke-neutral-contrast", "1px #151715"],
            ["glass", "원", "바탕 / 흐림 / 선", "--opk-glass-button-bg / --opk-glass-blur / --opk-glass-line", "흰 20% / 10px / 흰 14%"],
            ["glass 올림", "원", "바탕", "--opk-glass-button-bg-hover", "흰 30%"],
            ["float", "원", "바탕", "--opk-glass-card-bg", "rgba(255, 255, 255, 0.94)"],
            ["비활성", "아이콘", "색", "--opk-color-fg-disabled", "#999999"],
            ["초점", "원", "테두리", "--opk-color-stroke-neutral-contrast", "2px, 바깥 2px (glass 는 흰)"],
            ["방향", "꺾쇠", "시각 보정", "—", "이전 −.5px / 다음 +.5px"],
          ]}
        />
      }
      a11y={["label 은 필수 — 무엇을 하는지(「이전 사진」, 「닫기」). 아이콘은 aria-hidden.", "이동하면 href(a), 같은 화면이면 button.", "보이는 원이 28 이어도 누르는 곳은 44."]}
      code={
        <>
          <Code code={`import { IconButton } from "@/design-system/custom";\n\n<IconButton icon="prev" label="이전 사진" variant="float" onClick={prev} />\n<IconButton icon="prev" label="소비자 사이트로" variant="glass" size="sm" href="/" />\n<IconButton icon="close" label="닫기" onClick={close} />`} />
          <Props
            rows={[
              ["icon", '"prev" | "next" | "close" | "up"', "", "아이콘"],
              ["label", "string", "", "화면 읽기 이름 (필수)"],
              ["variant", '"ghost" | "line" | "glass" | "float"', '"ghost"', "놓이는 바탕"],
              ["size", '"sm" | "md"', '"md"', "28 / 40"],
              ["href / onClick", "string / () => void", "", "링크 또는 버튼"],
              ["disabled", "boolean", "false", "#999, 누를 수 없음"],
            ]}
          />
        </>
      }
      related={[R.button, R.pager, { href: "/ds/components/play-button", t: "사진 위 재생 버튼", d: "사진 위 ▶ / ■" }]}
    />
  );
}
