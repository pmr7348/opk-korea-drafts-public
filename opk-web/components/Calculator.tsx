"use client";
import Link from "next/link";
import { useState } from "react";
import DoorArt from "./DoorArt";

export default function Calculator() {
  const [w, setW] = useState(1800);
  const [h, setH] = useState(2300);
  const [rail, setRail] = useState<"exposed" | "recessed">("exposed");
  const leaf = Math.round((w + 34) / 3);
  const height = h - (rail === "exposed" ? 62 : 18);
  const ok = leaf >= 600;
  const valid = w > 0 && h > 0;
  const q = `/quote?product=perfect-sliding&w=${w}&h=${h}&rail=${rail}`;

  const field = "mt-3 h-14 w-full border-b-2 border-ink bg-transparent num text-[28px] font-semibold outline-none focus:border-mountain";
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <label className="block">
          <span className="text-[15px] text-stone">개구부 폭 (mm)</span>
          <input type="number" inputMode="numeric" value={w || ""} onChange={(e) => setW(Number(e.target.value))} className={field} />
        </label>
        <label className="mt-10 block">
          <span className="text-[15px] text-stone">개구부 높이 (mm)</span>
          <input type="number" inputMode="numeric" value={h || ""} onChange={(e) => setH(Number(e.target.value))} className={field} />
        </label>
        <fieldset className="mt-10">
          <legend className="text-[15px] text-stone">상부 레일 설치 방식</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {([["exposed", "천장 노출", "− 62mm"], ["recessed", "천장 매립", "− 18mm"]] as const).map(([v, l, d]) => (
              <button key={v} type="button" onClick={() => setRail(v)} className={`border p-4 text-left transition-colors ${rail === v ? "border-ink bg-ink text-paper" : "hairline hover:border-ink"}`}>
                <span className="block font-semibold">{l}</span>
                <span className={`num text-[14px] ${rail === v ? "text-paper/60" : "text-stone"}`}>높이 {d}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <div className="bg-paper-2 p-8 md:p-10">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-[15px] text-stone">문짝 폭 × 3장</p>
              <p className="mt-2 flex items-baseline gap-1"><span className="num text-[52px] font-semibold leading-none">{valid ? leaf : "—"}</span><span className="num text-graphite">mm</span></p>
            </div>
            <div>
              <p className="text-[15px] text-stone">문 높이</p>
              <p className="mt-2 flex items-baseline gap-1"><span className="num text-[52px] font-semibold leading-none">{valid ? height : "—"}</span><span className="num text-graphite">mm</span></p>
            </div>
          </div>
          <div className={`mt-8 flex items-center gap-3 border-t hairline pt-6 text-[16px] ${ok ? "text-mountain" : "text-amber-700"}`}>
            <span className={`h-2 w-2 rounded-full ${ok ? "bg-mountain" : "bg-amber-500"}`} />
            {!valid ? "개구부 폭과 높이를 입력해 주세요" : ok ? "3연동 중문 설치 가능(문짝 폭 600mm 이상)" : "문짝 폭이 600mm보다 좁습니다. 2연동 도어나 행거 도어를 검토해 보세요"}
          </div>
          <div className="mt-8 flex justify-center"><DoorArt kind="three" open={0.35} className="h-56" /></div>
          <Link href={q} className="mt-8 flex h-14 items-center justify-center bg-mountain font-semibold text-paper hover:bg-mountain-deep">이 치수로 견적 문의</Link>
        </div>
        <p className="mt-4 text-[14px] text-stone">문짝 폭 = (개구부 폭 + 34) ÷ 3 · 문 높이 = 개구부 높이 − 62(노출) / − 18(매립). 출처: 2025 카탈로그 Perfect FG 3 Doors.</p>
      </div>
    </div>
  );
}
