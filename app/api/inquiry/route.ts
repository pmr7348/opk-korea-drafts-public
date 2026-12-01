import { NextResponse } from "next/server";

/**
 * 상담 신청 · 파트너 문의 접수 — (가) GA-40
 * 지금은 접수 번호만 만들어 돌려준다(저장 · 담당자 알림은 연결 전). 실제 연결 때 여기서 DB · 메일 · 알림톡으로 보냄.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { kind?: string };
  const kind = body.kind === "partner" ? "P" : "C";
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const id = `OPK-${kind}${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  return NextResponse.json({ ok: true, id, stored: false });
}
