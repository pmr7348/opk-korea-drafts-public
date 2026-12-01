import { Breadcrumb, Container, keepTogether } from "./ui";

export default function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <section className="pt-[72px]">
      <Container className="grid gap-12 pb-32 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Breadcrumb items={[{ label: title }]} />
          <h1 className="mt-16 text-[36px] font-semibold tracking-tight md:text-[48px]">{title}</h1>
          {/* 시행일은 확정 후 표시 (D7). 예: <p className="mt-4 text-[15px] text-stone">시행일 2026.MM.DD.</p> */}
        </div>
        <div className="space-y-12 lg:col-span-7 lg:col-start-6 lg:pt-32">
          {sections.map(([h, b], i) => (
            <div key={h} className="border-t hairline pt-6">
              <h2 className="text-[18px] font-semibold"><span className="num mr-3 text-mountain">{String(i + 1).padStart(2, "0")}</span>{h}</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-graphite">{keepTogether(b)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
