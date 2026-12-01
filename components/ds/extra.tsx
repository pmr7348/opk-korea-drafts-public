import { H2, H3, LinkCards, P, Table } from "./blocks";
import { DS_SECTIONS } from "@/content/ds/nav";
import EXTRA from "@/content/ds/extra.json";

/**
 * 11-26 부품 상세 공통 구간 — 모든 상세 쪽이 같은 순서를 갖게
 * 머리 바로 아래: 언제 쓰나 / 쓰지 않을 때
 * 순서(모든 상세 쪽 같음): 언제 쓰나 → 구조 → 속성(종류, 상태) → 크기와 폰 → 쓰는 법 → 접근성(기본 6줄) → 스펙 → 사이트에서 쓰는 곳 → 관련 부품 → 발견한 점
 * 값은 content/ds/extra.json (사이트 코드 검색 + 1440 / 390 실측)
 */
type Row3 = [string, string, string];
export type Extra = {
  when: { use: string[]; avoid: [string, string][] };
  states: { head: string[]; rows: string[][] } | null;
  size: { rows: Row3[]; note?: string | null };
  usage: { rows: Row3[]; shot?: { url: string; sel: string; w: number; cap: string } | null };
  related: [string, string][];
  a11y?: { base: [string, string][]; drop: string[] };
};
const DATA = EXTRA as unknown as Record<string, Extra>;
const PAGES = DS_SECTIONS.find((s) => s.key === "components")!.pages;

export function When({ slug }: { slug: string }) {
  const x = DATA[slug];
  if (!x) return null;
  return (
    <>
      <H2 id="when-to-use">언제 쓰나</H2>
      <div className="ds-when">
        <div>
          <b className="ds-when-k ok">이럴 때 써요</b>
          <ul>
            {x.when.use.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <b className="ds-when-k no">이럴 때는 다른 것을 써요</b>
          <ul>
            {x.when.avoid.map(([t, alt]) => (
              <li key={t}>
                {t}
                <span>→ {alt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

const relOf = (x: Extra) => x.related.map(([s, why]) => ({ p: PAGES.find((p) => p.href === `/ds/components/${s}`), why })).filter((r) => r.p);

/** 속성 안 소제목 「상태」 — 쪽에 상태 소제목이 없을 때만 extra.json 의 표를 넣음 */
export function States({ slug }: { slug: string }) {
  const x = DATA[slug];
  if (!x?.states) return null;
  return (
    <>
      <H3 id="states">상태</H3>
      <Table head={x.states.head} rows={x.states.rows} />
    </>
  );
}

/** 속성 바로 뒤 — 크기와 폰 (1440 / 390 실측) */
export function Size({ slug }: { slug: string }) {
  const x = DATA[slug];
  if (!x) return null;
  return (
    <>
      <H2 id="size">크기와 폰</H2>
      <P>사이트에서 잰 값이에요. PC 는 1440px, 폰은 390px 화면이에요.</P>
      <Table className="ds-size" head={["항목", "PC 1440", "폰 390"]} rows={x.size.rows} />
      {x.size.note && <P>{x.size.note}</P>}
    </>
  );
}

/** 접근성 — 모든 쪽 같은 6줄(역할, 이름, 키보드, 초점, 누르는 영역, 대비) + 부품별 줄 */
export function A11y({ slug, rows }: { slug: string; rows: [string, React.ReactNode][] }) {
  const a = DATA[slug]?.a11y;
  const drop = new Set(a?.drop ?? []);
  const base = a?.base ?? [];
  const keys = new Set(base.map(([k]) => k));
  const extra = rows.filter(([k]) => !drop.has(k) && !keys.has(k));
  return (
    <>
      <H2 id="a11y">접근성</H2>
      <Table className="ds-kv" head={["항목", "OPK"]} rows={[...base, ...extra]} />
    </>
  );
}

/** 스펙 뒤 — 사이트에서 쓰는 곳(실제 화면 + 표) → 관련 부품 */
export function UsageRelated({ slug }: { slug: string }) {
  const x = DATA[slug];
  if (!x) return null;
  const rel = relOf(x);
  return (
    <>
      <H2 id="usage">사이트에서 쓰는 곳</H2>
      {x.usage.shot && (
        <figure className="ds-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/ds/site/${slug}.webp`} alt={`지금 사이트 화면 — ${x.usage.shot.cap}`} loading="lazy" />
          <figcaption>
            <b>지금 사이트</b> {x.usage.shot.cap}
          </figcaption>
        </figure>
      )}
      <Table head={["화면", "파일", "클래스 / 부품"]} rows={x.usage.rows.map(([a, f, c]) => [a, <code key="f">{f}</code>, c])} />

      {rel.length > 0 && (
        <>
          <H2 id="related">관련 부품</H2>
          <LinkCards items={rel.map((r) => ({ href: r.p!.href, k: r.p!.group ?? "컴포넌트", title: r.p!.title, desc: r.why }))} />
        </>
      )}
    </>
  );
}
