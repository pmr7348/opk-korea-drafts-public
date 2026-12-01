"use client";

import { useEffect, useRef, useState } from "react";
import { TwoWeekDatePicker } from "seed-design/ui/date-picker";
import { dateOnOrAfter, type DatePickerDate } from "@seed-design/react";
import { ResponsiveSidePanelBody, ResponsiveSidePanelContent, ResponsiveSidePanelRoot } from "seed-design/ui/responsive-side-panel";
import Dropdown from "@/components/g/Dropdown";
import Customize, { initialSel, type CzSel } from "@/components/site/Customize";
import type { Design } from "@/content/site";

/**
 * 부품 상세 4묶음(선택 칩 · 날짜 고르기 · 파일 첨부 · 옆 패널 · 푸터 · 드롭다운) 중 상태가 필요한 미리보기 — 사이트와 같은 부품 · props
 */

/** 날짜 고르기 — 상담 신청(ConsultSteps)과 같은 2주 달력, 오늘 이전은 막음 */
export function DateDemo({ pick = false }: { pick?: boolean }) {
  const now = new Date();
  const today: DatePickerDate = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
  const later = new Date(now.getTime() + 3 * 86400000);
  const [date, setDate] = useState<DatePickerDate | undefined>(pick ? { year: later.getFullYear(), month: later.getMonth() + 1, day: later.getDate() } : undefined);
  return (
    <div className="opk-form dsf-date">
      <p className="ct-lb" id="dsf-date-lb">
        방문하실 날짜
      </p>
      <TwoWeekDatePicker aria-labelledby="dsf-date-lb" locale="ko-KR" value={date} onValueChange={setDate} constraints={[dateOnOrAfter(today)]} />
    </div>
  );
}

/** 드롭다운 — 엔터프라이즈 시스템(SystemPlus) 유리 두께와 같은 쓰임 */
export function DropdownDemo({ open = false }: { open?: boolean }) {
  const [t, setT] = useState("10");
  const box = useRef<HTMLDivElement>(null);
  // 펼친 모습 장면 — 실제 버튼을 한 번 눌러 목록을 엶(같은 마크업 · 키보드 동작 그대로)
  useEffect(() => {
    if (open) box.current?.querySelector<HTMLButtonElement>(".opk-dd-btn")?.click();
  }, [open]);
  return (
    <div ref={box} className={`dsf-dd${open ? " dsf-dd-open" : ""}`}>
      <div className="sy-fields dsf-dd-fields">
        <label className="dsf-dd-row">
          <span>유리 두께</span>
          <Dropdown className="opk-dd-sm" label="유리 두께" value={t} onChange={setT} options={[8, 10, 11].map((x) => ({ value: String(x), label: String(x) }))} />
          <em>mm</em>
        </label>
      </div>
    </div>
  );
}

/** 옆 패널 — 디자인 상세 「맞춤 옵션」(CustomizePanel)과 같은 SEED ResponsiveSidePanel 을 열어 둔 모습 */
export function PanelDemo({ design, methodName }: { design: Design; methodName: string }) {
  const [sel, setSel] = useState<CzSel>(() => initialSel(design));
  const [open, setOpen] = useState(true);
  return (
    <div className="dsf-panel">
      <button type="button" className="czp-fixed dsf-czp-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
        맞춤 옵션
      </button>
      <ResponsiveSidePanelRoot open={open} onOpenChange={setOpen} sidePanelRootProps={{ size: "small" }}>
        <ResponsiveSidePanelContent className="opk-czp" layerIndex={93} title="나만의 문으로" description="프레임과 유리, 손잡이, 간살을 고르면 상담 신청서에 그대로 담깁니다." showHandle>
          <ResponsiveSidePanelBody>
            <Customize design={design} methodName={methodName} value={sel} onChange={setSel} />
          </ResponsiveSidePanelBody>
        </ResponsiveSidePanelContent>
      </ResponsiveSidePanelRoot>
    </div>
  );
}
