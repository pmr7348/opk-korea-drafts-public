import Link from "next/link";
import { careSteps, contact, liveMethods, nav, showroom, smoothStory, TAGLINE } from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { SECTIONS } from "@/components/m/sections";
import { DOORS, WORDS } from "@/components/mo/data";
import MoZoom from "@/components/mo/MoZoom";
import Mark from "@/components/mo/Mark";
import MoDoorRings from "@/components/mo/MoDoorRings";
import MoScatter from "@/components/mo/MoScatter";
import MoInView from "@/components/mo/MoInView";
import ConsultFab from "@/components/site/ConsultFab";

/**
 * 홈 10-29 v2 — motoya-united.co.jp 메인 결 (흰 바탕 · 굵은 한글 한 문장 · 괄호 속 색 띠 말 · 색 카드 쌓기 · 긁힌 검은 구간).
 * 레퍼런스의 「MOT( )YA」 괄호 자리 = OPK 로고 「o」 속 구멍(아래가 트인 원 = 문이 열린 자리). 줌 구간은 그 구멍 안에서 시작해 로고 전체로 빠진다.
 * 순서: 첫 화면(한 문장 + 넘어가는 사진) → 로고 줌 → 어두운 사진 구간(브랜드 글) → 고리 → 문 도면 8가지 → 소식 → 쇼룸 · 상담 → 푸터
 * 홈에서는 레이아웃의 LHeader · LFooter · 낟알 · 커서를 숨기고(html.mo-on, MoHeader 가 붙임) 이 페이지의 헤더 · 푸터를 쓴다.
 * 이전(10-29 선과 점) 홈: _assets/legacy-pages/v6/home-1029.page.tsx.txt
 */
const HERO = ["/media/generated/sliding-wide.webp", "/media/doors/stage-two-panel-sliding.jpg", "/media/generated/biparting-wide.webp", "/media/doors/stage-pocket.jpg", "/media/generated/pivot-wide.webp", "/media/doors/stage-hidden-hanger.jpg", "/media/generated/swing-wide.webp"];

/** 괄호 안 3D 부품 (투명 PNG → 잘라 줄인 webp: 롤러 분해도 · 롤러 · 레일 + 댐퍼) */
const PARTS = ["roller-exploded-v1", "roller-sculpture-v1", "soft-close-sculpture-v1"].map((n) => `/media/thumb/generated/${n}-cut.webp`);

const BODY = [
  ["1996년, 문을 움직이는", "부품을 만드는 회사로 시작했습니다."],
  ["30년 동안 문이 움직이는 방식을 연구하고,", "금형부터 가공 · 조립까지 직접 만들어 왔습니다."],
  ["문은 하루에도 몇 번씩 열고 닫는 것.", "그래서 오래, 조용히 움직여야 합니다."],
  ["이제 그 부품으로", "한국의 집에 맞는 중문을 만듭니다."],
];

// 10-29 PM: 가운데 글(화면 약 30 ~ 70%)은 비우고 양옆에 — 몇 장만 안쪽 끝이 글 줄 끝을 살짝 스침 (x · w 는 화면 폭 %, sp = 스크롤 속도 차)
const SCATTER = [
  { src: "/media/doors/perfect-sliding-2.jpg", x: 1, y: 4, w: 25, sp: -0.17 },
  { src: "/media/doors/swing-2.jpg", x: 77, y: 2, w: 18, sp: 0.1 },
  { src: "/media/doors/two-panel-sliding-4.jpg", x: 67, y: 24, w: 15, sp: 0.24, g: "r" as const }, // 10-29 PM: 공장 사진(톤이 안 맞음) → 나무결 실내 문
  { src: "/media/doors/pocket-2.jpg", x: 12, y: 40, w: 17, sp: -0.03, g: "l" as const },
  { src: "/media/generated/precision-detail.webp", x: 86, y: 40, w: 11, sp: 0.35 },
  { src: "/media/doors/hidden-hanger-2.jpg", x: 71, y: 52, w: 26, sp: -0.14 },
  { src: "/media/doors/pivot-2.jpg", x: 1, y: 60, w: 19, sp: 0.17 },
  { src: "/media/generated/mold-tooling.webp", x: 79, y: 76, w: 18, sp: -0.07 },
  { src: "/media/doors/bi-parting-sliding-2.jpg", x: 17, y: 80, w: 19, sp: 0.21 },
].map((p) => ({ ...p, src: thumb(p.src) }));

const NOTICE = [
  { tag: "SHOWROOM", when: "준비 중", title: "파주 직영 쇼룸, 오픈을 준비하고 있습니다", desc: showroom.address, href: "/showroom" },
  { tag: "LAUNCH", when: "2027 (계획)", title: "OPK 코리아, 한국 런칭을 준비합니다", desc: "맞춤 고급 중문 「OPK 시스템」", href: "/brand" },
  { tag: "DOORS", when: "예정", title: "새 문 방식이 더해질 예정입니다", desc: "본사 자료를 받은 뒤 공개", href: "/doors" },
  // 10-29 PM: 5줄로 — 사이트에 이미 있는 사실만 (방식 페이지 · 방문 상담 페이지)
  { tag: "DOORS", when: "지금", title: `문이 열리는 ${liveMethods.length}가지 방식을 소개합니다`, desc: "방식별 구조 · 어울리는 공간", href: "/doors" },
  { tag: "VISIT", when: "지금", title: "쇼룸 방문 · 상담 신청을 미리 받습니다", desc: showroom.hours, href: "/showroom/consult" },
];

