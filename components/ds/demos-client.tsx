"use client";

import { useState } from "react";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";
import { TabsList, TabsRoot, TabsTrigger } from "seed-design/ui/tabs";
import { TextField, TextFieldInput, TextFieldTextarea } from "seed-design/ui/text-field";
import { Checkbox } from "seed-design/ui/checkbox";
import { SelectContent, SelectGroup, SelectItem, SelectRoot, SelectTrigger } from "seed-design/ui/select";
import { Callout } from "seed-design/ui/callout";
import { Badge } from "seed-design/ui/badge";
import CompareToggle from "@/components/c/CompareToggle";

/** /ds 미리보기(iframe)용 — 사이트와 같은 SEED 부품 · 같은 className */

export function ChipTabsDemo() {
  const [v, setV] = useState("전체");
  return (
    <>
      <p className="dsf-label">공간 거르기 (/doors/all) — 누르면 고른 칩이 잉크로 채워져요</p>
      <div className="dsf-row">
        <ChipTabsRoot className="dl-chiptabs" value={v} onValueChange={setV} variant="neutralSolid" size="medium">
          <ChipTabsList aria-label="공간">
            {["전체", "거실", "방 사이", "드레스룸", "욕실", "현관", "주방"].map((s) => (
              <ChipTabsTrigger key={s} value={s}>
                {s}
              </ChipTabsTrigger>
            ))}
          </ChipTabsList>
        </ChipTabsRoot>
      </div>
      <p className="dsf-label">아침 / 저녁 (두 개짜리 칩 탭)</p>
      <div className="dsf-row">
        <ChipTabsRoot className="dl-chiptabs" defaultValue="day" variant="neutralSolid" size="medium">
          <ChipTabsList aria-label="사진 시간">
            <ChipTabsTrigger value="day">아침</ChipTabsTrigger>
            <ChipTabsTrigger value="eve">저녁</ChipTabsTrigger>
          </ChipTabsList>
        </ChipTabsRoot>
      </div>
    </>
  );
}

export function TabsDemo() {
  const [v, setV] = useState("methods");
  return (
    <>
      <p className="dsf-label">보기 바꾸기 (/doors) — 화살표 키로 이동해요</p>
      <div className="dsf-row">
        <TabsRoot className="dl-tabs-seed" value={v} onValueChange={setV}>
          <TabsList aria-label="보기">
            <TabsTrigger value="methods">
              여는 방식 <small>8</small>
            </TabsTrigger>
            <TabsTrigger value="designs">
              디자인 <small>32</small>
            </TabsTrigger>
          </TabsList>
        </TabsRoot>
      </div>
    </>
  );
}

export function TextFieldDemo() {
  return (
    <form className="opk-form dsf-col" onSubmit={(e) => e.preventDefault()} noValidate>
      <TextField label="이름" showRequiredIndicator name="name">
        <TextFieldInput placeholder="예) 홍길동" />
      </TextField>
      <TextField label="휴대폰 번호" description="일정 안내를 문자로 보내 드려요" showRequiredIndicator invalid errorMessage="휴대폰 번호를 다시 확인해 주세요. 예) 010-1234-5678" name="phone" defaultValue="010-12">
        <TextFieldInput type="tel" />
      </TextField>
      <TextField label="하고 싶은 말" name="memo">
        <TextFieldTextarea placeholder="예) 거실과 주방 사이에 중문을 달고 싶어요." />
      </TextField>
    </form>
  );
}

export function CheckboxDemo() {
  return (
    <form className="opk-form dsf-col" onSubmit={(e) => e.preventDefault()} noValidate>
      <Checkbox label="개인정보 수집과 이용에 동의해요 (필수)" tone="brand" size="large" />
      <Checkbox label="상담 결과를 문자로 받을게요" tone="brand" size="large" defaultChecked />
      <Checkbox label="개인정보 수집과 이용에 동의해요 (필수)" tone="brand" size="large" invalid />
      <Checkbox label="사용할 수 없는 항목" tone="brand" size="large" disabled />
    </form>
  );
}

/* ── 4단계 ── */

const METHODS = ["퍼펙트 슬라이딩 도어", "2연동 슬라이딩 도어", "양개 슬라이딩 도어", "포켓도어", "행거도어", "폴딩도어", "피벗도어", "여닫이도어"];

export function SelectDemo() {
  return (
    <form className="opk-form dsf-col" onSubmit={(e) => e.preventDefault()} noValidate>
      <SelectRoot name="method" label="관심 있는 문 방식">
        <SelectTrigger placeholder="아직 모르겠어요" />
        <SelectContent>
          <SelectGroup>
            {METHODS.map((m) => (
              <SelectItem key={m} value={m} label={m} />
            ))}
          </SelectGroup>
        </SelectContent>
      </SelectRoot>
    </form>
  );
}

export function CalloutDemo() {
  return (
    <div className="opk-form dsf-col">
      <Callout tone="critical" className="cf-err-sum" description="입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요." />
      <Callout tone="neutral" description="상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요." />
    </div>
  );
}

export function BadgeDemo() {
  return (
    <>
      <p className="dsf-label">SEED Badge — 상태 표시</p>
      <div className="dsf-row">
        <Badge tone="neutral" variant="weak">
          오픈 준비 중
        </Badge>
        <Badge tone="brand" variant="weak">
          상담 무료
        </Badge>
        <Badge tone="neutral" variant="solid">
          NEW
        </Badge>
      </div>
      <p className="dsf-label">사진 위 표시 — AI 연출 이미지 / 3D 연출</p>
      <div className="dsf-row">
        <figure style={{ position: "relative", width: 240, aspectRatio: "4 / 5", margin: 0, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/thumb/generated/looks/pocket-d2.webp" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <figcaption className="sg-note">AI 연출 이미지</figcaption>
        </figure>
        <figure style={{ position: "relative", width: 240, aspectRatio: "4 / 5", margin: 0, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/motion/pocket-poster.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <figcaption className="sg-note">3D 연출 / 포켓 여는 모습</figcaption>
        </figure>
      </div>
    </>
  );
}

export function CompareDemo({ items }: { items: { id: string; name: string }[] }) {
  return (
    <>
      <p className="dsf-label">+ 를 눌러 담으면 화면 아래에 비교함이 나타나요 (최대 3개)</p>
      <div className="dsf-row">
        {items.map((it) => (
          <span key={it.id} style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 14px", boxShadow: "inset 0 0 0 1px #dcdee3" }}>
            {it.name}
            <CompareToggle id={it.id} name={it.name} inline />
          </span>
        ))}
      </div>
    </>
  );
}
