import type { ReactNode } from "react";
import { ActionBar, DataTable, Fab, InfoRows, Steps } from "@/design-system/custom";
import { DotsDemo, SheetDemo } from "./demos";
import { Code, DoDont, Example, H3, Note, P, Props, Table } from "./blocks";
import { Anatomy, Compare, Part, Sizes, Spec, States } from "./comp";
import { ComponentDoc, Usage } from "./doc-template";

/*
 * 2순위 부품 (11-26 추가) — 시트 / 아래 신청 막대 / 떠 있는 버튼 / 슬라이드 점 / 표 / 단계 표시 / 정보 줄
 * 값은 사이트에서 잰 것(PC 1440 / 폰 390). 굵기 · 크기 · 누르는 곳 기준에 어긋나던 값만 기준값으로 정하고 「확인 필요」로 남김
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
const Phone = ({ children, h = 220 }: { children: ReactNode; h?: number }) => (
  <div style={{ position: "relative", width: 360, maxWidth: "100%", height: h, margin: "0 auto", overflow: "hidden", background: "#f5f5f5", outline: "1px solid #e1e1e1" }}>{children}</div>
);
const Photo = ({ children, h = 160 }: { children: ReactNode; h?: number }) => (
  <div style={{ position: "relative", display: "grid", placeItems: "end center", width: "100%", height: h, paddingBottom: 20, background: "#9a9a95 url(/media/doors/hidden-hanger-1.jpg) center/cover" }}>{children}</div>
);


const Dots = ({ cur = 0, n = 4, tone = "light", state }: { cur?: number; n?: number; tone?: string; state?: string }) => (
  <span className={`ods-dots ods-dots--horizontal ods-dots--${tone}`} aria-hidden="true">
    {Array.from({ length: n }, (_, i) => (
      <span key={i} className="ods-dots__i" aria-current={i === cur ? "true" : undefined} data-state={i === cur ? state : undefined} />
    ))}
  </span>
);


/* 11-26 상세 디테일 — 화면 위에 뜨는 것 정적 모양 */
const MiniSheet = ({ title = "내 문 맞춰 보기", size = 22, foot = 1, phone }: { title?: string; size?: number; foot?: number; phone?: boolean }) => (
  <span style={{ display: "grid", placeItems: phone ? "stretch" : "center", width: phone ? 150 : 260, height: phone ? 250 : 170, background: "rgba(21,23,21,.5)" }}>
    <span style={{ display: "flex", flexDirection: "column", width: phone ? "100%" : 200, height: phone ? "100%" : undefined, background: "#fff" }}>
      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "8px 10px", borderBottom: "1px solid #e1e1e1" }}>
        <b style={{ fontSize: size * 0.55, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{title}</b>
        <span style={{ display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: 9, boxShadow: "inset 0 0 0 1px #e1e1e1", fontSize: 9 }}>✕</span>
      </span>
      <span style={{ display: "grid", gap: 5, padding: 10, flex: 1 }}>
        <i style={{ display: "block", height: 6, width: "80%", background: "#e1e1e1" }} />
        <i style={{ display: "block", height: 6, width: "60%", background: "#e1e1e1" }} />
      </span>
      <span style={{ display: "flex", justifyContent: "flex-end", gap: 6, padding: "8px 10px", borderTop: "1px solid #e1e1e1" }}>
        {foot > 1 && <span className="ods-btn ods-btn--line ods-btn--medium" style={{ minHeight: 26, padding: "0 10px", fontSize: 10 }}>저장</span>}
        <span className="ods-btn ods-btn--fill ods-btn--medium" style={{ minHeight: 26, padding: "0 10px", fontSize: 10, flex: phone ? 1 : undefined }}>상담 신청</span>
        {foot > 2 && <span className="ods-btn ods-btn--line ods-btn--medium" style={{ minHeight: 26, padding: "0 10px", fontSize: 10 }}>공유</span>}
      </span>
    </span>
  </span>
);
const MiniBar = ({ weight = 600 }: { weight?: number }) => (
  <span className="ods-abar" style={{ width: 260, padding: "8px 12px" }}>
    <span className="ods-abar__t"><small style={{ fontSize: 11 }}>퍼펙트 슬라이딩</small><b style={{ fontSize: 14 }}>밀크 라인</b></span>
    <span className="ods-btn ods-btn--fill ods-btn--medium" style={{ fontWeight: weight }}>상담 신청<span className="ods-btn__arrow">→</span></span>
  </span>
);
const FabIco = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5.5h12v8H9l-3 2.5v-2.5H4z" /></svg>
);
const TuneIco = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 6h7M14 6h2M4 14h2M9 14h7M11 4v4M6 12v4" /></svg>
);
const FabS = ({ v = "solid", state, glass }: { v?: string; state?: string; glass?: boolean }) => (
  <span className={`ods-fab ods-fab--${v}`} data-state={state}>{glass ? <TuneIco /> : <FabIco />}{glass ? "내 문 맞춰 보기" : "상담 신청"}</span>
);

const R = {
  sheet: { href: "/ds/components/sheet", t: "시트", d: "화면 위에 겹쳐 여는 창" },
  abar: { href: "/ds/components/action-bar", t: "아래 신청 막대", d: "폰 상세 페이지 바닥의 신청" },
  fab: { href: "/ds/components/fab", t: "떠 있는 버튼", d: "오른쪽 아래 늘 보이는 버튼" },
  dots: { href: "/ds/components/slide-dots", t: "슬라이드 점", d: "몇 번째 사진인지, 넘기기" },
  table: { href: "/ds/components/table", t: "표", d: "여러 항목을 같은 기준으로 비교" },
  steps: { href: "/ds/components/steps", t: "단계 표시", d: "순서가 있는 과정" },
  info: { href: "/ds/components/info-rows", t: "정보 줄", d: "항목 이름 : 값" },
  button: { href: "/ds/components/button", t: "버튼", d: "행동 하나" },
  ibtn: { href: "/ds/components/icon-button", t: "아이콘 버튼", d: "닫기, 이전 / 다음" },
  check: { href: "/ds/components/check", t: "체크 목록", d: "장점, 조건 나열" },
  faq: { href: "/ds/components/faq", t: "자주 묻는 질문", d: "질문과 답" },
  tabs: { href: "/ds/components/tabs", t: "탭", d: "같은 자리 내용 바꾸기" },
};

