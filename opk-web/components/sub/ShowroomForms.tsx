"use client";
import { useState, type ReactNode } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { notifySchema, visitSchema, type NotifyInput, type VisitInput } from "@/lib/visit";
import { submitNotify, submitVisit } from "@/app/showroom/actions";
import { doors } from "@/content/doors";
import { showroom, TIME_SLOTS, VISITOR_TYPES } from "@/content/showroom";
import { contact } from "@/content/company";
import { OpenGlyph } from "./glyphs";
import { keepTogether } from "../ui";

/**
 * 쇼룸 방문 신청 폼 · 오픈 알림 신청 폼 (prd-06 4-2, 8장).
 * 상태: 입력 오류(칸 아래 고칠 방법, 입력값 유지) → 보내는 중(버튼 비활성) → 접수 완료 / 보내기 실패(다시 보내기 + 대표 전화, 입력값 유지)
 */
const field = "mt-2 h-14 w-full rounded-[14px] bg-[#f2f4f6] px-4 text-[17px] text-[#191f28] outline-none ring-[#00523c] transition-shadow placeholder:text-[#b0b8c1] focus:ring-2";
const lab = "text-[15px] font-medium text-[#4e5968]";
const Err = ({ msg }: { msg?: string }) => (msg ? <p className="mt-1.5 text-[14px] text-[#c4261d]">{keepTogether(msg)}</p> : null);
const chip = (on: boolean) => `inline-flex h-11 items-center gap-2 rounded-[12px] px-4 text-[15px] font-semibold transition-colors ${on ? "bg-[#191f28] text-white" : "bg-[#f2f4f6] text-[#4e5968] hover:bg-[#e5e8eb]"}`;
const phone = contact.phone;
/** 전송 실패 시 안내할 다른 연락 방법 — 확정된 채널만. 없으면 문장을 뺌 (QuoteForm · SimpleForm과 같은 규칙) */
const fallbackContact = contact.phone
  ? `대표 전화(${contact.phone})로 연락해 주세요.`
  : contact.kakao
    ? `카카오톡(${contact.kakao})으로 문의해 주세요.`
    : contact.email
      ? `이메일(${contact.email})로 보내 주세요.`
      : null;

export function Spinner() {
  return <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" aria-hidden><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" /><path d="M21 12a9 9 0 00-9-9" fill="none" stroke="currentColor" strokeWidth="3" /></svg>;
}

