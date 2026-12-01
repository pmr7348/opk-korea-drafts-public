import { Callout, Code, DoDont, H2, P, PageHead, Preview, Table } from "@/components/ds/blocks";
import MotionInView from "@/components/c/MotionInView";
import { MOTION } from "@/content/motion";

export const metadata = { title: "움직임" };

const DOORS = [
  ["perfect-sliding", "퍼펙트 슬라이딩"],
  ["pocket", "포켓"],
  ["folding", "폴딩"],
  ["swing", "여닫이"],
] as const;

export default function Motion() {
  return (
    <>
      <PageHead k="Foundations / Motion" title="움직임" desc="OPK 문은 끝에서 천천히 멈춰요. 화면의 움직임도 빨리 시작해서 부드럽게 멈추는 한 가지 곡선을 써요." />

      <H2 id="easing">곡선과 시간</H2>
      <Table
        head={["이름", "값", "쓰는 곳"]}
        rows={[
          ["기본 곡선", <code key="a">cubic-bezier(.2, .7, .2, 1)</code>, "등장, 사진 확대, 서랍 메뉴 — 빨리 시작해 천천히 멈춤"],
          ["짧게", "0.2 ~ 0.3초", "색, 밑줄, 화살표 4px 이동"],
          ["보통", "0.4 ~ 0.6초", "사진 전환(아침 / 저녁), 3D 영상 나타남"],
          ["길게", "0.9 ~ 1.2초", "구간 등장(아래에서 위로), 카드 사진 확대"],
        ]}
      />
      <Code lang="css">{`--ease: cubic-bezier(0.2, 0.7, 0.2, 1);
.card img { transition: transform 1.2s var(--ease); }
.card a:hover img { transform: scale(1.05); }`}</Code>

      <H2 id="door">3D 열림</H2>
      <P>문 사진에 올리면(폰은 화면 가운데에 오면) 그 방식대로 문이 열리는 3D 영상이 나와요. Blender로 만든 방식별 영상 8개를 모든 문 카드가 함께 써요.</P>
      <Preview label="방식별 3D 열림 영상 — 화면에 들어오면 반복 재생, 0.8배 속도" className="ds-motion">
        {DOORS.filter(([k]) => MOTION[k]).map(([k, n]) => (
          <figure key={k}>
            <MotionInView src={MOTION[k].src} poster={MOTION[k].poster} label={`${n} 여닫는 모습`} className="ds-motion-v" />
            <figcaption>{n}</figcaption>
          </figure>
        ))}
      </Preview>

      <H2 id="patterns">쓰는 곳</H2>
      <Table
        head={["움직임", "언제", "값"]}
        rows={[
          ["구간 등장", "화면에 들어올 때 한 번", "아래 24px → 제자리, 0.9 ~ 1.1초, 카드마다 0.08초씩 늦게"],
          ["사진 확대", "카드에 올릴 때", "1.05배, 1.2초"],
          ["3D 열림", "문 카드에 올릴 때 / 폰은 화면 가운데", "영상이 0.4초에 걸쳐 나타남"],
          ["아침 / 저녁", "토글을 바꿀 때", "저녁 사진이 0.6초에 걸쳐 겹침"],
          ["화살표", "링크에 올릴 때", "오른쪽 4px, 0.35초"],
        ]}
      />

      <H2 id="reduced">움직임 줄이기</H2>
      <Callout title="꼭 지켜요">
        기기에서 「움직임 줄이기」를 켠 사람에게는 3D 영상을 재생하지 않고 사진만 보여 주고, 등장과 전환 효과를 끕니다. <code>@media (prefers-reduced-motion: reduce)</code>
      </Callout>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "의미가 있을 때만", text: "문이 어떻게 열리는지, 무엇이 바뀌었는지 알려 줄 때 움직여요." },
          { ok: false, title: "튀는 움직임", text: "튕김(bounce), 회전, 반복 깜빡임은 OPK의 조용한 결과 맞지 않아요." },
        ]}
      />
    </>
  );
}
