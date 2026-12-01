"use client";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteInput, INQUIRY_TYPES, INDUSTRIES, REGIONS } from "@/lib/quote";
import { doors } from "@/content/doors";
import { contact } from "@/content/company";
import { submitQuote } from "@/app/quote/actions";
import { Agree, Spinner } from "./sub/ShowroomForms";
import { OpenGlyph } from "./sub/glyphs";
import { keepTogether } from "./ui";

type Prefill = { type?: string; product?: string; variant?: string; w?: string; h?: string; rail?: string; msg?: string };

/** 쇼룸 방문 신청 폼과 같은 모양 — 둥근 회색 입력칸 · 선택 칩 · 어두운 보내기 버튼 */
const field = "mt-2 h-14 w-full rounded-[14px] bg-[#f2f4f6] px-4 text-[17px] text-[#191f28] outline-none ring-[#00523c] transition-shadow placeholder:text-[#b0b8c1] focus:ring-2";
const lab = "text-[15px] font-medium text-[#4e5968]";
const chip = (on: boolean) => `inline-flex h-11 items-center gap-2 rounded-[12px] px-4 text-[15px] font-semibold transition-colors ${on ? "bg-[#191f28] text-white" : "bg-[#f2f4f6] text-[#4e5968] hover:bg-[#e5e8eb]"}`;
const RAILS = ["천장 노출", "천장 매립"] as const;
/** 전송 실패 시 안내할 다른 연락 방법 — 확정된 채널만. 없으면 문장을 뺌 */
const fallbackContact = contact.phone
  ? `대표 전화(${contact.phone})로 연락해 주세요.`
  : contact.kakao
    ? `카카오톡(${contact.kakao})으로 문의해 주세요.`
    : contact.email
      ? `이메일(${contact.email})로 보내 주세요.`
      : null;
const TERMS: [string, string][] = [
  ["수집 항목", "업종, 지역, 회사명, 담당자명, 연락처, 이메일, 현장 정보, 요청 사항"],
  ["이용 목적", "견적·상담 회신"],
  ["보유 기간", "상담 완료 후 1년"],
];

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-[14px] text-[#c4261d]">{keepTogether(msg)}</p> : null;
}

function Part({ no, title, note, children }: { no: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8 first:border-0 first:pt-0">
      <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="num flex h-8 w-8 items-center justify-center rounded-full bg-[#191f28] text-[13px] font-semibold text-white">{no}</span>
        <h2 className="whitespace-nowrap text-[20px] font-semibold tracking-[-0.03em]">{title}</h2>
        {note && <span className="basis-full pl-11 text-[14px] text-[#8b95a1] sm:basis-auto sm:pl-0">{note}</span>}
      </div>
      {children}
    </section>
  );
}