/** 개인정보 동의 — 내용 보기는 창으로 띄워 입력값을 유지 */
const VISIT_TERMS: [string, string][] = [
  ["수집 항목", "업종, 회사명 또는 이름, 연락처, 희망 날짜·시간대, 방문 인원, 보고 싶은 도어, 문의 내용"],
  ["이용 목적", "쇼룸 방문 일정 조율과 상담"],
  ["보유 기간", "상담 완료 후 1년"],
];
export function Agree({ reg, error, terms = VISIT_TERMS }: { reg: UseFormRegisterReturn; error?: string; terms?: [string, string][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <label className="flex items-start gap-3 text-[15.5px] text-[#4e5968]">
          <input type="checkbox" {...reg} className="mt-1 h-5 w-5 accent-[#00523c]" />
          <span>개인정보 수집·이용에 동의합니다(필수)</span>
        </label>
        <button type="button" onClick={() => setOpen(true)} className="shrink-0 text-[14px] font-semibold text-[#6b7684] underline underline-offset-4">내용 보기</button>
      </div>
      <Err msg={error} />
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-4 sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} role="dialog" aria-modal aria-label="개인정보 수집·이용 안내">
            <motion.div className="w-full max-w-md rounded-[24px] bg-white p-7" initial={{ y: 24 }} animate={{ y: 0 }} exit={{ y: 24 }} onClick={(e) => e.stopPropagation()}>
              <p className="text-[20px] font-semibold">개인정보 수집·이용 안내</p>
              <dl className="mt-5 space-y-3 text-[15px] text-[#4e5968]">
                {terms.map(([k, v]) => <div key={k}><dt className="font-semibold text-[#191f28]">{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <button type="button" onClick={() => setOpen(false)} className="mt-7 h-12 w-full rounded-[12px] bg-[#191f28] text-[16px] font-semibold text-white">닫기</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Done({ title, body }: { title: string; body: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] bg-[#e2f2ea] p-8 md:p-10" role="status">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mountain text-white"><svg viewBox="0 0 20 20" className="h-6 w-6" aria-hidden><path d="M4 10l4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg></span>
      <p className="mt-6 text-[24px] font-semibold tracking-[-0.03em]">{title}</p>
      <div className="mt-2 text-[16px] leading-[1.7] text-[#4e5968]">{body}</div>
      {phone && <p className="mt-6 text-[15px] text-[#4e5968]">급한 일은 대표 전화 <span className="font-semibold text-[#191f28]"><a href={`tel:${phone}`}>{phone}</a></span></p>}
    </motion.div>
  );
}

export function VisitForm() {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<VisitInput>({
    resolver: zodResolver(visitSchema), defaultValues: { doors: [], date2: "", people: "", message: "" },
  });
  const industry = watch("industry"), slot = watch("slot"), picked = watch("doors") ?? [];
  const today = new Date().toISOString().slice(0, 10);

  const onSubmit = async (data: VisitInput) => {
    try {
      const r = await submitVisit(data);
      setState(r.ok ? "done" : "failed");
    } catch {
      setState("failed");
    }
  };

  if (state === "done") {
    return showroom.status === "open"
      ? <Done title="방문 신청을 받았습니다" body="담당자가 연락해 일정을 확정합니다." />
      : <Done title="방문 신청을 받았습니다" body={`쇼룸은 ${showroom.openDate}에 오픈할 예정입니다. 오픈 후 신청 순서대로 연락드립니다.`} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <fieldset>
        <legend className={lab}>업종 *</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {VISITOR_TYPES.map((v) => <button key={v} type="button" onClick={() => setValue("industry", v, { shouldValidate: true })} className={chip(industry === v)} aria-pressed={industry === v}>{v}</button>)}
        </div>
        <Err msg={errors.industry?.message} />
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block"><span className={lab}>회사명 · 이름 *</span><input {...register("name")} className={field} placeholder="예: 커넥트인테리어 김철수" /><Err msg={errors.name?.message} /></label>
        <label className="block"><span className={lab}>연락처 *</span><input {...register("phone")} inputMode="tel" className={field} placeholder="예: 010-1234-5678" /><Err msg={errors.phone?.message} /></label>
      </div>
      <fieldset>
        <legend className={lab}>희망 날짜 * <span className="font-normal text-[#8b95a1]">후보 2개까지</span></legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <input type="date" min={today} {...register("date1")} className={field} aria-label="희망 날짜 1" />
          <input type="date" min={today} {...register("date2")} className={field} aria-label="희망 날짜 2(선택)" />
        </div>
        <Err msg={errors.date1?.message} />
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <fieldset>
          <legend className={lab}>희망 시간대 *</legend>
          <div className="mt-3 flex gap-2">
            {TIME_SLOTS.map((t) => <button key={t} type="button" onClick={() => setValue("slot", t, { shouldValidate: true })} className={`${chip(slot === t)} flex-1 justify-center`} aria-pressed={slot === t}>{t}</button>)}
          </div>
          <Err msg={errors.slot?.message} />
        </fieldset>
        <label className="block"><span className={lab}>방문 인원</span><input {...register("people")} inputMode="numeric" className={field} placeholder="예: 2" /></label>
      </div>
      <fieldset>
        <legend className={lab}>보고 싶은 도어 <span className="font-normal text-[#8b95a1]">여러 개 고를 수 있어요</span></legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {doors.map((d) => {
            const on = picked.includes(d.key);
            return (
              <button key={d.key} type="button" aria-pressed={on} className={chip(on)}
                onClick={() => setValue("doors", on ? picked.filter((k) => k !== d.key) : [...picked, d.key])}>
                <OpenGlyph kind={d.art} className="h-3.5 w-7" />{d.name.replace("(중앙)", "")}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="block"><span className={lab}>문의 내용 <span className="font-normal text-[#8b95a1]">현장 상황이나 궁금한 점을 적어 주세요</span></span><textarea {...register("message")} rows={4} className={`${field} h-auto py-4`} placeholder="예: 3연동 중문, 개구부 폭 1800mm" /></label>
      <Agree reg={register("agree")} error={errors.agree?.message} />

      {state === "failed" && (
        <div className="rounded-[18px] bg-[#fdecea] p-5 text-[15.5px] text-[#9f1e16]" role="alert">
          보내지 못했습니다. 입력한 내용은 그대로 있으니 다시 보내 주세요.{fallbackContact && ` 계속 안 되면 ${fallbackContact}`}
        </div>
      )}
      <button type="submit" disabled={isSubmitting} className="flex h-16 w-full items-center justify-center gap-2 rounded-[16px] bg-[#191f28] text-[18px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-60">
        {isSubmitting ? <><Spinner />보내는 중</> : state === "failed" ? "다시 보내기" : "방문 신청 보내기"}
      </button>
    </form>
  );
}

export function NotifyForm() {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NotifyInput>({ resolver: zodResolver(notifySchema) });
  const onSubmit = async (data: NotifyInput) => {
    try { setState((await submitNotify(data)).ok ? "done" : "failed"); } catch { setState("failed"); }
  };
  if (state === "done") {
    return <p className="rounded-[18px] bg-white/10 p-5 text-[16px] text-white" role="status">오픈 알림 신청을 받았습니다. 쇼룸이 문을 열면 입력한 연락처로 알려 드립니다.</p>;
  }
  const dark = "mt-2 h-12 w-full rounded-[12px] bg-white/10 px-4 text-[16px] text-white outline-none ring-mint placeholder:text-white/35 focus:ring-2";
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block"><span className="text-[14px] text-white/60">이름 *</span><input {...register("name")} placeholder="예: 김철수" className={dark} /><Err msg={errors.name?.message} /></label>
        <label className="block"><span className="text-[14px] text-white/60">연락처 *</span><input {...register("phone")} inputMode="tel" placeholder="예: 010-1234-5678" className={dark} /><Err msg={errors.phone?.message} /></label>
      </div>
      <label className="flex items-start gap-3 text-[14px] text-white/70"><input type="checkbox" {...register("agree")} className="mt-0.5 h-4 w-4 accent-[#8dd4bd]" />{keepTogether("개인정보 수집·이용에 동의합니다(필수). 이름·연락처는 오픈 안내 후 파기합니다.")}</label>
      <Err msg={errors.agree?.message} />
      {state === "failed" && <p className="text-[14px] text-[#f2a39d]" role="alert">보내지 못했습니다. 입력한 내용은 그대로 있으니 다시 보내 주세요.{fallbackContact && ` 계속 안 되면 ${fallbackContact}`}</p>}
      <button disabled={isSubmitting} className="flex h-12 items-center gap-2 rounded-[12px] bg-white px-5 text-[15px] font-semibold text-[#191f28] disabled:opacity-60">{isSubmitting ? <><Spinner />보내는 중</> : state === "failed" ? "다시 보내기" : "오픈 알림 받기"}</button>
    </form>
  );
}
