/**
 * @file ui:date-picker
 * @requires @karrotmarket/react-monochrome-icon@^1.17.0
 * @requires @seed-design/react@^3.0.0
 **/

"use client";

import {
  IconChevronDownSmallLine,
  IconChevronLeftLine,
  IconChevronRightLine,
} from "@karrotmarket/react-monochrome-icon";
import { DatePicker as SeedDatePicker } from "@seed-design/react";
import * as React from "react";
import { WheelPicker, type WheelPickerColumn } from "./wheel-picker";

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

type DatePickerSizeProps = Pick<SeedDatePicker.RootProps, "height" | "minHeight" | "maxHeight">;

// height·minHeight·maxHeight는 Continuous 스크롤 영역에만 쓰므로 ContinuousDatePicker만 받습니다.
type DatePickerSharedProps = DistributiveOmit<
  SeedDatePicker.RootProps,
  "children" | "asChild" | "monthRange" | "visibleRange" | keyof DatePickerSizeProps
>;

type ContinuousSizeConstraint =
  | (Required<Pick<SeedDatePicker.RootProps, "height">> &
      Pick<SeedDatePicker.RootProps, "minHeight" | "maxHeight">)
  | (Required<Pick<SeedDatePicker.RootProps, "minHeight">> &
      Pick<SeedDatePicker.RootProps, "height" | "maxHeight">)
  | (Required<Pick<SeedDatePicker.RootProps, "maxHeight">> &
      Pick<SeedDatePicker.RootProps, "height" | "minHeight">);

export type DatePickerCellContentRenderProps = SeedDatePicker.CellContentRenderProps;
export type DatePickerActions = SeedDatePicker.Actions;
export type DatePickerProps = DatePickerSharedProps;
export type TwoMonthDatePickerProps = DatePickerSharedProps;
export type WeekDatePickerProps = DatePickerSharedProps;
export type TwoWeekDatePickerProps = DatePickerSharedProps;
export type ContinuousDatePickerProps = DatePickerSharedProps &
  ContinuousSizeConstraint & {
    /**
     * 노출하고 이동할 수 있는 월 범위입니다. 양끝 월을 포함합니다.
     * 생략하면 `yearRange.start`의 1월부터 `yearRange.end`의 12월까지 노출합니다.
     */
    monthRange?: SeedDatePicker.RootProps["monthRange"];
  };

type DatePickerImplementationProps = DatePickerSharedProps &
  DatePickerSizeProps & {
    visibleRange: SeedDatePicker.RootProps["visibleRange"];
    monthRange?: SeedDatePicker.RootProps["monthRange"];
  };

function renderWheelPicker({
  rootProps,
  columns,
}: SeedDatePicker.WheelRenderProps): React.ReactNode {
  const wheelPickerColumns: readonly WheelPickerColumn[] = columns;

  return <WheelPicker {...rootProps} columns={wheelPickerColumns} />;
}

/**
 * 11-27 OPK: 키보드로 달력에 처음 들어올 때 고를 수 없는 날(지난 날)에 초점이 놓이던 것 → 오늘, 없으면 고를 수 있는 첫날로 옮김.
 * SEED 는 처음 초점을 보이는 범위의 첫날로 두고 바꾸는 설정이 없어서, 들어오는 순간만 감싸개에서 처리(a11y-issues-1126)
 */
function moveOffUnavailable(e: React.FocusEvent<HTMLDivElement>) {
  const t = e.target as HTMLElement;
  if (!t.hasAttribute("data-date-picker-date") || t.getAttribute("aria-disabled") !== "true") return;
  if (!t.matches(":focus-visible")) return; // 키보드로 들어올 때만(마우스로 지난 날을 눌렀을 때는 그대로)
  const grid = t.closest<HTMLElement>("[role=grid]") ?? e.currentTarget;
  if (e.relatedTarget && grid.contains(e.relatedTarget as Node)) return; // 날짜 칸끼리 화살표로 옮길 때는 그대로
  const all = Array.from(grid.querySelectorAll<HTMLElement>("[data-date-picker-date]"));
  const from = all.indexOf(t);
  const ok = all.filter((c) => c.getAttribute("aria-disabled") !== "true");
  const to = all.indexOf(ok.find((c) => c.hasAttribute("data-today")) ?? ok[0]);
  if (from < 0 || to <= from) return;
  // SEED 의 화살표 처리로 옮겨야 SEED 의 초점 상태(focusedDate)와 화면이 맞음 — 오른쪽 화살표를 칸 수만큼
  // 한 칸씩 — SEED 가 다시 그려 초점을 옮긴 뒤 다음 화살표(한꺼번에 보내면 모두 같은 칸 기준이 됨)
  let left = to - from;
  const step = () => {
    if (left-- <= 0) return;
    const cur = document.activeElement;
    if (!cur || !grid.contains(cur)) return;
    cur.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", code: "ArrowRight", bubbles: true, cancelable: true }));
    window.requestAnimationFrame(() => window.setTimeout(step, 0));
  };
  window.setTimeout(step, 0);
}

const DatePickerImplementation = React.forwardRef<HTMLDivElement, DatePickerImplementationProps>(
  ({ visibleRange, ...props }, ref) => (
    <SeedDatePicker.Root ref={ref} {...props} visibleRange={visibleRange} onFocus={moveOffUnavailable}>
      <SeedDatePicker.Header
        leftIcon={<IconChevronLeftLine />}
        rightIcon={<IconChevronRightLine />}
        headerIcon={<IconChevronDownSmallLine />}
      />
      <SeedDatePicker.Wheel>{renderWheelPicker}</SeedDatePicker.Wheel>
      <SeedDatePicker.Calendar
        leftIcon={<IconChevronLeftLine />}
        rightIcon={<IconChevronRightLine />}
      />
    </SeedDatePicker.Root>
  ),
);
DatePickerImplementation.displayName = "DatePickerImplementation";

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>((props, ref) => (
  <DatePickerImplementation ref={ref} {...props} visibleRange="month" />
));
DatePicker.displayName = "DatePicker";

export const TwoMonthDatePicker = React.forwardRef<HTMLDivElement, TwoMonthDatePickerProps>(
  (props, ref) => <DatePickerImplementation ref={ref} {...props} visibleRange="twoMonths" />,
);
TwoMonthDatePicker.displayName = "TwoMonthDatePicker";

export const WeekDatePicker = React.forwardRef<HTMLDivElement, WeekDatePickerProps>(
  (props, ref) => <DatePickerImplementation ref={ref} {...props} visibleRange="week" />,
);
WeekDatePicker.displayName = "WeekDatePicker";

export const TwoWeekDatePicker = React.forwardRef<HTMLDivElement, TwoWeekDatePickerProps>(
  (props, ref) => <DatePickerImplementation ref={ref} {...props} visibleRange="twoWeeks" />,
);
TwoWeekDatePicker.displayName = "TwoWeekDatePicker";

export const ContinuousDatePicker = React.forwardRef<HTMLDivElement, ContinuousDatePickerProps>(
  (props, ref) => <DatePickerImplementation ref={ref} {...props} visibleRange="continuous" />,
);
ContinuousDatePicker.displayName = "ContinuousDatePicker";

/**
 * This file is a snippet from SEED Design, helping you get started quickly with @seed-design/* packages.
 * You can extend this snippet however you want.
 */