/* ═════════ 시트 ═════════ */
export function SheetPage() {
  return (
    <ComponentDoc
      en="Sheet"
      title="시트"
      desc="지금 화면 위에 겹쳐 여는 창. PC 는 가운데 창, 폰은 화면 전체. 덮개를 누르거나 Esc, 닫기로 닫혀요."
      src="OPK"
      seed="SEED BottomSheet 는 앱용(아래에서 올라옴)이라, 웹 PC 가운데 창 + 폰 전체 화면으로 커스텀"
      status={{ site: 0, plan: "「내 문 맞춰 보기」(czm), 중문 종류 목록 필터 시트(dcat-sheet), 홈 사례 크게 보기(rmb-lb)가 따로 그려요. 맞춰 보기부터 옮겨요." }}
      preview={
        <Example code={`<Sheet open={open} onClose={() => setOpen(false)} eyebrow="Customize" title="내 문 맞춰 보기"\n  foot={<Button>이 구성으로 상담 신청</Button>}>…</Sheet>`}>
          <SheetDemo />
        </Example>
      }
      when={{
        use: ["지금 페이지를 떠나지 않고 따로 고르거나 볼 때 — 내 문 맞춰 보기, 목록 거르기", "사진 하나를 크게 볼 때"],
        not: [
          ["다른 내용으로 넘어가기", "새 페이지 (링크)"],
          ["짧은 알림 · 오류", "안내 상자"],
          ["같은 자리 내용 바꾸기", "탭"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ width: 300, background: "#fff", outline: "1px solid #e1e1e1" }}>
              <Part n={1} pos="left" as="div">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderBottom: "1px solid #e1e1e1" }}>
                  <b style={{ fontSize: 16 }}>내 문 맞춰 보기</b>
                  <Part n={2} pos="right"><span className="ods-ibtn ods-ibtn--line ods-ibtn--sm" style={{ fontSize: 12 }}>×</span></Part>
                </div>
              </Part>
              <Part n={3} pos="left" as="div"><div style={{ height: 70, margin: 14, background: "#f5f5f5" }} /></Part>
              <Part n={4} pos="left" as="div"><div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 14px", borderTop: "1px solid #e1e1e1" }}><span className="ods-btn ods-btn--fill ods-btn--medium">상담 신청</span></div></Part>
            </div>
          }
          parts={[
            ["머리", "영문 라벨(선택) + 제목 22 / 600, 아래 옅은 선. 위아래 18 · 좌우 24 (폰 14 · 16)."],
            ["닫기", "아이콘 버튼 line 40. 열리면 여기에 초점."],
            ["몸통", "안쪽 24, 넘치면 몸통만 스크롤 — 뒤 페이지는 멈춰요."],
            ["바닥 (선택)", "행동 버튼 하나. 폰은 폭 가득."],
          ]}
        />
      }
      variants={<Table head={["size", "PC 폭", "쓰는 곳"]} rows={[["large (기본)", "최대 1180", "맞춰 보기처럼 사진 + 고르기가 함께 있는 창"], ["medium", "최대 720", "필터, 글 위주 창"]]} />}
      sizes={<Sizes head={["화면", "모양", "높이", "덮개"]} rows={[["PC", "가운데 창", "최대 화면 86%", "검정 50%"], ["폰 (760 이하)", "화면 전체", "100svh", "보이지 않음 (전체를 덮음)"]]} />}
      states={
        <States
          cols={3}
          items={[
            { t: "닫힘 — 연 버튼만", node: <span className="ods-btn ods-btn--line">내 문 맞춰 보기</span> },
            { t: "열림 — PC 가운데 창", node: <MiniSheet /> },
            { t: "열림 — 폰 화면 전체", node: <MiniSheet phone /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>제목은 창 안 크기로</H3>
          <DoDont
            items={[
              { do: true, demo: <MiniSheet size={22} />, t: "22 / 600 — 창 안 소제목 단계. 고르는 내용이 먼저 보여요." },
              { do: false, demo: <MiniSheet size={40} title="내 문 맞춰 보기" />, t: "40 — 구간 제목 크기라 창 머리가 무거워요(사이트 맞춰 보기 창, 확인 필요)." },
            ]}
          />
          <H3>바닥 행동은 하나</H3>
          <DoDont
            items={[
              { do: true, demo: <MiniSheet foot={1} />, t: "다음으로 갈 행동 하나. 닫기는 머리 오른쪽에만." },
              { do: false, demo: <MiniSheet foot={3} />, t: "저장 · 신청 · 공유를 나란히 — 무엇을 눌러야 할지 고민하게 돼요." },
            ]}
          />
          <Ul items={["시트 안에서 또 시트를 열지 않아요.", "제목은 무엇을 하는 창인지 — 「내 문 맞춰 보기」.", "폰에서는 바닥 버튼이 화면 아래(안전 영역 위)에 붙고 폭 가득."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["시트", "새 페이지", "안내 상자"]} rows={[["언제", "지금 페이지를 떠나지 않고 고르기 · 보기", "다른 내용으로 넘어감", "알아 둘 것 한두 문장"], ["돌아오기", "닫으면 그 자리", "뒤로 가기", "— (늘 보임)"], ["뒤 화면", "멈춤 (덮개 50%)", "바뀜", "그대로"]]} />
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/sheet.webp", cap: "도어 상세 — 내 문 맞춰 보기 창 (czm, PC)" }}
          rows={[
            ["도어 상세 — 내 문 맞춰 보기", "components/gk/site/CustomizePanel.tsx", "czm, czm-shade — PC 1180 × 780, 폰 전체"],
            ["중문 종류 목록 — 필터", "components/gk/c/DoorsCatalog.tsx", "dcat-sheet (다솜님 영역)"],
            ["홈 — 사례 크게 보기", "components/r/RMethods.tsx", "rmb-lb"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["열림", "덮개", "바탕", "고정", "rgba(21, 23, 21, 0.5)"],
            ["기본", "창", "바탕 / 모서리", "--opk-color-bg-layer-default / --opk-radius-none", "#ffffff / 0"],
            ["PC", "창", "폭 / 높이", "—", "large 최대 1180 · medium 720 / 화면 86%"],
            ["폰", "창", "크기", "—", "100vw × 100svh"],
            ["기본", "머리", "안쪽 / 아래 선", "--opk-color-stroke-neutral-weak", "18 · 24 (폰 14 · 16) / 1px #e1e1e1"],
            ["기본", "영문 라벨", "글", "--opk-color-fg-brand", "12px / 600 #478419"],
            ["기본", "제목", "글", "—", "22px / 600, -0.02em"],
            ["기본", "닫기", "부품", "아이콘 버튼 line md", "40 원, 누르는 곳 44"],
            ["기본", "몸통", "안쪽", "--opk-dimension-x6", "24px (폰 16)"],
            ["기본", "바닥", "안쪽 / 위 선", "--opk-color-stroke-neutral-weak", "16 · 24 / 1px #e1e1e1"],
            ["열림", "창", "시간 / 움직임", "--opk-duration-d5", "0.25s, 24px 아래에서 올라옴"],
            ["기본", "쌓임", "z-index", "—", "덮개 90 / 창 91"],
          ]}
        />
      }
      a11y={["role=dialog, aria-modal, 제목과 이어 둠(aria-labelledby).", "열리면 닫기에 초점, 닫히면 연 버튼으로 초점이 돌아가요.", "Esc 로 닫힘. 열려 있는 동안 뒤 페이지는 스크롤되지 않아요."]}
      code={
        <>
          <Code code={`import { Button, Sheet } from "@/design-system/custom";\n\nconst [open, setOpen] = useState(false);\n<Button variant="line" onClick={() => setOpen(true)}>내 문 맞춰 보기</Button>\n<Sheet open={open} onClose={() => setOpen(false)} eyebrow="Customize" title="내 문 맞춰 보기"\n  foot={<Button href="/showroom/consult" arrow>이 구성으로 상담 신청</Button>}>…</Sheet>`} />
          <Props rows={[["open / onClose", "boolean / () => void", "", "열림 / 닫기"], ["title", "ReactNode", "", "제목 (22 / 600)"], ["eyebrow", "string", "", "영문 라벨 (선택)"], ["foot", "ReactNode", "", "바닥 행동 (선택)"], ["size", '"large" | "medium"', '"large"', "PC 폭 1180 / 720"]]} />
        </>
      }
      related={[R.ibtn, R.button, R.abar]}
    />
  );
}

/* ═════════ 아래 신청 막대 ═════════ */
export function ActionBarPage() {
  return (
    <ComponentDoc
      en="Action bar"
      title="아래 신청 막대"
      desc="폰 상세 페이지에서 스크롤해도 바닥에 붙어 있는 막대. 왼쪽은 지금 보는 것, 오른쪽은 채운 버튼 하나."
      src="OPK"
      seed="SEED 에 바닥 고정 행동 막대가 없어서"
      status={{ site: 0, plan: "도어 상세 폰(DetailBar .dbar)이 같은 모양으로 따로 그려요. 버튼 단계에서 함께 옮겨요." }}
      preview={
        <Example bg="gray" code={`<ActionBar fixed eyebrow="퍼펙트 슬라이딩 도어" title="밀크 라인" href="/showroom/consult" label="상담 신청" />`}>
          <Phone h={140}>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
              <ActionBar eyebrow="퍼펙트 슬라이딩 도어" title="밀크 라인" href="#" label="상담 신청" />
            </div>
          </Phone>
        </Example>
      }
      when={{
        use: ["폰에서 아주 긴 상세 페이지 — 어디서든 바로 신청하게", "보고 있는 것(디자인 이름)을 계속 알려 줄 때"],
        not: [
          ["PC", "쓰지 않음 — 첫 화면 · 구간 끝 버튼으로 충분"],
          ["모든 페이지 공통 문의", "떠 있는 버튼"],
          ["행동이 둘 이상", "쓰지 않음 — 하나만"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ width: 320, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "10px 14px", background: "rgba(255,255,255,.94)", borderTop: "1px solid #e1e1e1" }}>
              <Part n={1} pos="top"><span style={{ display: "flex", flexDirection: "column", fontSize: 12, color: "#555" }}>퍼펙트 슬라이딩<b style={{ fontSize: 16, fontWeight: 500, color: "#151715" }}>밀크 라인</b></span></Part>
              <Part n={2} pos="bottom"><span className="ods-btn ods-btn--fill ods-btn--medium">상담 신청</span></Part>
            </div>
          }
          parts={[
            ["지금 보는 것", "분류 14 #555 + 이름 18 / 500 검정. 길면 말줄임."],
            ["행동", "채운 버튼 48 하나 + 화살표."],
          ]}
        />
      }
      variants={{ none: "한 가지." }}
      sizes={<Sizes head={["화면", "높이", "안쪽"]} rows={[["폰", "약 69 (버튼 48 + 위아래 10)", "좌우 20, 아래는 안전 영역만큼 더"]]} />}
      states={
        <States
          cols={2}
          items={[
            { t: "숨김 — 첫 화면 버튼이 보이는 동안", node: <Phone h={160}><div style={{ padding: 14 }}><span className="ods-btn ods-btn--fill ods-btn--medium">상담 신청</span></div></Phone> },
            { t: "보임 — 첫 화면 버튼이 화면 밖으로 나가면", node: <Phone h={160}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}><MiniBar /></div></Phone> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>버튼은 다른 버튼과 같은 굵기</H3>
          <DoDont
            items={[
              { do: true, demo: <MiniBar weight={600} />, t: "16 / 600 — 사이트의 다른 채운 버튼과 같아요." },
              { do: false, demo: <MiniBar weight={400} />, t: "16 / 400 — 이 버튼만 약해 보여요(사이트 막대, 확인 필요)." },
            ]}
          />
          <H3>떠 있는 것들은 막대 위로</H3>
          <DoDont
            items={[
              { do: true, demo: <Phone h={170}><div style={{ position: "absolute", right: 12, bottom: 78 }}><span className="ods-fab ods-fab--glass ods-fab--compact" style={{ width: 40, height: 40 }}><TuneIco /></span></div><div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}><MiniBar /></div></Phone>, t: "막대가 보이면 떠 있는 버튼이 막대 위로 올라가요(html.has-dbar)." },
              { do: false, demo: <Phone h={170}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}><MiniBar /></div><div style={{ position: "absolute", right: 12, bottom: 14 }}><span className="ods-fab ods-fab--glass ods-fab--compact" style={{ width: 40, height: 40 }}><TuneIco /></span></div></Phone>, t: "같은 자리에 겹침 — 신청 버튼이 가려져요." },
            ]}
          />
          <Ul items={["폰 상세 페이지에만. 한 페이지에 하나.", "페이지 끝(쇼룸 띠 · 바닥)에서는 숨겨 바닥 링크를 가리지 않아요."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["아래 신청 막대", "떠 있는 버튼"]} rows={[["자리", "폰 화면 바닥 전체", "오른쪽 아래 20"], ["보여 주는 것", "지금 보는 것 + 신청", "행동 하나"], ["쓰는 곳", "폰 상세 페이지만", "모든 페이지"]]} />
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/action-bar.webp", cap: "도어 상세 — 아래 신청 막대 (dbar, 폰)" }} rows={[["도어 상세 (폰)", "components/gk/site/DetailBar.tsx", "dbar — html.has-dbar 로 다른 떠 있는 것을 올림"]]} />}
      tokens={
        <Spec
          rows={[
            ["기본", "막대", "바탕 / 흐림", "--opk-glass-card-bg / --opk-glass-blur", "흰 94% / 10px"],
            ["기본", "막대", "위 선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["기본", "막대", "안쪽", "—", "위아래 10 · 좌우 20 (+ 아래 안전 영역)"],
            ["기본", "분류", "글", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555, 말줄임"],
            ["기본", "이름", "글", "--opk-font-weight-medium", "18px / 500 #151715, 말줄임"],
            ["기본", "버튼", "부품", "버튼 fill large + 화살표", "48 · 16 / 600"],
            ["기본", "글 ↔ 버튼", "간격", "--opk-dimension-x3", "12px"],
            ["보임", "막대", "쌓임", "—", "z-index 60 (떠 있는 버튼 70 은 막대 위로 올라감)"],
            ["바뀜", "막대", "시간", "--opk-duration-d5", "0.25s, 아래에서 나타남"],
          ]}
        />
      }
      a11y={["숨어 있는 동안 aria-hidden, 버튼은 tabIndex -1 — 키보드로 닿지 않게.", "바닥에 붙어도 마지막 내용이 가려지지 않게 페이지 아래에 막대 높이만큼 여백."]}
      code={
        <>
          <Code code={`import { ActionBar } from "@/design-system/custom";\n\n<ActionBar fixed eyebrow={method.name} title={design.name} href="/showroom/consult" label="상담 신청" />`} />
          <Props rows={[["eyebrow", "string", "", "분류 (선택)"], ["title", "ReactNode", "", "지금 보는 것"], ["href / label", "string", "", "버튼"], ["fixed", "boolean", "false", "화면 바닥에 붙이기"]]} />
        </>
      }
      related={[R.fab, R.button, R.sheet]}
    />
  );
}

/* ═════════ 떠 있는 버튼 ═════════ */
export function FabPage() {
  return (
    <ComponentDoc
      en="Floating button"
      title="떠 있는 버튼"
      desc="화면 오른쪽 아래에 늘 떠 있는 알약 버튼. 행동(상담 신청)은 검정, 보조(내 문 맞춰 보기)는 검정 유리."
      src="OPK"
      seed="SEED 에 떠 있는 버튼(FAB) 이 없어서"
      status={{ site: 0, plan: "모든 페이지 「상담 신청」(ConsultFab .fab), 도어 상세 「내 문 맞춰 보기」(czp-fixed)가 서로 다른 모양으로 그려요. 확인 뒤 옮겨요." }}
      preview={
        <Example bg="gray" code={`<Fab label="상담 신청" href="/showroom/consult" />\n<Fab label="내 문 맞춰 보기" icon="tune" variant="glass" />`}>
          <Fab label="상담 신청" href="#" />
          <Fab label="내 문 맞춰 보기" icon="tune" variant="glass" />
        </Example>
      }
      when={{
        use: ["어느 페이지에서든 바로 하게 할 행동 하나 — 상담 신청(파트너 쪽은 문의)", "긴 상세 페이지의 보조 도구 — 내 문 맞춰 보기"],
        not: [
          ["폰 상세 페이지 바닥 신청", "아래 신청 막대 (함께 쓰면 막대 위로)"],
          ["구간 안 행동", "버튼"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <Part n={1} pos="left" className="ods-fab ods-fab--solid">
              <Part n={2} pos="top">
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ display: "block" }}><path d="M4 5.5h12v8H9l-3 2.5v-2.5H4z" /></svg>
              </Part>
              <Part n={3} pos="right">상담 신청</Part>
            </Part>
          }
          parts={[
            ["알약", "48, 왼쪽 16 · 오른쪽 20(아이콘 쪽이 가벼워 보여 시각 보정)."],
            ["아이콘", "18, 선 1.5. 글과 8."],
            ["글", "16 / 600 (폰 14)."],
          ]}
        />
      }
      variants={
        <States
          items={[
            { t: "solid — 행동", node: <Fab label="상담 신청" href="#" /> },
            { t: "glass — 보조", node: <Fab label="내 문 맞춰 보기" icon="tune" variant="glass" /> },
            { t: "compact — 폰 보조 (44 원)", node: <Fab label="내 문 맞춰 보기" icon="tune" variant="glass" compact /> },
          ]}
        />
      }
      sizes={<Sizes head={["", "높이", "글", "자리"]} rows={[["기본", "48", "16 / 600 (폰 14)", "오른쪽 20 · 아래 20 (+ 안전 영역)"], ["compact", "44 원", "글 숨김 (이름은 화면 읽기)", "같은 자리, 다른 떠 있는 것 위"]]} />}
      states={
        <>
          <States
            items={[
              { t: "solid 기본", node: <FabS /> },
              { t: "solid 올림 (#000)", node: <FabS state="hover" /> },
              { t: "solid 키보드 초점", node: <FabS state="focus" /> },
            ]}
          />
          <States
            items={[
              { t: "glass 기본 (검정 82%)", node: <FabS v="glass" glass /> },
              { t: "glass 올림 (92%)", node: <FabS v="glass" glass state="hover" /> },
              { t: "compact — 폰 보조 44 원", node: <span className="ods-fab ods-fab--glass ods-fab--compact"><TuneIco /><span className="ods-fab__t">내 문 맞춰 보기</span></span> },
            ]}
          />
        </>
      }
      guidelines={
        <>
          <H3>다른 버튼과 같은 높이 · 글</H3>
          <DoDont
            items={[
              { do: true, demo: <FabS />, t: "48 / 16 · 600 — 다른 버튼과 같은 높이와 글." },
              { do: false, demo: <span className="ods-fab ods-fab--solid" style={{ fontSize: 15, fontWeight: 400 }}><FabIco />상담 신청</span>, t: "15 / 400 — 버튼 글 기준(16 / 600)에서 벗어나 약해 보여요(사이트, 확인 필요)." },
            ]}
          />
          <H3>둘이면 세로로, 행동이 아래</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "grid", justifyItems: "end", gap: 10 }}><FabS v="glass" glass /><FabS /></span>, t: "보조(glass) 위, 행동(solid) 아래 — 엄지에 가까운 곳이 행동." },
              { do: false, demo: <span style={{ display: "flex", gap: 8 }}><FabS /><FabS v="glass" glass /></span>, t: "가로로 나란히 — 폰에서 본문을 넓게 가려요." },
            ]}
          />
          <Ul items={["한 화면에 solid 는 하나. 보조(glass)는 상세 페이지에서 하나까지.", "사진 · 영상 위에서도 같은 모양(검정이라 어디서든 보임).", "폰에서 보조는 44 원(compact), 이름은 화면 읽기로."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["떠 있는 버튼", "아래 신청 막대", "버튼"]} rows={[["자리", "오른쪽 아래, 늘 보임", "폰 바닥, 스크롤 뒤 보임", "구간 안"], ["개수", "행동 하나 (+ 보조 하나)", "하나", "자리마다 하나"]]} />
          <Ask>사이트 「상담 신청」은 15 / 400, 「내 문 맞춰 보기」는 46 · 16 / 600(폰 44 원)이에요. 두 버튼을 48 · 16 / 600 하나로 맞추는 걸 제안해요(검토지 항목).</Ask>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/fab.webp", cap: "모든 페이지 — 상담 신청 (fab, PC)" }}
          rows={[
            ["모든 페이지 — 상담 신청 / 문의", "components/site/ConsultFab.tsx", "fab, fab-main — 48 · 15 / 400, 누르면 메뉴(자료실 · 신청)"],
            ["도어 상세 — 내 문 맞춰 보기", "components/gk/site/CustomizePanel.tsx", "czp-fixed — 46 유리 82%, 폰 44 원"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "알약", "높이 / 모서리", "--opk-size-button / --opk-radius-full", "48px / 9999px"],
            ["기본", "알약", "안쪽", "—", "왼 16 · 오 20 (아이콘 쪽 시각 보정)"],
            ["solid", "알약", "바탕", "--opk-color-bg-neutral-solid", "#151715"],
            ["solid 올림", "알약", "바탕", "--opk-color-bg-neutral-solid-pressed", "#000000"],
            ["glass", "알약", "바탕 / 흐림 / 선", "고정 / --opk-glass-blur / --opk-glass-line", "rgba(21, 23, 21, 0.82) / 10px / 흰 14%"],
            ["glass 올림", "알약", "바탕", "고정", "rgba(21, 23, 21, 0.92)"],
            ["기본", "아이콘", "크기 / 선", "—", "18 / 1.5, 글과 8"],
            ["기본", "글", "크기 / 굵기 / 색", "--opk-text-body / --opk-font-weight-semibold", "16px (폰 14) / 600 / #ffffff"],
            ["기본", "자리", "오른쪽 / 아래", "—", "20px / 20px (+ 안전 영역)"],
            ["compact", "원", "크기", "--opk-size-tap", "44px"],
            ["초점", "알약", "테두리", "--opk-color-stroke-neutral-contrast", "2px, 바깥 3px"],
            ["기본", "쌓임", "z-index", "—", "70 (아래 막대 60 위)"],
          ]}
        />
      }
      a11y={["compact 는 글이 숨어도 이름은 화면 읽기에 남아요(aria-label).", "떠 있는 버튼이 본문 마지막 줄을 가리지 않게 페이지 아래 여백."]}
      code={
        <>
          <Code code={`import { Fab } from "@/design-system/custom";\n\n<Fab fixed label="상담 신청" href="/showroom/consult" />\n<Fab label="내 문 맞춰 보기" icon="tune" variant="glass" compact={isPhone} />`} />
          <Props rows={[["label", "string", "", "글 (compact 면 이름만)"], ["icon", '"chat" | "tune"', '"chat"', "아이콘"], ["variant", '"solid" | "glass"', '"solid"', "행동 / 보조"], ["href", "string", "", "링크"], ["fixed", "boolean", "false", "오른쪽 아래 20 에 붙이기"], ["compact", "boolean", "false", "44 원, 아이콘만"]]} />
        </>
      }
      related={[R.abar, R.button, R.sheet]}
    />
  );
}

/* ═════════ 슬라이드 점 ═════════ */
export function SlideDotsPage() {
  return (
    <ComponentDoc
      en="Slide dots"
      title="슬라이드 점"
      desc="넘기는 사진 · 화면이 몇 개이고 지금 몇 번째인지 보여 주는 짧은 막대. 지금은 길게(24), 나머지는 짧게(4). 눌러서 바로 옮겨요."
      src="OPK"
      seed="SEED 에 사진 넘기기 표시가 없어서"
      status={{ site: 0, plan: "홈 첫 화면(ts-dots, 세로)이 따로 그려요. 누르는 곳 44 확인 뒤 옮겨요." }}
      preview={
        <Example pad={false} code={`<SlideDots count={4} current={k} onSelect={setK} labels={["OPK 영상", "첫 화면", "쇼룸", "엔터프라이즈"]} />`}>
          <Photo>
            <DotsDemo />
          </Photo>
        </Example>
      }
      when={{
        use: ["저절로 넘어가거나 밀어서 넘기는 사진 · 화면 묶음(3 ~ 6개)"],
        not: [
          ["쪽이 많은 목록", "페이지네이션"],
          ["이름이 있는 묶음 고르기", "탭"],
          ["이전 / 다음만", "아이콘 버튼"],
        ],
      }}
      anatomy={
        <Anatomy
          bg="photo"
          figure={
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Part n={1} pos="top"><span style={{ display: "block", width: 24, height: 2, background: "#fff" }} /></Part>
              <Part n={2} pos="bottom"><span style={{ display: "block", width: 4, height: 2, background: "rgba(255,255,255,.55)" }} /></Part>
              <span style={{ display: "block", width: 4, height: 2, background: "rgba(255,255,255,.55)" }} />
            </div>
          }
          parts={[
            ["지금", "24 × 2 흰(흰 바탕 위는 검정)."],
            ["나머지", "4 × 2 흰 55%(흰 바탕 위는 검정 30%). 누르는 곳은 44."],
          ]}
        />
      }
      variants={
        <States
          items={[
            { t: "light — 사진 위", node: <Photo h={110}><DotsDemo /></Photo> },
            { t: "dark — 흰 바탕", node: <DotsDemo tone="dark" /> },
            { t: "vertical — 첫 화면 오른쪽", node: <Photo h={130}><span style={{ position: "absolute", right: 24, top: 30 }}><DotsDemo orientation="vertical" /></span></Photo> },
          ]}
        />
      }
      sizes={<Sizes head={["방향", "지금", "나머지", "사이"]} rows={[["가로", "24 × 2", "4 × 2", "10"], ["세로", "2 × 24", "2 × 4", "6"]]} />}
      states={
        <States
          items={[
            { t: "첫 번째", node: <Photo h={90}><Dots cur={0} /></Photo> },
            { t: "세 번째 (길이 · 색이 옮겨감)", node: <Photo h={90}><Dots cur={2} /></Photo> },
            { t: "키보드 초점", node: <Photo h={90}><Dots cur={1} state="focus" /></Photo> },
            { t: "흰 바탕 (dark)", node: <Dots cur={1} tone="dark" /> },
          ]}
        />
      }
      guidelines={
        <>
          <H3>6개까지만 점으로</H3>
          <DoDont
            items={[
              { do: true, demo: <Photo h={90}><Dots cur={1} n={4} /></Photo>, t: "3 ~ 6개 — 몇 장인지 점만 봐도 알아요." },
              { do: false, demo: <Photo h={90}><Dots cur={3} n={12} /></Photo>, t: "12개 — 셀 수 없어요. 6개가 넘으면 「2 / 8」 숫자로." },
            ]}
          />
          <H3>바탕에 맞는 색</H3>
          <DoDont
            items={[
              { do: true, demo: <Dots cur={1} tone="dark" />, t: "흰 바탕은 dark(검정)." },
              { do: false, demo: <span style={{ display: "inline-flex", padding: 10, background: "#fff" }}><Dots cur={1} /></span>, t: "흰 바탕에 light(흰) — 보이지 않아요." },
            ]}
          />
          <Ul items={["사진 아래 가운데(가로) 또는 첫 화면 오른쪽 가운데(세로).", "저절로 넘어가면 멈출 수 있게 — 사진에 올리거나 초점이 가면 멈춤.", "누르는 곳은 보이는 크기와 상관없이 44."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["슬라이드 점", "페이지네이션", "탭"]} rows={[["보여 주는 것", "몇 번째 사진인지", "몇 번째 쪽인지", "어떤 묶음인지 (이름)"], ["개수", "3 ~ 6", "많음 (줄임)", "2 ~ 6"]]} />
          <Ask>사이트 첫 화면 점은 누르는 곳이 32 × 32 예요. 이 문서는 44 로 정했어요(검토지 항목, 보이는 크기는 같음).</Ask>
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/slide-dots.webp", cap: "홈 첫 화면 오른쪽 — 세로 점 (ts-dots, PC, 영상 불러오기 전 회색 바탕)" }} rows={[["홈 첫 화면", "components/r/TopSlides.tsx", "ts-dots — 세로, 지금 2 × 24 흰, 나머지 2 × 4 흰 55%"]]} />}
      tokens={
        <Spec
          rows={[
            ["지금", "점", "크기", "—", "가로 24 × 2 / 세로 2 × 24"],
            ["나머지", "점", "크기", "—", "가로 4 × 2 / 세로 2 × 4"],
            ["light 지금", "점", "색", "고정 흰", "#ffffff"],
            ["light 나머지", "점", "색", "고정", "흰 55%"],
            ["dark 지금", "점", "색", "--opk-color-fg-neutral", "#151715"],
            ["dark 나머지", "점", "색", "고정", "검정 30%"],
            ["기본", "점 사이", "간격", "—", "가로 10 / 세로 6"],
            ["기본", "점", "누르는 곳", "--opk-size-tap", "44px"],
            ["바뀜", "점", "시간", "--opk-duration-d5", "0.25s (길이 · 색)"],
            ["초점", "점", "테두리", "—", "2px, 바깥 4px (light 흰 / dark 검정)"],
          ]}
        />
      }
      a11y={["묶음 이름(aria-label)과 점마다 이름(「쇼룸」 또는 「3번째」).", "지금 점은 aria-current.", "저절로 넘어가는 화면은 움직임 줄이기 설정이면 멈춰 있어요."]}
      code={
        <>
          <Code code={`import { SlideDots } from "@/design-system/custom";\n\n<SlideDots count={slides.length} current={k} onSelect={setK} labels={slides.map((s) => s.name)} />\n<SlideDots orientation="vertical" … />  // 첫 화면 오른쪽`} />
          <Props rows={[["count / current", "number", "", "모두 / 지금"], ["onSelect", "(i: number) => void", "", "누르면 옮기기"], ["labels", "string[]", "", "점마다 이름"], ["orientation", '"horizontal" | "vertical"', '"horizontal"', "방향"], ["tone", '"light" | "dark"', '"light"', "사진 위 / 흰 바탕"]]} />
        </>
      }
      related={[R.ibtn, R.tabs, { href: "/ds/components/pagination", t: "페이지네이션", d: "쪽 넘기기" }]}
    />
  );
}

/* ═════════ 표 ═════════ */
const TABLE_DEMO = {
  head: ["항목", "문 브랜드", "문 제작 공장", "건설 / 설계"],
  rows: [
    ["공급 형태", "OPK 시스템 규격 공급", "골조 / 하드웨어 규격 공급", "현장별 시스템 구성 공급"],
    ["최소 주문", "1세트 = 문 1짝", "협의", "현장 단위"],
    ["가격 기준", "계약 때 공급가표", "물량별", "현장별 견적"],
  ],
};
export function TablePage() {
  return (
    <ComponentDoc
      en="Table"
      title="표"
      desc="여러 항목을 같은 기준으로 비교하는 표. 바깥 테두리 · 세로 선 없이, 머리는 회색 칸, 줄마다 옅은 선 하나. 폰은 줄마다 카드로 쌓거나 첫 칸을 고정해 옆으로 밀어요."
      src="OPK"
      seed="SEED 에 표 부품이 없어서"
      status={{ site: 0, plan: "파트너 비교(pp-cmp), 시스템 규격(sy-ct), 엔터프라이즈(ct · st)가 서로 다른 모양으로 그려요. 머리 모양 확인 뒤 옮겨요." }}
      preview={
        <Example center={false} code={`<DataTable head={["항목", "문 브랜드", …]} rows={[["공급 형태", "OPK 시스템 규격 공급", …]]} />`}>
          <DataTable head={TABLE_DEMO.head} rows={TABLE_DEMO.rows} />
        </Example>
      }
      when={{
        use: ["같은 기준으로 3개 이상을 견줄 때 — 파트너 유형, 시스템 규격", "숫자 · 규격을 줄과 칸으로 찾아볼 때"],
        not: [
          ["항목 이름 : 값 한 묶음", "정보 줄"],
          ["장점 나열", "체크 목록"],
          ["두 가지 비교(전 / 후)", "두 칸 글 또는 표 (엔터프라이즈 「쓰기 전과 후」 결)"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <span style={{ display: "block", width: 300, fontSize: 12 }}>
              <Part n={1} pos="left" as="div"><span style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", padding: "9px 10px", background: "#f5f5f5", color: "#555", fontWeight: 600 }}><span>항목</span><span>문 브랜드</span><span>공장</span></span></Part>
              <span style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", alignItems: "center", padding: "9px 10px", borderBottom: "1px solid #e1e1e1" }}>
                <Part n={2} pos="left"><b style={{ fontWeight: 500 }}>공급</b></Part>
                <Part n={3} pos="top"><span style={{ color: "#555" }}>시스템 규격</span></Part>
                <span style={{ color: "#555", background: "#eef5e7", margin: "-9px 0", padding: "9px 4px" }}>골조 규격</span>
              </span>
              <Part n={4} pos="left" as="div"><span style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", padding: "9px 10px", borderBottom: "1px solid #e1e1e1" }}><b style={{ fontWeight: 500 }}>최소 주문</b><span style={{ color: "#555" }}>1세트</span><span style={{ color: "#555", background: "#eef5e7", margin: "-9px 0", padding: "9px 4px" }}>협의</span></span></Part>
              <Part n={5} pos="right"><small style={{ display: "block", marginTop: 6, color: "#478419" }}>강조 열</small></Part>
            </span>
          }
          parts={[
            ["머리", "회색 칸 #f5f5f5, 13 / 600 #555. 줄 바꿈 없이."],
            ["첫 칸 (줄 이름)", "14 / 500 검정. 줄 머리(th scope=row)."],
            ["칸", "14 / 400 #555, 위아래 14 · 좌우 16, 위 맞춤."],
            ["줄 선", "아래 옅은 선 1px. 세로 선 · 바깥 테두리 없음."],
            ["강조 열 (선택)", "연초록 칸 — 권하는 열 하나만."],
          ]}
        />
      }
      variants={
        <>
          <P>폰에서 어떻게 보일지만 두 가지예요.</P>
          <Table head={["mobile", "폰 모양", "쓰는 곳"]} rows={[["stack (기본)", "줄마다 카드, 칸 이름 : 값", "칸이 4개 넘거나 글이 긴 표"], ["scroll", "첫 칸 고정 + 옆으로 밀기", "숫자 비교처럼 칸끼리 견줘야 하는 표"]]} />
          <Example center={false} code={`<DataTable highlight={1} head={…} rows={…} />`}>
            <DataTable head={TABLE_DEMO.head} rows={TABLE_DEMO.rows} highlight={1} />
          </Example>
        </>
      }
      sizes={{ none: "글 14 한 가지. 폭은 놓인 칸을 채워요." }}
      states={{ none: "누를 수 없는 표라 상태가 없어요. 줄을 눌러 이동해야 하면 표가 아니라 목록 · 카드로." }}
      guidelines={
        <>
          <H3>머리는 조용하게, 세로 선 없이</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 260, zoom: 0.85 }}><DataTable head={["항목", "브랜드", "공장"]} rows={[["공급", "시스템 규격", "골조 규격"]]} /></span>, t: "머리 13 / 600 #555 회색 칸, 줄마다 옅은 선 하나." },
              { do: false, demo: <table style={{ width: 230, borderCollapse: "collapse", fontSize: 12 }}><thead><tr>{["항목", "브랜드", "공장"].map((h) => <th key={h} style={{ border: "1px solid #151715", padding: 6, fontWeight: 700, textAlign: "left" }}>{h}</th>)}</tr></thead><tbody><tr>{["공급", "시스템 규격", "골조 규격"].map((h) => <td key={h} style={{ border: "1px solid #151715", padding: 6 }}>{h}</td>)}</tr></tbody></table>, t: "머리 700 + 바깥 테두리 · 세로 선 — 표가 내용보다 시끄러워요(파트너 표 머리 700, 확인 필요)." },
            ]}
          />
          <H3>강조는 열 하나만</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 260, zoom: 0.85 }}><DataTable highlight={1} head={["항목", "OPK", "다른 곳"]} rows={[["보증", "5년", "1년"]]} /></span>, t: "권하는 열 하나만 연초록 — 어디를 봐야 할지 분명해요." },
              { do: false, demo: <span style={{ display: "flex", width: 230, fontSize: 12 }}>{["#eef5e7", "#fdf0f0", "#eef2fb"].map((c, i) => <span key={c} style={{ flex: 1, padding: 8, background: c }}>{["5년", "1년", "2년"][i]}</span>)}</span>, t: "열마다 다른 색 — 무엇이 좋다는 건지 사라져요." },
            ]}
          />
          <Ul items={["CLAUDE.md 표 규칙 — 바깥 테두리 · 세로 선 · 굵은 구분선 없이, 칠한 칸 또는 옅은 선 하나만.", "같은 값이 반복되면 「같음」 대신 값을 그대로 — 칸만 읽어도 알게.", "체크는 진초록 체크 16(체크 목록)."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["표", "정보 줄", "체크 목록"]} rows={[["보여 주는 것", "여러 개를 같은 기준으로", "한 가지의 항목들", "장점 나열"], ["폰", "카드형 / 첫 칸 고정", "그대로 (이름 칸 96)", "그대로"]]} />
          <Ask>파트너 비교 표(pp-cmp) 머리는 14 / 700 검정, 흰 바탕이에요. 시스템 표(sy-ct)처럼 회색 칸 13 / 600 으로 맞추는 걸 제안해요(검토지 항목).</Ask>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/table.webp", cap: "시스템 & 하드웨어 — 규격 표 (sy-ct, PC)" }}
          rows={[
            ["시스템 & 하드웨어 — 규격", "components/gk/site/SystemPlus.tsx", "sy-ct — 기준과 같음, 폰 카드형"],
            ["파트너 — 조건 비교", "components/gk/site/PartnerPlus.tsx", "pp-cmp — 머리 14 / 700 (다름), 폰 첫 칸 고정"],
            ["엔터프라이즈", "components/gk/site/EntSections.tsx", "ct, st"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "머리", "바탕", "--opk-color-bg-neutral-weak", "#f5f5f5"],
            ["기본", "머리", "글", "--opk-color-fg-neutral-muted / --opk-font-weight-semibold", "13px / 600 #555, 줄 바꿈 없음"],
            ["기본", "첫 칸", "글", "--opk-color-fg-neutral / --opk-font-weight-medium", "14px / 500 #151715"],
            ["기본", "칸", "글", "--opk-text-sub / --opk-color-fg-neutral-muted", "14px / #555555, 줄높이 1.6"],
            ["기본", "칸", "안쪽", "—", "위아래 14 · 좌우 16"],
            ["기본", "줄", "아래 선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["강조", "열", "바탕 / 머리 글", "--opk-color-bg-brand-weak / --opk-color-fg-brand", "#eef5e7 / #478419"],
            ["폰 stack", "줄", "모양", "—", "카드 — 칸 이름 12 / 600 #555 : 값, 이름 칸 96"],
            ["폰 scroll", "첫 칸", "고정", "—", "왼쪽 고정, 최소 104, 오른쪽 옅은 선"],
          ]}
        />
      }
      a11y={["진짜 table — 머리 th scope=col, 줄 이름 th scope=row.", "폰 카드형에서도 칸마다 칸 이름이 함께 보여요(data-k).", "무엇을 비교하는 표인지 caption 또는 바로 위 제목."]}
      code={
        <>
          <Code code={`import { DataTable } from "@/design-system/custom";\n\n<DataTable caption="파트너 유형별 조건" mobile="scroll" highlight={1}\n  head={["항목", "문 브랜드", "문 제작 공장"]}\n  rows={[["공급 형태", "OPK 시스템 규격 공급", "골조 규격 공급"]]} />`} />
          <Props rows={[["head", "string[]", "", "머리 (첫 칸은 줄 이름 칸)"], ["rows", "ReactNode[][]", "", "줄 — 첫 값은 줄 이름"], ["mobile", '"stack" | "scroll"', '"stack"', "폰 모양"], ["highlight", "number", "", "강조할 열 번호 (선택)"], ["caption", "string", "", "표 이름 (선택)"]]} />
        </>
      }
      related={[R.info, R.check, R.steps]}
    />
  );
}

