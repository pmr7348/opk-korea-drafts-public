import Link from "next/link";
import { H2, H3, P, PageHead, Table, Tk } from "./blocks";
import propsData from "@/content/ds/props.json";
import specButton from "@/content/ds/spec/button.json";
import specFaq from "@/content/ds/spec/faq.json";
import specChip from "@/content/ds/spec/chip-tabs.json";
import specTabs from "@/content/ds/spec/tabs.json";
import specTf from "@/content/ds/spec/text-field.json";
import specCb from "@/content/ds/spec/checkbox.json";
import specSel from "@/content/ds/spec/select.json";
import specCard from "@/content/ds/spec/card.json";
import specDoor from "@/content/ds/spec/door-card.json";
import specDe from "@/content/ds/spec/day-eve.json";
import specHead from "@/content/ds/spec/section-head.json";
import specStats from "@/content/ds/spec/stats.json";
import specBadge from "@/content/ds/spec/badge.json";
import specCallout from "@/content/ds/spec/callout.json";
import specCompare from "@/content/ds/spec/compare.json";
import specHeader from "@/content/ds/spec/header.json";
import specSelChip from "@/content/ds/spec/chip.json";
import specDate from "@/content/ds/spec/date-picker.json";
import specAttach from "@/content/ds/spec/attachment.json";
import specPanel from "@/content/ds/spec/side-panel.json";
import specFooter from "@/content/ds/spec/footer.json";
import specDd from "@/content/ds/spec/dropdown.json";

/**
 * 부품 상세(시범) — Montage 처럼 「디자인 / 코드」 두 페이지, SEED 처럼 속성별 소제목 · 상황별 쓰는 법 · 슬롯 × 상태 스펙 표
 * 스펙 값은 scripts/ds/spec.mjs(미리보기에서 실제 계산값), props 는 scripts/ds/props.mjs(부품 타입)에서 만든다
 */
const SPEC = { button: specButton, faq: specFaq, "chip-tabs": specChip, tabs: specTabs, "text-field": specTf, checkbox: specCb, select: specSel, card: specCard, "door-card": specDoor, "day-eve": specDe, "section-head": specHead, stats: specStats, badge: specBadge, callout: specCallout, compare: specCompare, header: specHeader, chip: specSelChip, "date-picker": specDate, attachment: specAttach, "side-panel": specPanel, footer: specFooter, dropdown: specDd } as const;
export type SpecKey = keyof typeof SPEC;
type SpecRow = { group: string; state: string; part: string; prop: string; value: string; token: string | null };

export function DetailHead({ k, title, desc, seed, where, base, tab, updated }: { k: string; title: string; desc: string; seed?: string; where: string; base: string; tab: "design" | "code"; updated?: string }) {
  return (
    <PageHead k={k} title={title} desc={desc}>
      <dl className="ds-meta">
        <div>
          <dt>SEED</dt>
          <dd>{seed ?? "없음 — OPK 고유 부품"}</dd>
        </div>
        <div>
          <dt>쓰는 곳</dt>
          <dd>{where}</dd>
        </div>
        {updated && (
          <div>
            <dt>스펙 추출</dt>
            <dd>{updated}</dd>
          </div>
        )}
      </dl>
      <nav className="ds-dtabs" aria-label={`${title} 문서`}>
        <Link href={base} aria-current={tab === "design" ? "page" : undefined}>
          디자인
        </Link>
        <Link href={`${base}/code`} aria-current={tab === "code" ? "page" : undefined}>
          코드
        </Link>
      </nav>
    </PageHead>
  );
}

/** 구조 번호 목록 — 미리보기의 ①②③과 같은 번호 */
export function Parts({ items }: { items: { n: number; name: string; en?: string; desc: string }[] }) {
  return (
    <ol className="ds-anatomy">
      {items.map((x) => (
        <li key={x.n}>
          <span>{x.n}</span>
          <b>
            {x.name}
            {x.en && <small> {x.en}</small>}
          </b>
          <p>{x.desc}</p>
        </li>
      ))}
    </ol>
  );
}

