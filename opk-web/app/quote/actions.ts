"use server";
import { quoteSchema, type QuoteInput } from "@/lib/quote";

const INVALID = "입력하지 않은 필수 항목이나 형식이 맞지 않는 항목이 있습니다. 필수 항목(*)을 모두 채우고 연락처와 이메일 형식을 확인해 주세요.";
const FAILED = "문의를 보내지 못했습니다. 입력한 내용은 그대로 있으니 다시 보내 주세요. 계속 안 되면 대표 전화나 카카오톡으로 연락해 주세요.";

/**
 * Receives a quote request. Delivery channel (email · Kakao · phone) is not decided yet,
 * so for now it validates and logs on the server. Replace the console.log with the real sender.
 */
export async function submitQuote(input: QuoteInput) {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: INVALID };
  try {
    console.log("[quote]", JSON.stringify(parsed.data));
  } catch {
    return { ok: false as const, error: FAILED };
  }
  return { ok: true as const };
}