export default function QuoteForm({ prefill }: { prefill: Prefill }) {
  const router = useRouter();
  const [failed, setFailed] = useState<string | null>(null);
  const t = INQUIRY_TYPES.some((x) => x.value === prefill.type) ? (prefill.type as QuoteInput["type"]) : "quote";
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      type: t, product: prefill.product ?? "", variant: prefill.variant ?? "", width: prefill.w ?? "", height: prefill.h ?? "",
      rail: prefill.rail === "recessed" ? "천장 매립" : prefill.rail === "exposed" ? "천장 노출" : "", email: "", message: prefill.msg ? `${prefill.msg}\n` : "",
    },
  });
  const [type, industry, region, product, rail] = watch(["type", "industry", "region", "product", "rail"]);
  const showSite = type === "quote" || type === "bulk";

  const onSubmit = async (data: QuoteInput) => {
    try {
      const r = await submitQuote(data);
      if (r.ok) router.push("/quote/complete");
      else setFailed(r.error ?? "");
    } catch {
      setFailed("");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      <Part no="01" title="문의 유형">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {INQUIRY_TYPES.map((o) => (
            <button key={o.value} type="button" onClick={() => setValue("type", o.value)} aria-pressed={type === o.value} className={`${chip(type === o.value)} h-14 justify-center text-[16px]`}>{o.label}</button>
          ))}
        </div>
      </Part>

      <Part no="02" title="회사 정보">
        <div className="space-y-6">
          <fieldset>
            <legend className={lab}>업종 *</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {INDUSTRIES.map((v) => <button key={v} type="button" onClick={() => setValue("industry", v, { shouldValidate: true })} aria-pressed={industry === v} className={chip(industry === v)}>{v}</button>)}
            </div>
            <Err msg={errors.industry?.message} />
          </fieldset>
          <fieldset>
            <legend className={lab}>지역 *</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {REGIONS.map((v) => <button key={v} type="button" onClick={() => setValue("region", v, { shouldValidate: true })} aria-pressed={region === v} className={chip(region === v)}>{v}</button>)}
            </div>
            <Err msg={errors.region?.message} />
          </fieldset>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block"><span className={lab}>회사명 *</span><input {...register("company")} className={field} placeholder="예: 커넥트인테리어" /><Err msg={errors.company?.message} /></label>
            <label className="block"><span className={lab}>담당자명 *</span><input {...register("name")} className={field} placeholder="예: 김철수" /><Err msg={errors.name?.message} /></label>
            <label className="block"><span className={lab}>연락처 *</span><input {...register("phone")} inputMode="tel" className={field} placeholder="예: 010-1234-5678" /><Err msg={errors.phone?.message} /></label>
            <label className="block"><span className={lab}>이메일</span><input {...register("email")} type="email" className={field} placeholder="예: name@company.com" /><Err msg={errors.email?.message} /></label>
          </div>
        </div>
      </Part>

      <Part no="03" title="현장 정보" note="아는 만큼만 적어 주세요">
        <div className="space-y-6">
          <fieldset>
            <legend className={lab}>관심 도어</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {doors.map((d) => {
                const on = product === d.key;
                return (
                  <button key={d.key} type="button" aria-pressed={on} className={chip(on)} onClick={() => setValue("product", on ? "" : d.key)}>
                    <OpenGlyph kind={d.art} className="h-3.5 w-7" />{d.name.replace("(중앙)", "")}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block"><span className={lab}>구성</span><input {...register("variant")} className={field} placeholder="예: 2+1 연동" /></label>
            {showSite && <label className="block"><span className={lab}>세대수 · 수량</span><input {...register("units")} className={field} placeholder="예: 120세대" /></label>}
            <label className="block"><span className={lab}>개구부 폭 (mm)</span><input {...register("width")} inputMode="numeric" className={`${field} num`} placeholder="예: 1800" /></label>
            <label className="block"><span className={lab}>개구부 높이 (mm)</span><input {...register("height")} inputMode="numeric" className={`${field} num`} placeholder="예: 2400" /></label>
          </div>
          {showSite && (
            <fieldset>
              <legend className={lab}>상부 레일 설치 방식</legend>
              <div className="mt-3 flex gap-2">
                {RAILS.map((v) => <button key={v} type="button" aria-pressed={rail === v} className={`${chip(rail === v)} flex-1 justify-center sm:flex-none`} onClick={() => setValue("rail", rail === v ? "" : v)}>{v}</button>)}
              </div>
            </fieldset>
          )}
        </div>
      </Part>

      <Part no="04" title="요청 사항" note="도면이나 사진은 담당자 연락 후 받습니다">
        <textarea {...register("message")} rows={5} className={`${field} mt-0 h-auto py-4`} placeholder="예: 아파트 현관 중문 3곳, 천장 매립이 가능한지 궁금합니다" />
      </Part>

      <div className="space-y-6 border-t border-line pt-8">
        <Agree reg={register("agree")} error={errors.agree?.message} terms={TERMS} />
        {failed !== null && (
          <div className="rounded-[18px] bg-[#fdecea] p-5 text-[15.5px] text-[#9f1e16]" role="alert">
            {failed || "보내지 못했습니다."} 입력한 내용은 그대로 있으니 다시 보내 주세요.{fallbackContact && ` 계속 안 되면 ${fallbackContact}`}
          </div>
        )}
        <button type="submit" disabled={isSubmitting} className="flex h-16 w-full items-center justify-center gap-2 rounded-[16px] bg-[#191f28] text-[18px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-60">
          {isSubmitting ? <><Spinner />보내는 중</> : failed !== null ? "다시 보내기" : "문의 접수하기"}
        </button>
      </div>
    </form>
  );
}