// FAQ — 답은 site.ts 에 이미 있는 문장만 (smoothStory · careSteps · showroom), 질문만 FAQ 꼴로 다듬음
const FAQ = [
  { q: "바닥에 레일이 꼭 있어야 하나요?", a: smoothStory[2].a },
  { q: "세게 밀면 쾅 닫히지 않나요?", a: smoothStory[0].a },
  { q: "무거운 유리문, 열기 힘들지 않나요?", a: smoothStory[3].a },
  { q: "설치는 누가 하나요?", a: `${careSteps[1].desc} ${careSteps[2].desc}` },
  { q: "실물을 보고 고를 수 있나요?", a: `${showroom.name}이 열리면 방식별 문을 직접 열어 보고 고를 수 있습니다. 지금은 오픈을 준비하고 있습니다. 상담 시간은 ${showroom.hours}입니다.` },
];


function Btn({ href, children, sm }: { href: string; children: React.ReactNode; sm?: boolean }) {
  return (
    <Link href={href} className={`mo-btn${sm ? " sm" : ""}`}>
      <span className="mo-arrow" aria-hidden="true">
        ›
      </span>
      {children}
    </Link>
  );
}

export default function Home() {
  const zoomRows = [0, 1].map((r) =>
    Array.from({ length: 7 }, (_, i) => {
      const d = DOORS[(i * 2 + r * 3) % DOORS.length];
      const w = WORDS[(i * 2 + r * 5) % WORDS.length];
      // 세 칸에 한 번은 괄호 안에 글자 대신 3D 부품 그림
      return { src: d.photos[(i + r) % d.photos.length], kw: w.kw, img: (i + r) % 3 === 1 ? PARTS[(i + r * 2) % PARTS.length] : undefined };
    }),
  );
  const heroRow = HERO.map((src, i) => ({ src, kw: WORDS[(i * 3) % WORDS.length].kw, img: i % 3 === 2 ? PARTS[i % PARTS.length] : undefined }));

  return (
    <div className="mo">
      <MoZoom hero={heroRow} rows={zoomRows} title={["한 번 달면,", "더는 신경 쓰지", "않는 문."]} line={`${TAGLINE}.`} />
      {/* 10-29 PM: 어두운 사진 구간을 첫 화면(줌) 바로 아래로 */}
      <MoScatter photos={SCATTER}>
        {BODY.map((ln, i) => (
          <p key={i}>
            {ln.map((l, j) => (
              <span key={j}>{l}</span>
            ))}
          </p>
        ))}
        <Mark className="mos-logo" />
        <Btn href="/brand" sm>
          OPK 이야기
        </Btn>
      </MoScatter>
      {/* 10-29 PM: 고리 구간 + 색 카드 → 고리가 날아가 방식별 문 도면을 그림 (PM 추천안 1번) */}
      <MoDoorRings doors={DOORS} />

      {/* 10-29 PM: 노티스 = 큰 제목 + 화면 폭 줄 목록 (꼬리표 · 때 · 제목 · 설명 · 화살표) */}
      <section className="mon" data-tone="dark">
        {/* 10-29 PM: 왼쪽 Notice · 오른쪽 FAQ */}
        <div className="mon-col">
          <div className="mon-head">
            <h2 className="mon-h">Notice</h2>
            <Btn href="/showroom" sm>
              쇼룸 소식
            </Btn>
          </div>
          {/* FAQ 와 같은 한 줄 형식: 번호 · 제목 · 때 · 화살표 */}
          <ul className="mon-list">
            {NOTICE.map((n, i) => (
              <li key={n.title} style={{ ["--i" as string]: i }}>
                <Link href={n.href}>
                  <span className="mon-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mon-q">{n.title}</span>
                  <span className="mon-when">{n.when}</span>
                  <svg className="mon-ar" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 10h13M11 5l5 5-5 5" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mon-col">
          <div className="mon-head">
            <h2 className="mon-h">FAQ</h2>
          </div>
          <div className="mon-faq">
            {FAQ.map((f, i) => (
              <details key={f.q} name="mo-faq" style={{ ["--i" as string]: i }}>
                <summary>
                  <span className="mon-no">Q{i + 1}</span>
                  <span className="mon-q">{f.q}</span>
                  <i className="mon-plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MoInView selector=".mon-col" />
      {/* 오른쪽 아래 상담 버튼 (11/05 PM) — 상담 신청 전환 입구 */}
      <ConsultFab />
      {/* 푸터(MoFooter)는 레이아웃에서 — 10-29 v2 모든 페이지 공통 */}
    </div>
  );
}
