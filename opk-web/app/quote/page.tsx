import type { Metadata } from "next";
import Link from "next/link";
import SubHero from "@/components/sub/SubHero";
import QuoteForm from "@/components/QuoteForm";
import { DARK_BG } from "@/components/sub/parts";
import { OpenGlyph } from "@/components/sub/glyphs";
import { Container } from "@/components/ui";
import { getDoor } from "@/content/doors";
import { contact, TBA } from "@/content/company";

export const metadata: Metadata = { title: "견적 문의", description: "업종, 지역, 세대수, 개구부 치수를 남겨 주시면 견적을 보내 드립니다." };

type SP = Promise<Record<string, string | string[] | undefined>>;

const FLOW = [
  ["접수", "현장 정보를 남겨 주세요"],
  ["연락", "담당자가 영업일 기준 1~2일 안에 연락"],
  ["회신", "사양 · 견적을 메일이나 전화로"],
] as const;

export default async function QuotePage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const s = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  // 도어 상세 · 자료실에서 오면 관심 도어(door)와 요청 내용(msg)이 미리 채워진다
  const product = s("door") ?? s("product");
  const p = product ? getDoor(product) : undefined;
  return (
    <>
      <SubHero eyebrow="Quote · Inquiry" title={["견적 · 상담", "문의"]}
        lead="현장 정보를 남겨 주시면 담당자가 메일이나 전화로 사양과 견적을 보내 드립니다. 전화나 카카오톡으로도 문의하실 수 있습니다." />

      <section className="pb-24 md:pb-36">
        <Container>
          <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
            {/* 왼쪽(모바일은 위): 진행 순서 · 관심 도어 · 연락처 */}
            <aside className="relative overflow-hidden rounded-[32px] p-7 text-white md:p-10 lg:sticky lg:top-[96px] lg:col-span-5" style={{ background: DARK_BG }}>
              <svg viewBox="0 0 400 400" className="pointer-events-none absolute -right-28 -top-28 h-[360px] w-[360px] text-mint opacity-[0.1]" aria-hidden>
                {[60, 110, 160].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" />)}
              </svg>
              <div className="relative">
                <p className="eyebrow text-mint">How it works</p>
                <ol className="mt-6 space-y-4">
                  {FLOW.map(([t, d], i) => (
                    <li key={t} className="flex items-center gap-4">
                      <span className="num flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-[14px] font-semibold text-[#050505]">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-[17px]"><span className="font-semibold">{t}</span> <span className="text-white/55">· {d}</span></p>
                    </li>
                  ))}
                </ol>

                {p && (
                  <div className="mt-10 flex items-center gap-4 rounded-[20px] border border-white/[0.08] bg-white/[0.05] p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-white/[0.08] text-mint"><OpenGlyph kind={p.art} className="h-4 w-8" /></span>
                    <div>
                      <p className="text-[13px] text-white/50">관심 도어</p>
                      <p className="mt-0.5 font-semibold">{p.name}{s("variant") ? ` · ${s("variant")}` : ""}</p>
                      {s("w") && <p className="num mt-0.5 text-[14px] text-white/60">개구부 {s("w")} × {s("h")}mm</p>}
                    </div>
                  </div>
                )}

                <dl className="mt-10 divide-y divide-white/[0.08] rounded-[20px] border border-white/[0.08] bg-white/[0.04] px-5">
                  {([["대표 전화", contact.phone], ["이메일", contact.email], ["카카오톡", contact.kakao]] as const).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-4 py-4 text-[16px]">
                      <dt className="text-white/55">{k}</dt>
                      <dd className={v ? "font-semibold text-white" : "text-white/40"}>
                        {v ? (k === "카카오톡" && !v.startsWith("http") ? v : <a href={k === "대표 전화" ? `tel:${v}` : k === "이메일" ? `mailto:${v}` : v}>{v}</a>) : TBA}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[13px] text-white/40">쇼룸에서 직접 보고 상담하시려면 <Link href="/showroom#visit" className="font-semibold text-mint underline underline-offset-4">방문 신청</Link></p>
              </div>
            </aside>

            <div className="rounded-[32px] border border-line p-6 md:p-10 lg:col-span-7">
              <QuoteForm prefill={{ type: s("type"), product: p?.key, variant: s("variant"), w: s("w"), h: s("h"), rail: s("rail"), msg: s("msg") }} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
