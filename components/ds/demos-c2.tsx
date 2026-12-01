"use client";

import { useEffect, useRef, useState } from "react";
import { TwoWeekDatePicker } from "seed-design/ui/date-picker";
import { dateOnOrAfter, type DatePickerDate } from "@seed-design/react";
import { AttachmentField, AttachmentInput } from "seed-design/ui/attachment-field";

/**
 * 11-26 갈래 2 — 상태가 필요한 미리보기(날짜 고르기 상태 고정, 지난 날을 막지 않은 달력, 파일을 붙인 첨부 칸).
 * 모두 사이트와 같은 SEED 부품 · props(상담 신청 ConsultSteps, 파트너 문의 PartnerSteps)
 */
const ymd = (d: Date): DatePickerDate => ({ year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() });
const plus = (n: number) => new Date(Date.now() + n * 86400000);

/**
 * 날짜 상태 — 오늘을 기준으로 칸을 골라 SEED data 속성을 붙임(오늘 +1 올림, +2 초점, +5 누름), 고른 날은 오늘 +3.
 * 붙인 칸에는 오른쪽 위에 작은 번호를 달아 아래 설명 줄과 이어 줌
 */
export function DateStates() {
  const box = useRef<HTMLDivElement>(null);
  // 값을 미리 주면 달력이 그 주로 넘어가 오늘이 안 보일 수 있음 — 처음엔 비우고, 오늘 +3 칸을 한 번 눌러 고름
  const [date, setDate] = useState<DatePickerDate | undefined>(undefined);
  useEffect(() => {
    const btns0 = Array.from(box.current?.querySelectorAll<HTMLElement>(".seed-date-picker__dateButton") ?? []);
    const t0 = btns0.findIndex((b) => b.hasAttribute("data-today"));
    if (t0 >= 0) btns0[t0 + 3]?.click();
    (document.activeElement as HTMLElement | null)?.blur();
    const apply = () => {
      const btns = Array.from(box.current?.querySelectorAll<HTMLElement>(".seed-date-picker__dateButton") ?? []);
      const t = btns.findIndex((b) => b.hasAttribute("data-today"));
      if (t < 0) return;
      // 칸 오른쪽 위 구석에 작은 번호(아래 설명 줄과 같은 번호)
      const mark = (i: number, n: number, attr?: string) => {
        const b = btns[i];
        if (!b) return;
        if (attr) b.setAttribute(attr, "");
        if (b.querySelector(".dsf-c2-n")) return;
        const tag = document.createElement("i");
        tag.className = "dsf-c2-n";
        tag.setAttribute("aria-hidden", "true");
        tag.textContent = String(n);
        b.appendChild(tag);
      };
      if (t > 0) mark(t - 1, 1);
      mark(t, 2);
      mark(t + 1, 3, "data-hover");
      mark(t + 2, 4, "data-focus-visible");
      mark(t + 3, 5);
      mark(t + 5, 6, "data-active");
    };
    apply();
    const id = window.setTimeout(apply, 300);
    return () => window.clearTimeout(id);
  }, []);
  const today = ymd(new Date());
  return (
    <div ref={box} className="opk-form dsf-date dsf-c2-date">
      <p className="ct-lb" id="dsf-c2-date-st">
        방문하실 날짜
      </p>
      <TwoWeekDatePicker aria-labelledby="dsf-c2-date-st" locale="ko-KR" value={date} onValueChange={setDate} constraints={[dateOnOrAfter(today)]} />
    </div>
  );
}

/** 하지 않아요 — constraints 없이 그린 달력(지난 날이 막히지 않아 어제를 고를 수 있음) */
export function DateNoLimit() {
  const [date, setDate] = useState<DatePickerDate | undefined>(ymd(plus(-1)));
  return (
    <div className="opk-form dsf-date dsf-c2-date">
      <p className="ct-lb" id="dsf-c2-date-nl">
        방문하실 날짜
      </p>
      <TwoWeekDatePicker aria-labelledby="dsf-c2-date-nl" locale="ko-KR" value={date} onValueChange={setDate} />
    </div>
  );
}

/** 파일을 붙인 모습 — 숨은 file input 에 작은 PNG 하나를 넣고 change 를 보내 SEED 가 직접 그리게 함 */
export function AttachFilled() {
  const box = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const input = box.current?.querySelector<HTMLInputElement>("input[type=file]");
    if (!input || input.files?.length) return;
    const c = document.createElement("canvas");
    c.width = 160;
    c.height = 100;
    const g = c.getContext("2d");
    if (g) {
      g.fillStyle = "#f2f3f2";
      g.fillRect(0, 0, 160, 100);
      g.fillStyle = "#151715";
      g.fillRect(16, 24, 80, 10);
      g.fillRect(16, 44, 56, 6);
      g.fillRect(16, 58, 64, 6);
    }
    c.toBlob((b) => {
      if (!b) return;
      const dt = new DataTransfer();
      dt.items.add(new File([b], "명함.png", { type: "image/png" }));
      input.files = dt.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, "image/png");
  }, []);
  return (
    <form ref={box} className="opk-form dsf-c2-attach-one" noValidate>
      <AttachmentField name="card" label="명함" description="사진 또는 PDF (없어도 됩니다)" maxFiles={1} accept={["image/*", ".pdf"]}>
        <AttachmentInput />
      </AttachmentField>
    </form>
  );
}