const PROP_KO: Record<string, string> = {
  height: "높이", width: "폭", minHeight: "최소 높이", paddingLeft: "왼쪽 여백", paddingRight: "오른쪽 여백", paddingTop: "위 여백", paddingBottom: "아래 여백",
  borderTopWidth: "위 선 두께", borderTopColor: "위 선 색", borderBottomWidth: "아래 선 두께", borderBottomColor: "아래 선 색", borderLeftWidth: "왼쪽 선 두께", borderLeftColor: "왼쪽 선 색",
  borderRadius: "모서리", backgroundColor: "바탕", color: "글 / 아이콘 색", fontSize: "글 크기", fontWeight: "굵기", lineHeight: "줄 높이",
  outlineStyle: "초점 테두리", outlineColor: "초점 테두리 색", outlineWidth: "초점 테두리 두께", outlineOffset: "초점 테두리 띄움", transform: "변형", boxShadow: "선(안쪽)", opacity: "불투명도", aspectRatio: "비율", marginTop: "위 간격", marginBottom: "아래 간격",
};

/** 슬롯 × 상태 스펙 표 — 묶음(변형)마다 하나. 기본은 모든 값, 다른 상태는 바뀐 값만 */
export function SpecTables({ comp, parts, groups }: { comp: keyof typeof SPEC; parts: Record<string, string>; groups: { key: string; title: string; desc?: string }[] }) {
  const rows = SPEC[comp].rows as SpecRow[];
  return (
    <>
      {groups.map((g) => {
        // 11-24 시각 QA: 부분 번호가 5 → 5 → 2 처럼 섞이던 것 — 상태 순서는 그대로, 상태 안에서 구조 번호 순(번호 없는 부분은 뒤로)
        const num = (r: SpecRow) => parseInt(parts[r.part] ?? "", 10) || 99;
        const order = [...new Set(rows.filter((r) => r.group === g.key).map((r) => r.state))];
        const rs = rows
          .map((r, i) => ({ r, i }))
          .filter(({ r }) => r.group === g.key)
          .sort((x, y) => order.indexOf(x.r.state) - order.indexOf(y.r.state) || num(x.r) - num(y.r) || x.i - y.i)
          .map(({ r }) => r);
        if (!rs.length) return null;
        let last = "";
        return (
          <section key={g.key}>
            <H3 id={`spec-${g.key.replace(/[^\w-]/g, "-")}`}>{g.title}</H3>
            {g.desc && <P>{g.desc}</P>}
            <Table
              className="ds-spec"
              head={["상태", "부분", "속성", "값", "토큰"]}
              rows={rs.map((r) => {
                const st = r.state !== last ? r.state : "";
                last = r.state;
                return [
                  st ? <b key="s">{st}</b> : "",
                  parts[r.part] ?? r.part,
                  PROP_KO[r.prop] ?? r.prop,
                  <code key="v">{r.value}</code>,
                  r.token ? <Tk key="t" name={`--opk-${r.token}`} /> : <span key="t" className="ds-mute">—</span>,
                ];
              })}
            />
          </section>
        );
      })}
      <P>
        표의 값은 미리보기 화면(1280px 폭)에서 실제로 계산된 값이에요. 화면 폭에 따라 커지는 값(clamp)은 폭마다 달라요. 사이트 CSS를 고치면 <code>node scripts/ds/spec.mjs</code> 로 다시 만들어요. 토큰 칸이 「—」 인 값은 아직 토큰이 없는 값이에요.
      </P>
    </>
  );
}

/** props 표 — 이름 · 타입 · 기본값은 부품 코드에서, 설명은 문서에서 */
export function PropsTable({ name, desc }: { name: keyof typeof propsData; desc: Record<string, string> }) {
  const d = propsData[name];
  return (
    <>
      <Table
        className="ds-props"
        head={["이름", "타입", "기본값", "설명"]}
        rows={d.props.map((p) => [
          <code key="n">
            {p.name}
            {p.required ? "" : "?"}
          </code>,
          <code key="t" className="ds-ref">
            {p.type}
          </code>,
          p.default ? <code key="d">{p.default}</code> : <span key="d" className="ds-mute">{p.required ? "필수" : "—"}</span>,
          <span key="s" className="ds-note">
            {desc[p.name] ?? ""}
          </span>,
        ])}
      />
      <P>
        출처 <code>{d.file}</code> — <code>node scripts/ds/props.mjs</code> 로 다시 만들어요.
      </P>
    </>
  );
}

export { H2, H3, P };
