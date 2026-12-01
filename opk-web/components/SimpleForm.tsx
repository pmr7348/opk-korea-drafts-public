"use client";
import { useState, type FormEvent } from "react";
import { contact } from "@/content/company";

/** 전송 실패 시 안내할 다른 연락 방법 — 확정된 채널만. 없으면 문장을 뺌 */
const fallbackContact = contact.phone
  ? `대표 전화(${contact.phone})로 연락해 주세요.`
  : contact.kakao
    ? `카카오톡(${contact.kakao})으로 문의해 주세요.`
    : contact.email
      ? `이메일(${contact.email})로 보내 주세요.`
      : null;

/** Lightweight request form (showroom visit, education, dealership). Submission is mocked until channels are set (pass `send` to wire it). */
export default function SimpleForm({ fields, submit, textarea, send }: { fields: string[]; submit: string; textarea?: string; send?: (data: FormData) => Promise<void> }) {
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFailed(false);
    setSending(true);
    try {
      if (send) await send(new FormData(e.currentTarget));
      setDone(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };
  if (done)
    return (
      <div className="border border-mountain bg-paper p-10">
        <p className="eyebrow text-mountain">Received</p>
        <p className="mt-4 text-[22px] font-semibold">신청을 받았습니다</p>
        <p className="mt-2 text-[17px] text-graphite">담당자가 확인하고 전화나 이메일로 연락드립니다.</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f} className="block">
          <span className="text-[15px] text-stone">{f} *</span>
          <input name={f} required className="mt-2 h-12 w-full border-b border-ink/30 bg-transparent text-[18px] outline-none transition-colors focus:border-mountain" />
        </label>
      ))}
      {textarea && (
        <label className="block sm:col-span-2">
          <span className="text-[15px] text-stone">{textarea}</span>
          <textarea name={textarea} rows={4} className="mt-2 w-full border-b border-ink/30 bg-transparent py-2 text-[18px] outline-none focus:border-mountain" />
        </label>
      )}
      <label className="flex items-center gap-3 text-[15px] text-graphite sm:col-span-2">
        <input type="checkbox" required className="h-4 w-4 accent-[#006646]" /> 개인정보 수집·이용에 동의합니다(필수)
      </label>
      {failed && (
        <p role="alert" className="text-[15px] text-[#9f1e16] sm:col-span-2">
          보내지 못했습니다. 입력한 내용은 그대로 있으니 다시 보내 주세요.{fallbackContact && ` 계속 안 되면 ${fallbackContact}`}
        </p>
      )}
      <button disabled={sending} className="h-14 bg-mountain font-semibold text-paper hover:bg-mountain-deep disabled:opacity-60 sm:col-span-2">{sending ? "보내는 중" : failed ? "다시 보내기" : submit}</button>
    </form>
  );
}
