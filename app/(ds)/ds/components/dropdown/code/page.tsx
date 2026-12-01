import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "드롭다운 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Components / Dropdown", title: "드롭다운", desc: "OPK 가 만든 작은 목록 부품이에요. 브라우저 기본 select 목록 대신 써요.", where: "components/g/Dropdown.tsx",
  base: "/ds/components/dropdown",
  importCode: `import Dropdown from "@/components/g/Dropdown";`,
  examples: [
    { id: "ex-sy", title: "계산기 유리 두께", code: `<div className="sy-fields">
  <label>
    <span>유리 두께</span>
    <Dropdown className="opk-dd-sm" label="유리 두께" value={String(t)} onChange={(v) => setT(+v)} options={[8, 10, 11].map((x) => ({ value: String(x), label: String(x) }))} />
    <em>mm</em>
  </label>
</div>` },
  ],
  demo: "dd-open",
  props: [
    { name: "options", type: "{ value: string; label: string }[]", desc: "보기" },
    { name: "value / onChange", type: "string", desc: "고른 값" },
    { name: "name", type: "string", desc: "주면 숨은 input 으로 폼에 함께 보내요" },
    { name: "label", type: "string", desc: "화면 읽기용 이름" },
    { name: "placeholder", type: "string", desc: "고르기 전 글" },
    { name: "className", type: "string", desc: "opk-dd-sm 작게" },
  ],
  css: [[".opk-dd / .opk-dd-btn", "밑줄 칸 52px, 꺾쇠"], [".opk-dd-list", "흰 목록, 1px 선, 최대 420px"], [".opk-dd-list button.on", "굵게 + 초록 체크"], [".opk-dd-sm", "작게 40px"], [".sy-fields .opk-dd-sm", "계산기 칸 모양(옆 입력칸과 같게)"]],
  cssNote: "app/opk-components.css 의 「드롭다운」 묶음에 있어요(T20).",
}} />;
}
