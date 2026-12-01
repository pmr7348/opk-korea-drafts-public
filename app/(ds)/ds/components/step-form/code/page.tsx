import { CodePage } from "@/components/ds/DetailPages";

export const metadata = { title: "단계형 폼 코드" };

export default function Page() {
  return <CodePage {...{
  k: "Patterns / Step form", title: "단계형 폼", desc: "상담 신청은 ConsultSteps, 파트너 문의는 PartnerSteps 하나로 들어가요. 두 폼이 ct-* 틀과 formScroll 도움 함수를 같이 써요.", where: "components/c/ConsultSteps.tsx, components/c/PartnerSteps.tsx",
  base: "/ds/components/step-form",
  importCode: `import ConsultSteps from "@/components/c/ConsultSteps";
import { focusFirstError, phoneError, scrollToEl, sendInquiry } from "@/components/site/formScroll";`,
  examples: [
    { id: "ex-page", title: "페이지에 넣기", code: `<section className="sg-sec ct-sec" aria-label="상담 신청서">
  <ConsultSteps />
</section>` },
    { id: "ex-step", title: "단계 하나", code: `<fieldset className="ct-step">
  <legend className="ct-step-h">
    <span className="ct-idx">02</span>
    <b>언제가 편하세요?</b>
    <small>날짜는 비워 둬도 돼요.</small>
  </legend>
  <div className="ct-f">…</div>
</fieldset>` },
    { id: "ex-submit", title: "보내기와 오류", text: "보내기에서 빠진 칸을 모아 errors 에 넣고, 있으면 tries 를 올려 첫 빈 칸으로 데려가요. 없으면 sendInquiry 로 보내고 접수 번호를 받아요.", code: `if (Object.keys(er).length) return setTries((n) => n + 1); // → useEffect 에서 focusFirstError(form)
const ticket = await sendInquiry("consult", e.currentTarget);
setSent({ ...snap, purpose, date: dateText(date), ticket });

{errCount > 0 && <Callout tone="critical" role="alert" className="cf-err-sum" description={\`입력이 빠진 칸이 \${errCount}개 있어요. 빨간 칸을 채워 주세요.\`} />}` },
    { id: "ex-query", title: "들어오는 주소", text: "다른 페이지에서 고른 것을 들고 들어와요: ?purpose= 상담 방법, ?door= / ?opts= 고른 문과 구성(맞춤 옵션 패널), ?topic= 신청 주제. 파트너 문의는 ?type= 업체 유형, ?memo= 문의 내용.", code: `/showroom/consult?purpose=집 방문 실측&door=밀크 라인` },
  ],
  props: [
    { name: "door", type: "string", desc: "ConsultSteps — 보고 온 문(주소 ?door= 로도)" },
    { name: "opts", type: "string", desc: "ConsultSteps — 고른 구성 한 줄" },
  ],
  css: [[".ct-layout / .ct-form / .ct-side", "4칸 틀: 폼 1 ~ 3칸, 요약 4칸(sticky)"], [".ct-step / .ct-step-h / .ct-idx", "단계와 머리"], [".ct-sum / .ct-req / .ct-submit", "요약, 남은 필수, 보내기"], [".ct-done", "접수 완료 화면"]],
  cssNote: "app/(site)/showroom-1123.css 에 있어요.",
}} />;
}
