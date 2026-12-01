"use server";
import { notifySchema, visitSchema, type NotifyInput, type VisitInput } from "@/lib/visit";

const FAILED = "신청을 보내지 못했습니다. 입력한 내용은 그대로 있으니 다시 보내 주세요. 계속 안 되면 대표 전화로 연락해 주세요.";

/**
 * 쇼룸 방문 신청 · 오픈 알림 신청. 1차는 목업 응답 — 접수 담당자 · 알림 방식이 정해지면 console.log 자리를 실제 전달로 바꾼다.
 */
export async function submitVisit(input: VisitInput) {
  const parsed = visitSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: "입력하지 않은 필수 항목이나 형식이 맞지 않는 항목이 있습니다. 업종, 이름, 연락처, 희망 날짜, 시간대를 확인하고 개인정보 동의에 체크해 주세요." };
  try {
    console.log("[showroom-visit]", JSON.stringify({ type: "쇼룸 방문", ...parsed.data }));
  } catch {
    return { ok: false as const, error: FAILED };
  }
  return { ok: true as const };
}

export async function submitNotify(input: NotifyInput) {
  const parsed = notifySchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: "입력하지 않은 필수 항목이나 형식이 맞지 않는 항목이 있습니다. 이름과 연락처(숫자 9자리 이상)를 적고 개인정보 동의에 체크해 주세요." };
  try {
    console.log("[showroom-notify]", JSON.stringify(parsed.data));
  } catch {
    return { ok: false as const, error: FAILED };
  }
  return { ok: true as const };
}
