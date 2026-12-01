import { z } from "zod";
import { TIME_SLOTS, VISITOR_TYPES } from "@/content/showroom";

/** 쇼룸 방문 신청 (prd-06 8장) — 문의 유형은 "쇼룸 방문"으로 고정 */
export const visitSchema = z.object({
  industry: z.enum(VISITOR_TYPES, { message: "업종을 골라 주세요" }),
  name: z.string().trim().min(1, "회사명 또는 이름을 입력해 주세요"),
  phone: z.string().regex(/^[0-9\-+ ]{9,}$/, "연락처를 숫자로 9자리 이상 입력해 주세요. 예: 010-1234-5678"),
  date1: z.string().min(1, "희망 날짜를 하나 이상 골라 주세요"),
  date2: z.string().optional(),
  slot: z.enum(TIME_SLOTS, { message: "오전 또는 오후를 골라 주세요" }),
  people: z.string().optional(),
  doors: z.array(z.string()).optional(),
  message: z.string().optional(),
  agree: z.literal(true, { message: "개인정보 수집·이용에 동의해 주세요" }),
});
export type VisitInput = z.infer<typeof visitSchema>;

export const notifySchema = z.object({
  name: z.string().trim().min(1, "이름을 입력해 주세요"),
  phone: z.string().regex(/^[0-9\-+ ]{9,}$/, "연락처를 숫자로 9자리 이상 입력해 주세요"),
  agree: z.literal(true, { message: "개인정보 수집·이용에 동의해 주세요" }),
});
export type NotifyInput = z.infer<typeof notifySchema>;
