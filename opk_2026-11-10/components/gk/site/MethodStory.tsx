import { cardImage, getMethod, methodTalk } from "@/content/gk/site";
import { SubBox, SubSecHead, SubSplit } from "@/components/gk/site/sub";
import { SubLink } from "@/components/gk/site/SubBtn";
import FeelIcon from "@/components/gk/site/FeelIcon";
import MotionInView from "@/components/gk/site/MotionInView";
import { methodGuide } from "@/content/gk/methodGuide";
import { feelMotion } from "@/content/gk/motion";

/**
 * 시안 a-2 (11-19): 커머스 구조로 바꾸면서 예전 「방식 페이지」(/doors/[method]) 설명을 디자인 상세 아래로 옮김.
 * 방식 페이지는 이제 디자인 목록이라, 「이 방식은 어떤 문인지」는 디자인을 고른 뒤 그 디자인 상세에서 이어 읽음.
 * - MethodIntro: 「○○는 이런 문이에요」 (설명 · 성질 · 한눈에 보기)
 * - MethodFeel: 「매일 쓰면 느끼는 차이」 (체감 세 줄, 3D 있으면 3D)
 * 나머지(움직임 · 미리 볼 점 · 비교)는 MethodGuide · CompareMethods 를 그대로 씀.
 */

/** 이름 끝 글자 받침에 따라 「은 / 는」 (예: 포켓도어는) */
export const josaEunNeun = (w: string) => {
  const c = w.trim().slice(-1).charCodeAt(0);
  return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0 ? "은" : "는";
};

export function MethodIntro({ slug }: { slug: string }) {
  const m = getMethod(slug);
  if (!m) return null;
  const g = methodGuide[slug];
  return (
    <SubSplit title={`${m.name}${josaEunNeun(m.name)} 이런 문이에요`} img={cardImage[slug]}>
      <p>{m.smooth}</p>
      <ul className="mg-nature">
        {m.nature.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <SubBox
        title="한눈에 보기"
        rows={[
          { k: "어울리는 공간", v: m.fits.join(" / ") },
          { k: "고르는 것", v: "프레임 색, 유리, 손잡이, 간살, 스마트 기능" },
          { k: "가격", v: g ? g.price : "공간과 구성에 따라 상담 때 알려 드려요" },
        ]}
      />
      <p>
        <SubLink href="/brand#smooth">문을 움직이는 장치 보기</SubLink>
      </p>
    </SubSplit>
  );
}

export function MethodFeel({ slug }: { slug: string }) {
  const talk = methodTalk[slug];
  if (!talk) return null;
  const feel3d = [0, 1, 2].every((k) => feelMotion(slug, k));
  return (
    <section className="px-sec mfeel">
      <SubSecHead title="매일 쓰면 느끼는 차이" note="문을 열고 닫을 때 달라지는 세 가지예요" link={{ href: "/enterprise/system", label: "전문가용 사양" }} />
      <ul className="mfeel-list">
        {talk.feel.map((x, i) => (
          <li key={x.v} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
            {feel3d ? (
              <figure className="fi fi-3d">
                <MotionInView className="fi-video" trigger="hover" {...feelMotion(slug, i)!} />
              </figure>
            ) : (
              <FeelIcon g={x.g} />
            )}
            <p className="mfeel-k">
              <em>{String(i + 1).padStart(2, "0")}</em>
            </p>
            <h3>
              {x.k} <b>{x.v}</b>
            </h3>
            <p className="mfeel-s">{x.s}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
