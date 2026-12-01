import { Callout, DoDont, H2, P, PageHead, Table } from "@/components/ds/blocks";
import MotionInView from "@/components/c/MotionInView";
import { MOTION } from "@/content/motion";

export const metadata = { title: "사진과 3D 연출" };

const Pic = ({ src, cap, badge = "AI 연출 이미지" }: { src: string; cap: string; badge?: string }) => (
  <figure className="ds-pic">
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={cap} loading="lazy" />
      {badge && <span className="ds-pic-badge">{badge}</span>}
    </div>
    <figcaption>{cap}</figcaption>
  </figure>
);

export default function Imagery() {
  return (
    <>
      <PageHead k="Brand / Imagery" title="사진과 3D 연출" desc="OPK 사진은 문이 주인공이에요. 밝은 나무 바닥과 흰 벽의 조용한 집, 그 안에서 문이 어떻게 보이고 어떻게 열리는지를 보여 줘요." />

      <H2 id="photo">문 사진</H2>
      <div className="ds-pic-row">
        <Pic src="/media/thumb/generated/looks/perfect-sliding-d3.webp" cap="드레스룸 / 퍼펙트 슬라이딩 / 블랙 슬림" />
        <Pic src="/media/thumb/generated/looks/folding-d2.webp" cap="드레스룸 / 폴딩 / 밀크 라인" />
        <Pic src="/media/thumb/generated/looks/pocket-d2.webp" cap="드레스룸 / 포켓 / 블랙 슬림" />
      </div>
      <Table
        head={["항목", "규칙"]}
        rows={[
          ["구도", "눈높이, 35mm 안팎, 세로선 똑바로. 문이 화면 가운데 1/3에 오도록(카드 4:5로 잘려도 문이 보이게)"],
          ["공간", "흰 벽, 밝은 오크 바닥, 짐 적은 실내. 사람, 글자, 로고 없음"],
          ["빛", "낮: 왼쪽 창에서 들어오는 부드러운 자연광 / 저녁: 2700K 실내등과 창밖 해 진 뒤 하늘"],
          ["문", "디자인 이름과 같은 프레임 색, 유리, 간살, 손잡이. 「밀크 라인」에 검정 프레임 사진 금지"],
          ["카드 비율", "4:5(카드), 4:3(공간 큰 사진), 16:9(띠)"],
        ]}
      />

      <H2 id="day-eve">아침과 저녁</H2>
      <P>같은 문을 낮과 저녁 두 장으로 보여 줘요. 저녁 사진은 낮 사진을 원본으로 조명만 바꿔, 문 모양과 구도가 그대로예요. 디자인 32장과 공간 6장이 있어요.</P>
      <div className="ds-pic-row two">
        <Pic src="/media/thumb/generated/looks/swing-d3.webp" cap="아침" />
        <Pic src="/media/thumb/generated/looks-eve/swing-d3.webp" cap="저녁" />
      </div>

      <H2 id="motion">3D 열림</H2>
      <P>문이 열리는 방식은 사진 대신 3D 영상으로 보여 줘요. 회색 빈 방, 검정 프레임, 정면 약간 비스듬히. 방식별 8개를 Blender로 만들어 모든 문 카드가 함께 써요.</P>
      <div className="ds-pic-row">
        {(["two-panel-sliding", "pivot", "hidden-hanger"] as const).map((k) => (
          <figure key={k} className="ds-pic">
            <div>
              <MotionInView src={MOTION[k].src} poster={MOTION[k].poster} className="ds-motion-v" />
              <span className="ds-pic-badge">3D 연출</span>
            </div>
            <figcaption>{k === "two-panel-sliding" ? "2연동 슬라이딩" : k === "pivot" ? "피벗" : "행거"}</figcaption>
          </figure>
        ))}
      </div>

      <H2 id="label">표시</H2>
      <Callout title="만든 사진은 꼭 밝혀요">
        AI로 만든 사진에는 오른쪽 아래 「AI 연출 이미지」, 3D 영상에는 「3D 연출」 배지를 붙여요. 공장, 사람, 실제 시공 현장처럼 보이는 사진은 AI로 만들지 않아요. 실제 사진이 필요한 자리(회사 소개, 엔터프라이즈, 시공 사례)는 실제 사진이 올 때까지 비워 두거나 그림으로 대신해요. 예외는 하나예요. 홈 「한곳에서 직접 만들어요」의 만드는 과정 4컷은 소비자 눈높이 연출로 AI가 만들었고(11-25), 배지를 꼭 달아요. 실제 공장 사진은 회사 소개 쪽에 둬요.
      </Callout>
      <Table
        head={["배지", "모양", "쓰는 곳"]}
        rows={[
          [<span key="a" className="ds-pic-badge static">AI 연출 이미지</span>, "검정 62% 바탕 + 흰 12px 글, 오른쪽 아래", "AI로 만든 사진"],
          [<span key="b" className="ds-pic-badge static">3D 연출 / 포켓 여는 모습</span>, "같은 모양, 영상이 나올 때 바뀜", "3D 열림 영상"],
          [<span key="c" className="ds-pic-badge static">연출 이미지</span>, "같은 모양", "쓰지 않음(11-25) — 기획 연출 사진도 AI 로 만들었으면 「AI 연출 이미지」"],
        ]}
      />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "이름과 맞는 사진", text: "디자인 이름의 프레임 색, 유리가 사진 속 문과 같아야 해요." },
          { ok: false, title: "가짜 현장 사진", text: "AI로 만든 공장, 직원, 시공 장면은 실제처럼 보이므로 쓰지 않아요." },
          { ok: true, title: "같은 문, 다른 시간", text: "아침과 저녁은 같은 문, 같은 구도로 짝을 맞춰요." },
          { ok: false, title: "같은 사진 반복", text: "한 페이지 안에서 같은 사진을 두 번 쓰지 않아요." },
        ]}
      />
    </>
  );
}
