import { redirect } from "next/navigation";

/** 기획 주소 /doors/designs(?space= · ?style= · ?view=spaces) → v3 문 고르기(/doors/all, 같은 필터) */
export default async function DesignsMoved({ searchParams }: { searchParams: Promise<{ space?: string; style?: string }> }) {
  const q = await searchParams;
  const p = new URLSearchParams();
  if (q.space && q.space !== "전체") p.set("space", q.space);
  if (q.style && q.style !== "전체") p.set("style", q.style);
  redirect(`/doors/all${p.toString() ? `?${p}` : ""}`);
}
