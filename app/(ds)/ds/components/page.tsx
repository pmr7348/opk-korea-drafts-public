import Link from "next/link";
import { H2 } from "@/components/ds/blocks";
import { Band } from "@/components/ds/band";

const GROUP_EN: Record<string, string> = { "행동과 탐색": "Action", 입력: "Input", 내용: "Content", "알림과 패널": "Feedback", 패턴: "Pattern" };
import { DS_SECTIONS } from "@/content/ds/nav";

export const metadata = { title: "컴포넌트" };

/**
 * 컴포넌트 개요 — SEED / Montage 컴포넌트 목록처럼 분류별 3칸 격자 카드.
 * 카드 그림은 실제 부품을 찍은 것(scripts/ds/thumbs.mjs → public/ds/thumbs/<부품>.webp)
 */
export default function Components() {
  const pages = DS_SECTIONS.find((s) => s.key === "components")!.pages.slice(1);
  const groups = [...new Set(pages.map((p) => p.group ?? ""))];
  return (
    <>
      <Band
        k="04 Components"
        title="컴포넌트"
        desc={`사이트에서 실제로 쓰는 부품 ${pages.length}가지예요. SEED에 있는 부품은 동작과 접근성을 빌리고, 없는 것은 OPK 토큰으로 만들었어요. 카드를 누르면 구조, 속성, 쓰는 법, 스펙, 코드를 볼 수 있어요.`}
        items={groups.map((g) => ({ href: `#g-${g}`, label: g, en: GROUP_EN[g], n: pages.filter((p) => (p.group ?? "") === g).length }))}
      />
      {groups.map((g) => (
        <section key={g}>
          <H2 id={`g-${g}`}>{g}</H2>
          <ul className="ds-cgrid">
            {pages
              .filter((p) => (p.group ?? "") === g)
              .map((p) => {
                const slug = p.href.split("/").pop();
                return (
                  <li key={p.href}>
                    <Link href={p.href}>
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/ds/thumbs/${slug}.webp`} alt="" loading="lazy" />
                      </figure>
                      <b>{p.title}</b>
                      <small>{p.en}</small>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </>
  );
}
