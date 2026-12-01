import type { ReactNode } from "react";
import Link from "next/link";
import { sections } from "@/content/site";
import { Breadcrumb, Container, StepTitle } from "./ui";
import Reveal from "./Reveal";

type Props = {
  section?: string; // section id for sub nav
  current?: string; // current path for sub nav
  crumbs: { href?: string; label: string }[];
  eyebrow: string;
  title: [string, string?];
  lead?: string;
  aside?: ReactNode;
  children?: ReactNode;
};

export default function PageHero({ section, current, crumbs, eyebrow, title, lead, aside, children }: Props) {
  const sec = sections.find((s) => s.id === section);
  return (
    <section className="pt-[72px]">
      <Container className="pb-14 pt-10 md:pb-20 md:pt-14">
        <Breadcrumb items={crumbs} />
        <div className="mt-12 grid gap-10 md:mt-20 lg:grid-cols-12 lg:items-end">
          <Reveal className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
            <p className="eyebrow mb-6 text-mountain">{eyebrow}</p>
            <StepTitle as="h1" lines={title} size="xl" />
            {lead && <p className="mt-8 max-w-xl text-[18px] leading-[1.75] text-graphite md:text-[19px]">{lead}</p>}
            {children}
          </Reveal>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
      {sec && (
        <div className="sticky top-[72px] z-30 border-y hairline bg-paper/92 backdrop-blur-md">
          <Container>
            <nav className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none]" aria-label={`${sec.title} 하위 메뉴`}>
              {sec.pages.filter((p) => !p.level).map((p) => {
                if (p.soon) return <span key={p.id} className="shrink-0 px-3 py-4 text-[16px] text-stone/60">{p.title} <span className="text-[13px]">준비 중</span></span>;
                const on = current === p.path || (p.path !== sec.href && current?.startsWith(p.path + "/"));
                return (
                  <Link key={p.id} href={p.path} className={`relative shrink-0 px-3 py-4 text-[16px] transition-colors ${on ? "font-semibold text-ink" : "text-stone hover:text-ink"}`}>
                    {p.title}
                    {on && <span className="absolute inset-x-3 bottom-0 h-[2px] bg-mountain" />}
                  </Link>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </section>
  );
}