/* ═════════ 단계 표시 ═════════ */
export function StepsPage() {
  const items = [
    { t: "어떻게 상담할까요?", d: "전화, 집 방문, 쇼룸 중에서 골라요." },
    { t: "언제가 편하세요?", d: "희망 날짜와 시간대를 골라요." },
    { t: "어떤 문을 생각하세요?", d: "문을 달 공간과 방식을 골라요." },
  ];
  return (
    <ComponentDoc
      en="Steps"
      title="단계 표시"
      desc="순서가 있는 과정을 번호와 함께 보여 주는 목록. 진초록 번호 01 → 제목 → 설명. 첫 화면처럼 짧게 나열할 때는 왼쪽 초록 선."
      src="OPK"
      seed="SEED 에 순서 목록 부품이 없어서"
      status={{ site: 0, plan: "상담 신청서(ct-step), 관리 첫 화면(sv-hero-steps), 과정 구간(sp-steps, msx-steps)이 따로 그려요. 신청서부터 옮겨요." }}
      preview={
        <Example center={false} code={`<Steps items={[{ t: "어떻게 상담할까요?", d: "전화, 집 방문, 쇼룸 중에서 골라요." }, …]} />`}>
          <Steps items={items} label="상담 신청 순서" />
        </Example>
      }
      when={{
        use: ["순서대로 하는 과정 — 신청서 단계, 실측 → 시공 → A/S", "첫 화면에서 서비스 약속 3가지를 짧게(bar)"],
        not: [
          ["순서가 없는 장점", "체크 목록"],
          ["사진이 큰 과정 이야기", "구간마다 사진 + 구간 머리"],
          ["지금 어느 단계인지 진행 막대", "쓰지 않음 — 신청서는 한 페이지"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ display: "grid", gridTemplateColumns: "32px 1fr", gap: 12, width: 300 }}>
              <Part n={1} pos="left"><span style={{ fontSize: 14, fontWeight: 600, color: "#478419" }}>01</span></Part>
              <div>
                <Part n={2} pos="right"><b style={{ fontSize: 18, fontWeight: 600 }}>어떻게 상담할까요?</b></Part>
                <Part n={3} pos="bottom"><span style={{ display: "block", marginTop: 6, fontSize: 15, color: "#555" }}>전화, 집 방문, 쇼룸 중에서</span></Part>
              </div>
            </div>
          }
          parts={[
            ["번호", "01 형식, 14 / 600 진초록. 32 칸. 화면 읽기는 목록 순서로(번호는 숨김)."],
            ["제목", "18 / 600 검정."],
            ["설명 (선택)", "16 / 400 #555, 제목과 6."],
          ]}
        />
      }
      variants={
        <States
          items={[
            { t: "number — 신청서, 과정", node: <div style={{ width: 280 }}><Steps items={items.slice(0, 2)} /></div> },
            { t: "bar — 첫 화면 약속", node: <div style={{ width: 280 }}><Steps variant="bar" items={[{ t: "가격은 1분 만에", d: "로그인 없이 바로" }, { t: "진행은 알림으로", d: "실측, 견적, 시공" }]} /></div> },
          ]}
        />
      }
      sizes={{ none: "한 크기. 번호 14 는 PC · 폰 같아요." }}
      states={{ none: "누를 수 없는 목록이라 상태가 없어요." }}
      guidelines={
        <>
          <H3>번호는 두 자리만</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 240, zoom: 0.85 }}><Steps items={[{ t: "어떻게 상담할까요?" }, { t: "언제가 편하세요?" }]} /></span>, t: "01, 02 — 진초록 14 / 600. 말을 붙이지 않아요." },
              { do: false, demo: <span style={{ display: "grid", gap: 10, width: 240, fontSize: 14 }}><span><b style={{ color: "#478419", marginRight: 8 }}>STEP 1.</b>어떻게 상담할까요?</span><span><b style={{ color: "#478419", marginRight: 8 }}>STEP 2.</b>언제가 편하세요?</span></span>, t: "「STEP 1」 「1단계」 — 번호보다 말이 먼저 읽혀요." },
            ]}
          />
          <H3>단계 사이는 단계 안보다 넓게</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 240, zoom: 0.85 }}><Steps items={[{ t: "실측 예약", d: "희망 날짜를 골라요." }, { t: "진행 확인", d: "알림으로 받아요." }]} /></span>, t: "제목 ↔ 설명 6 / 단계 ↔ 단계 24 — 단계가 한 덩어리씩 읽혀요." },
              { do: false, demo: <span style={{ display: "grid", gap: 6, width: 240, fontSize: 14 }}><b>01 실측 예약</b><span style={{ color: "#555" }}>희망 날짜를 골라요.</span><b>02 진행 확인</b><span style={{ color: "#555" }}>알림으로 받아요.</span></span>, t: "모든 줄이 같은 간격 — 어느 설명이 어느 단계인지 헷갈려요." },
            ]}
          />
          <Ul items={["신청서 단계는 제목 ↔ 내용 24 / 단계 ↔ 단계 96(CLAUDE.md 신청서 규칙), 내용은 제목 글줄에 맞춤.", "첫 화면 서비스 약속처럼 순서가 약하면 bar(초록 선)."]} />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["단계 표시", "체크 목록", "정보 줄"]} rows={[["순서", "있음", "없음", "없음"], ["앞 표시", "01 진초록", "진초록 체크", "이름 칸"]]} />
          <Ask>신청서 번호는 지금 PC 22 / 400, 폰 14 / 600 으로 화면마다 달라요. 14 / 600 하나로 맞추는 걸 제안해요(검토지 항목).</Ask>
        </>
      }
      usage={
        <Usage
          shot={{ src: "/media/ds/site/steps.webp", cap: "상담 신청서 — 단계 번호 01 (ct-step, PC, 22 / 400)" }}
          rows={[
            ["상담 신청서", "components/site/ConsultForm.tsx", "ct-step, ct-idx — PC 22 / 400, 폰 14 / 600 (다름)"],
            ["관리 첫 화면", "components/b/CareService.tsx", "sv-hero-steps — 왼쪽 초록 선 2px (bar 와 같음)"],
            ["과정 구간", "components/c/SmoothProcess.tsx, gk/site/EntSections.tsx", "sp-steps, msx-steps"],
          ]}
        />
      }
      tokens={
        <Spec
          rows={[
            ["기본", "번호", "글", "--opk-text-sub / --opk-color-fg-brand", "14px / 600 #478419, 숫자 폭 고정"],
            ["기본", "번호", "칸", "—", "32 (번호 ↔ 제목 12)"],
            ["기본", "제목", "글", "—", "18px / 600 #151715, 줄높이 1.4"],
            ["기본", "제목 → 설명", "간격", "—", "6px"],
            ["기본", "설명", "글", "--opk-text-body / --opk-color-fg-neutral-muted", "16px / #555555, 줄높이 1.65"],
            ["number", "단계 사이", "간격", "--opk-dimension-x6", "24px"],
            ["bar", "선", "바탕 / 굵기", "--opk-color-palette-green-500", "#6eb92b / 2px"],
            ["bar", "글", "왼쪽 안쪽", "—", "22px"],
            ["bar", "단계 사이", "간격", "--opk-dimension-x5", "20px"],
          ]}
        />
      }
      a11y={["ol 로 — 화면 읽기가 「목록 3개 중 1」로 순서를 알려요. 보이는 번호는 aria-hidden.", "목록 이름(aria-label)으로 무슨 순서인지."]}
      code={
        <>
          <Code code={`import { Steps } from "@/design-system/custom";\n\n<Steps label="상담 신청 순서" items={[{ t: "어떻게 상담할까요?", d: "전화, 집 방문, 쇼룸 중에서 골라요." }]} />\n<Steps variant="bar" items={[{ t: "가격은 1분 만에", d: "로그인 없이 바로" }]} />`} />
          <Props rows={[["items", "{ t: ReactNode; d?: ReactNode }[]", "", "단계"], ["variant", '"number" | "bar"', '"number"', "번호 / 초록 선"], ["label", "string", "", "목록 이름"]]} />
        </>
      }
      related={[R.check, R.table, R.info]}
    />
  );
}

