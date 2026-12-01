import Link from "next/link";
import { bannerImage, consultTerms, designs, liveMethods, manufacturing, showroom, smoothStory, SPACE_INFO, SPACES, TAGLINE } from "@/content/site";
import GSpaces from "@/components/g/GSpaces";
import Btn from "@/components/r/Btn";
import ScrollVars from "@/components/r/ScrollVars";
import GCount from "@/components/g/GCount";
import GTitle from "@/components/g/GTitle";
import GDoorPhotos from "@/components/g/GDoorPhotos";
import GSlides, { type Slide } from "@/components/g/GSlides";
import "./home-g.css";

/**
 * 홈 v3 (2026-10-28) — nice.co.kr 참고. 모든 구간이 화면 전체 4칸 격자(양옆 여백 10% + 4칸)에 맞춰 놓인다.
 * 첫 화면(격자 칸마다 흰 막이 걷히며 영상) → 큰 문장 | 설명 + 숫자 4칸 → 칸 조각 사진이 모여 한 장으로 → 두 번째 문장
 * → 꽉 찬 사진 슬라이드(문 방식 4가지) → 「왜 부드럽지」 4칸 → 직접 만드는 4단계 사진 칸 → 쇼룸(NEWS 자리) → 상담 줄(STOCK 자리)
 * v2(Mars) 홈: _assets/legacy-pages/v3/home-v2.page.tsx.txt
 */
/** 「직접 만듭니다」 칸마다 스크롤 속도 — 칸끼리 엇갈려 움직인다(GParallax). 사진은 틀 안에서 반대로 조금 */
const MAKE_SPEED = [0.08, -0.07, 0.15, -0.11];
/** 사진에 올리고 있으면 문이 열리듯 차례로 바뀌는 사진들 — 같은 톤의 연출 사진만 (실제 공장 사진은 색감 · 비율이 달라 뺌) */
// 11-25: 만드는 과정 = 소비자 눈높이 연출 컷(설계 / 금형 / 가공 / 조립과 검사), 「왜 부드럽지」 사진과 겹치지 않게
const MAKE_POOL = manufacturing.map((m) => m.photo);
/** 「왜 부드럽지」 칸에 올리면 차오르는 사진 — 칸마다 다른 장면 (content의 photo는 01 · 04가 같아서) */
// 이유 카드 사진 — 같은 페이지의 슬라이드 · 만드는 과정 사진과 겹치지 않게, 내용에 맞는 컷으로 (QA 11-23 시각 V2)
//  01 쾅 안 닫힘 = 롤러 · 댐퍼, 02 한 짝만 밀면 다 = 연동 문, 03 바닥 레일 없음 = 행거, 04 가벼움 = 롤러 정밀
// 11-23 기획 반영: 기획 홈 「왜 이렇게 부드럽지?」 사진(끝에서 멈춤 · 연동 · 바닥 레일 없음 · 롤러)
const WHY_PHOTOS = ["/media/smooth/soft-close.webp", "/media/smooth/synchro.webp", "/media/smooth/flat-floor.webp", "/media/smooth/roller.webp"];

// 11-23: 문 방식 8가지 모두(예전 4가지만) — 사이트 전체에서 방식 개수를 같게. 큰 영문은 두 줄로 나눔(한 단어면 Door 를 붙임)
const enLines = (en: string): [string, string] => {
  const w = en.split(" ");
  return w.length > 1 ? [w[0], w.slice(1).join(" ")] : [en, "Door"];
};

