import Link from "next/link";
import { Callout, Code, DoDont, Table } from "./blocks";
import DsFrame from "./DsFrame";
import { A11y, Size, States, UsageRelated, When } from "./extra";
import { DetailHead, H2, H3, P, Parts, SpecTables, type SpecKey } from "./detail";

/**
 * 부품 상세 「디자인 / 코드」 두 페이지를 설정으로 그리는 틀 (버튼 · 자주 묻는 질문 시범과 같은 구성)
 * 디자인: 언제 쓰나 → 구조(번호) → 속성(소제목마다 미리보기, 표, 상태) → 크기와 폰 → 쓰는 법 → 접근성(기본 6줄) → 스펙 → 사이트에서 쓰는 곳 → 관련 부품 → 발견
 * 코드: 가져오기 → 예시 → OPK 가 쓰는 props → CSS
 */
type Head = { k: string; title: string; desc: string; seed?: string; where: string; base: string };
type DD = { ok: boolean; title: string; text: string; demo?: string; h?: number };
type Section = { id: string; title: string; text?: string; demo?: string; demoLabel?: string; wide?: number; table?: { head: string[]; rows: React.ReactNode[][] }; dodont?: DD[] };

export type DesignCfg = Head & {
  spec?: SpecKey;
  specDate?: string;
  anatomy: { demo: string; wide?: number; parts: { n: number; name: string; en?: string; desc: string }[] };
  properties: Section[];
  guidelines: Section[];
  specParts?: Record<string, string>;
  specGroups?: { key: string; title: string; desc?: string }[];
  a11y: [string, string][];
  findings?: { title: string; text: string }[];
  /** 스펙 표가 없을 때 그 이유 */
  specNote?: string;
};

const dd = (items: DD[]) =>
  items.map((x) => ({ ok: x.ok, title: x.title, text: x.text, demo: x.demo ? <DsFrame demo={x.demo} bare mobile={false} minH={x.h ?? 100} /> : undefined }));

function Sec({ s }: { s: Section }) {
  return (
    <>
      <H3 id={s.id}>{s.title}</H3>
      {s.text && <P>{s.text}</P>}
      {s.demo && <DsFrame demo={s.demo} label={s.demoLabel} wide={s.wide} />}
      {s.table && <Table className={s.table.head.length === 2 ? "ds-kv" : ""} head={s.table.head} rows={s.table.rows} />}
      {s.dodont && <DoDont items={dd(s.dodont)} />}
    </>
  );
}

export function DesignPage(c: DesignCfg) {
  return (
    <>
      <DetailHead k={c.k} title={c.title} desc={c.desc} seed={c.seed} where={c.where} base={c.base} tab="design" updated={c.specDate} />
      <When slug={c.base.split("/").pop()!} />
      <H2 id="anatomy">구조</H2>
      <DsFrame demo={c.anatomy.demo} label="번호는 아래 목록과 같아요" mobile={false} wide={c.anatomy.wide} />
      <Parts items={c.anatomy.parts} />

      <H2 id="properties">속성</H2>
      {c.properties.map((s) => (
        <Sec key={s.id} s={s} />
      ))}
      <States slug={c.base.split("/").pop()!} />

      <Size slug={c.base.split("/").pop()!} />

      <H2 id="guidelines">쓰는 법</H2>
      {c.guidelines.map((s) => (
        <Sec key={s.id} s={s} />
      ))}

      <A11y slug={c.base.split("/").pop()!} rows={c.a11y} />

      <H2 id="spec">스펙</H2>
      {c.spec ? (
        <SpecTables comp={c.spec} parts={c.specParts ?? {}} groups={c.specGroups ?? [{ key: "base", title: "상태별 값" }]} />
      ) : (
        <P>{c.specNote ?? "이 부품은 자동 추출한 스펙 표가 없어요."}</P>
      )}

      <UsageRelated slug={c.base.split("/").pop()!} />

      {c.findings?.length ? (
        <>
          <H2 id="findings">발견한 점</H2>
          <P>스펙을 실제 값으로 뽑으면서 찾은 점이에요. 고친 것은 초록, 남은 것은 빨강이에요.</P>
          {c.findings.map((f) => (
            <Callout key={f.title} tone={f.title.includes("고침") ? "info" : "warn"} title={f.title.includes("고침") ? f.title : `남음: ${f.title}`}>
              {f.text}
            </Callout>
          ))}
        </>
      ) : null}
      <Callout tone="note" title="더 볼 것">
        코드와 props는 <Link href={`${c.base}/code`}>코드 탭</Link>에 있어요.
      </Callout>
    </>
  );
}

export type CodeCfg = Head & {
  importCode: string;
  examples: { id: string; title: string; text?: string; code: string }[];
  demo?: string;
  props: { name: string; type: string; def?: string; desc: string }[];
  seedDoc?: string;
  css?: [string, string][];
  cssNote?: string;
};

export function CodePage(c: CodeCfg) {
  return (
    <>
      <DetailHead k={`${c.k} / Code`} title={c.title} desc={c.desc} seed={c.seed} where={c.where} base={c.base} tab="code" />
      <H2 id="import">가져오기</H2>
      <Code lang="tsx">{c.importCode}</Code>
      <H2 id="examples">예시</H2>
      {c.examples.map((e) => (
        <section key={e.id}>
          <H3 id={e.id}>{e.title}</H3>
          {e.text && <P>{e.text}</P>}
          <Code lang="tsx">{e.code}</Code>
        </section>
      ))}
      {c.demo && <DsFrame demo={c.demo} label="위 예시가 그리는 모양" />}
      <H2 id="props">Props</H2>
      <P>OPK 화면에서 실제로 쓰는 props예요.{c.seedDoc ? " SEED 부품의 전체 props는 SEED 문서를 보세요." : ""}</P>
      <Table
        className="ds-props"
        head={["이름", "타입", "기본값", "설명"]}
        rows={c.props.map((p) => [<code key="n">{p.name}</code>, <code key="t" className="ds-ref">{p.type}</code>, p.def ? <code key="d">{p.def}</code> : <span key="d" className="ds-mute">—</span>, <span key="s" className="ds-note">{p.desc}</span>])}
      />
      {c.seedDoc && (
        <P>
          SEED 문서: <code>{c.seedDoc}</code>
        </P>
      )}
      {c.css && (
        <>
          <H2 id="css">CSS</H2>
          <Table head={["클래스", "역할"]} rows={c.css.map(([a, b]) => [<code key="a">{a}</code>, b])} />
          {c.cssNote && <P>{c.cssNote}</P>}
        </>
      )}
    </>
  );
}