/* ═════════ 정보 줄 ═════════ */
export function InfoRowsPage() {
  const rows = [
    { k: "어울리는 공간", v: "거실 / 현관 / 드레스룸" },
    { k: "고르는 것", v: "프레임 색, 유리, 손잡이, 간살" },
    { k: "설치 기간", v: "실측 뒤 약 2주" },
  ];
  return (
    <ComponentDoc
      en="Info rows"
      title="정보 줄"
      desc="한 가지를 설명하는 「항목 이름 : 값」 묶음. 위 진한 선, 줄마다 옅은 선, 왼쪽 이름 칸 120."
      src="OPK"
      seed="SEED 에 설명 목록(dl) 부품이 없어서"
      status={{ site: 0, plan: "도어 상세 「한눈에 보기」(MethodIntro, px-box dl)가 같은 모양으로 따로 그려요. 카드와 함께 옮겨요." }}
      preview={
        <Example center={false} code={`<InfoRows title="한눈에 보기" rows={[{ k: "어울리는 공간", v: "거실 / 현관 / 드레스룸" }, …]} />`}>
          <div style={{ width: "100%", maxWidth: 560 }}>
            <InfoRows title="한눈에 보기" rows={rows} />
          </div>
        </Example>
      }
      when={{
        use: ["한 가지(문 방식, 디자인)를 몇 가지 항목으로 요약할 때", "시트 · 카드 안 고른 내용 확인"],
        not: [
          ["여러 개를 같은 기준으로 견줌", "표"],
          ["질문과 답(접어 둠)", "자주 묻는 질문"],
          ["장점 나열", "체크 목록"],
        ],
      }}
      anatomy={
        <Anatomy
          figure={
            <div style={{ width: 300, borderTop: "1px solid #151715" }}>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 12, padding: "12px 0", borderBottom: "1px solid #e1e1e1", fontSize: 14 }}>
                <Part n={1} pos="left"><b style={{ fontWeight: 500 }}>설치 기간</b></Part>
                <Part n={2} pos="right"><span style={{ color: "#555" }}>약 2주</span></Part>
              </div>
            </div>
          }
          parts={[
            ["이름", "18 / 500 검정(폰 16), 120 칸(폰 96)."],
            ["값", "18 / 400 #555(폰 16). 이름과 16."],
          ]}
        />
      }
      variants={{ none: "한 가지. 제목(22 / 600)은 있으면 위에." }}
      sizes={<Sizes head={["화면", "이름 칸", "글", "줄 위아래"]} rows={[["PC", "120", "18", "16"], ["폰", "96", "16", "14"]]} />}
      states={{ none: "누를 수 없는 정보라 상태가 없어요. 사이트 「한눈에 보기」는 details 로 감싸여 있지만 늘 열려 있고 + 도 숨겨져 있어서 펼침 상자가 아니에요." }}
      guidelines={
        <>
          <H3>3 ~ 6줄, 사실만</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 260, zoom: 0.8 }}><InfoRows rows={[{ k: "설치 기간", v: "실측 뒤 약 2주" }, { k: "보증", v: "부품 5년" }]} /></span>, t: "이름은 짧은 명사, 값은 사실만." },
              { do: false, demo: <span style={{ display: "block", width: 260, zoom: 0.8 }}><InfoRows rows={[{ k: "설치는 얼마나 걸리나요", v: "보통은 실측을 마친 뒤 대략 2주 정도면 충분히 가능해요" }]} /></span>, t: "이름이 질문, 값이 긴 문장 — 자주 묻는 질문이 할 일이에요." },
            ]}
          />
          <H3>값 여럿은 「 / 」로</H3>
          <DoDont
            items={[
              { do: true, demo: <span style={{ display: "block", width: 260, zoom: 0.8 }}><InfoRows rows={[{ k: "어울리는 공간", v: "거실 / 현관 / 드레스룸" }]} /></span>, t: "빗금 — 사이트 문구 규칙과 같아요." },
              { do: false, demo: <span style={{ display: "block", width: 260, zoom: 0.8 }}><InfoRows rows={[{ k: "어울리는 공간", v: "거실 · 현관 · 드레스룸" }]} /></span>, t: "가운뎃점 — 화면 문구에 쓰지 않아요(copy-lint AI-01)." },
            ]}
          />
          <H3>비슷한 부품과 비교</H3>
          <Compare head={["정보 줄", "표", "자주 묻는 질문"]} rows={[["한 번에", "한 가지의 항목들", "여러 개를 같은 기준으로", "질문과 답"], ["보임", "늘", "늘", "눌러서 열기"]]} />
        </>
      }
      usage={<Usage
          shot={{ src: "/media/ds/site/info-rows.webp", cap: "도어 상세 — 한눈에 보기 (px-box, PC)" }} rows={[["도어 상세 — 한눈에 보기", "components/gk/site/MethodStory.tsx (SubBox rows)", "sbx-box px-box dl — 18 / 500 / 18 #555, 이름 120"]]} note={<Note>사이트에서 접었다 펴는 상자(SubBox)를 쓰는 곳은 이것 하나뿐이고, 늘 열려 있어요. 번호 질문을 쓰던 엔터프라이즈 EntFaq / 방식 안내 MethodFaq 는 쓰이지 않아 11-26 지웠어요(다시 쓰면 FaqItem 으로).</Note>} />}
      tokens={
        <Spec
          rows={[
            ["기본", "목록 위", "선", "--opk-color-stroke-neutral-contrast", "1px #151715"],
            ["기본", "줄 사이", "선", "--opk-color-stroke-neutral-weak", "1px #e1e1e1"],
            ["PC", "이름", "글 / 칸", "--opk-font-weight-medium", "18px 500 #151715 / 120px"],
            ["PC", "값", "글", "--opk-color-fg-neutral-muted", "18px #555555, 줄높이 1.6"],
            ["폰", "이름 · 값", "글 / 이름 칸", "--opk-text-body", "16px / 96px"],
            ["기본", "이름 ↔ 값", "간격", "--opk-dimension-x4", "16px (폰 12)"],
            ["기본", "줄", "위아래", "--opk-dimension-x4", "16px (폰 14)"],
            ["기본", "제목 (선택)", "글 / 아래", "—", "22px / 600, 목록과 12"],
          ]}
        />
      }
      a11y={["dl / dt / dd — 화면 읽기가 이름과 값을 짝으로 읽어요."]}
      code={
        <>
          <Code code={`import { InfoRows } from "@/design-system/custom";\n\n<InfoRows title="한눈에 보기" rows={[{ k: "어울리는 공간", v: "거실 / 현관 / 드레스룸" }, { k: "설치 기간", v: "실측 뒤 약 2주" }]} />`} />
          <Props rows={[["rows", "{ k: ReactNode; v: ReactNode }[]", "", "이름 : 값"], ["title", "ReactNode", "", "제목 (선택)"]]} />
        </>
      }
      related={[R.table, R.faq, R.sheet]}
    />
  );
}