export default function Home() {
  const slides: Slide[] = liveMethods.map((m) => ({ href: `/doors/${m.slug}`, img: bannerImage[m.slug], en: enLines(m.en), name: m.name, desc: m.lead }));

  return (
    <div className="hg">
      {/* 첫 화면 — 사진 판은 왼쪽 끝 ~ 4칸 끝까지(오른쪽 여백 칸은 비움), 흰 칸들이 하나씩 위로 걷힌다 */}
      <section className="hg-hero" aria-label="OPK">
        <div className="hg-hero-pane">
          <video className="hg-hero-v" src="/media/hero.mp4" poster="/media/hero-poster.jpg" autoPlay muted loop playsInline aria-hidden="true" />
          <div className="g4 hg-hero-txt">
            <h1 className="hg-hero-en" aria-label={TAGLINE}>
              <span>Doors that</span>
              <span>move quietly</span>
            </h1>
            <p className="hg-hero-ko">
              끝에서 천천히 멈추도록 만든 문
              <br />
              1996년부터 문을 움직이는 부품을 만든 회사가 이제 한국에서 문을 달아 드려요.
            </p>
            {/* 11-23: 첫 화면에서 할 일 하나 (QA home#6) */}
            <div className="hg-hero-act">
              <Btn href="/doors" look="light">
                문 방식 보기
              </Btn>
            </div>
          </div>
        </div>
        <div className="hg-mask" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>
        <Marks />
      </section>

      {/* 큰 문장 | 설명, 아래 숫자 4칸 */}
      <section className="hg-sec">
        <div className="g4 hg-state" data-rv>
          <GTitle className="g-h2" lines={["OPK는 30년 동안", "문이 움직이는 방식을 만들어요"]} />
          <p className="g-p">
            1996년, 문을 움직이는 부품 회사로 시작했어요. 연구부터 조립까지 한 공장에서 30년 동안 직접 만들어 온 회사가, 이제 그 부품으로 한국의 집에 맞는 중문을
            만들어요. 여는 방식과 유리, 프레임, 손잡이를 공간에 맞춰 고르고, {showroom.name}에서 직접 밀어 본 뒤 정해요.
          </p>
        </div>
        <div className="g4 hg-stats">
          <p className="hg-grp">회사</p>
          <p className="hg-grp">제품</p>
          <div className="hg-stat">
            <p>부품 회사로 시작</p>
            <strong>
              <small>Since</small>
              <GCount to={1996} ms={1800} />
            </strong>
          </div>
          <div className="hg-stat">
            <p>직접 만들어 온 시간</p>
            <strong>
              <GCount to={30} />
              <small>년</small>
            </strong>
          </div>
          <div className="hg-stat">
            <p>여는 방식</p>
            <strong>
              <GCount to={liveMethods.length} />
              <small>가지</small>
            </strong>
          </div>
          <div className="hg-stat">
            <p>직영 쇼룸</p>
            <strong>
              파주<small>{showroom.status}</small>
            </strong>
          </div>
        </div>
      </section>

      {/* 칸 조각 사진 → 스크롤하면 어긋난 조각들이 모여 한 장이 된다 */}
      <section className="hg-strip" data-sp aria-hidden="true">
        <div className="hg-strip-stage">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="hg-piece" style={{ ["--i" as string]: i }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/generated/gallery-wide.webp" alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="hg-sec hg-sec-2">
        <div className="g4 hg-state" data-rv>
          <GTitle className="g-h2 g-h2-s" lines={["우리 집 입구엔,", "어떻게 열리는 문이 좋을까요?"]} />
          <p className="g-p">한쪽으로 겹쳐 열리는 연동 중문부터 가운데로 도는 피벗까지, 우리 집 입구에 맞는 움직임을 먼저 고르세요.</p>
        </div>
      </section>

      <GSlides slides={slides} />

      {/* 왜 이렇게 부드럽지 — 4칸 */}
      <section className="hg-sec" id="why">
        <div className="g4 hg-head">
          <GTitle className="g-h2 g-h2-s" lines={["왜 이렇게 부드럽지?", "답은 문 안의 부품에 있어요"]} />
          <div className="hg-head-r">
            <Btn href="/brand#smooth">OPK 이야기 보기</Btn>
          </div>
        </div>
        <ol className="g4 hg-why">
          {/* 5번째 「닫힐 때 덜 흔들려요」는 본사 확인 전(가)이라 4칸 격자에 맞춰 4개만 */}
          {smoothStory.slice(0, 4).map((s, i) => (
            <li key={s.q} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <figure className="hg-why-ph" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={WHY_PHOTOS[i] ?? s.photo} alt="" loading="lazy" />
              </figure>
              <span className="g-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.q}</h3>
              <p>{s.a}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 직접 만드는 4단계 — 칸마다 사진, 높이를 엇갈리게 */}
      <section className="hg-sec hg-make-sec">
        <div className="g4 hg-head">
          <GTitle className="g-h2 g-h2-s" lines={["부품부터 문까지,", "한곳에서 직접 만들어요"]} />
          <div className="hg-head-r">
            <Btn href="/brand/company">회사 소개</Btn>
          </div>
        </div>
        <ul className="g4 hg-make">
          {manufacturing.map((m, i) => (
            <li key={m.title} data-rv style={{ ["--d" as string]: `${i * 0.15}s` }}>
              <div className="hg-make-in" data-speed={MAKE_SPEED[i % MAKE_SPEED.length]}>
                <GDoorPhotos src={m.photo} alt={m.alt} note={m.ai ? "AI 연출 이미지" : undefined} pool={[...MAKE_POOL.slice(i * 2), ...MAKE_POOL.slice(0, i * 2)]} speed={-0.09} />
                <span className="g-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 11-23 기획 반영: 공간마다 어울리는 문 (기획 홈 RSpaceTabs → v3 칩 탭 + 4칸) */}
      <section className="hg-sec" id="spaces">
        <div className="g4 hg-head">
          <GTitle className="g-h2 g-h2-s" lines={["공간마다", "어울리는 문이 달라요"]} />
          <div className="hg-head-r">
            <Btn href="/doors">공간별 문 보기</Btn>
          </div>
        </div>
        <GSpaces
          spaces={SPACES.map((sp) => {
            const info = SPACE_INFO[sp];
            const all = designs.filter((d) => d.space === sp);
            const seen = new Set<string>();
            const first = all.filter((d) => !seen.has(d.method) && seen.add(d.method));
            return {
              name: sp,
              en: info.en,
              lead: info.lead,
              tips: info.tips,
              img: `/media/space/${info.slug}.webp`,
              href: `/doors/spaces/${info.slug}`,
              designs: [...first, ...all.filter((d) => !first.includes(d))].map((d) => ({
                href: `/doors/${d.method}/${d.slug}`,
                title: d.name,
                method: liveMethods.find((m) => m.slug === d.method)?.name ?? "",
                img: d.image.src,
                motion: d.method,
              })),
            };
          })}
        />
      </section>

      {/* 쇼룸 — nice의 NEWS 자리: 큰 영문 + 2~3칸 줄 목록 + 네모 버튼 */}
      <section className="hg-sec hg-news" id="showroom">
        <div className="g4">
          <GTitle className="hg-word" lines={["Showroom"]} />
          <ul className="hg-rows">
            <li>
              <a href={showroom.map} target="_blank" rel="noreferrer">
                <small>{showroom.name}</small>
                <span>{showroom.address} / 지도 보기</span>
                <Arrow />
              </a>
            </li>
            <li>
              <Link href="/showroom">
                <small>{showroom.status}</small>
                <span>오픈하면 직접 밀어 보세요. 끝에서 천천히 멈추는 느낌은 직접 밀어 봐야 알 수 있어요.</span>
                <Arrow />
              </Link>
            </li>
            <li>
              <Link href="/showroom/consult">
                <small>{showroom.hours}</small>
                <span>사진과 치수만 있으면 상담할 수 있어요. 우리 집에 맞는 방식과 예상 가격을 알려 드려요.</span>
                <Arrow />
              </Link>
            </li>
          </ul>
          <div className="hg-rows-btn">
            <Btn href="/showroom">파주 쇼룸 보기</Btn>
          </div>
        </div>
      </section>

      {/* 상담 줄 — nice의 STOCK 자리 */}
      <section className="hg-sec hg-stock">
        <div className="g4">
          <div className="hg-stock-in">
            <div className="hg-stock-top">
              <GTitle lines={["상담부터 설치까지", "이렇게 진행해요"]} />
              <Link href="/showroom/consult" className="hg-stock-big" aria-label="상담 신청">
                Consult
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                  <path d="M4 12L12 4M5 4h7v7" />
                </svg>
              </Link>
            </div>
            <p className="hg-stock-txt">
              상담은 무료예요. 집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. 상담을 신청하면 {consultTerms.reply} 연락드리고, 실측부터 설치까지는 2~3주쯤
              걸려요.
            </p>
            <div className="hg-stock-bot">
              <Link href="/enterprise/contact">건설사 / 브랜드 파트너 문의 →</Link>
              <span>
                <b>●</b> {consultTerms.fee} / {showroom.hours}
              </span>
            </div>
          </div>
        </div>
      </section>

      <ScrollVars />
    </div>
  );
}

/** 격자선 위 + 표시 (nice 첫 화면의 십자 무늬) — 구간 아래 경계, 선 5개 자리 */
function Marks() {
  return (
    <div className="g-marks" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

function Arrow() {
  return (
    <svg className="hg-arr" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}
