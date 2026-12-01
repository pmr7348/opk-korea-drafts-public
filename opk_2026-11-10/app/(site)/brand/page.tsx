import type { Metadata } from "next";
import Link from "next/link";
import { systemParts, consultTerms } from "@/content/site";
import MoZoom from "@/components/mo/MoZoom";
import { DOORS, WORDS } from "@/components/mo/data";
import "../brand-mo.css";
import BChronFlow from "@/components/b/BChronFlow";
import RParts from "@/components/r/RParts";
import BEditorial from "@/components/b/BEditorial";
import BPromise from "@/components/b/BPromise";
import ScrollVars from "@/components/r/ScrollVars";
import CoverFx from "@/components/r/CoverFx";
import "../home-r.css";
import "../brand-story.css";
import "../brand-plus.css"; // 11-18 dasom-v2: 신뢰 구간 · 부품 번호 (home-r · brand-story 뒤에 와야 함)
import "../brand-flow.css"; // 11-18: gak 몰입형 연대기 · 편집 구간

export const metadata: Metadata = { title: "OPK 이야기 | OPK" };

/**
 * 11-11: 브랜드 › OPK 이야기 — 메인과 다른 새 포맷.
 * ① 문 두 짝(OPK | STORY)이 스크롤로 양쪽으로 열리며 사진 · 한 문장 (BOpen)
 * ② 세로로 내리면 옆으로 흐르는 연대기 1993 → 2026, 진행 막대 · 연도 눈금, 끝에서 문이 열림 (BChron)
 * ③ 문 한 짝은 네 가지로 — 입체로 벌어지는 네 겹 (RParts, #system · 예전 #smooth 링크도 여기로)
 * ④ 회사 · 끝까지 책임 두 갈래 ⑤ 끝 화면(쇼룸 · 상담)
 * 연혁 1993 · 2003 · 2007 은 OPK 공식 사이트(opk.cc 企业历程) 기준, 1996 · 2026 외는 본사 확인 전 (가)
 */
const PART_EN = ["Frame", "Glass", "Motion", "Handle"];

/** 11-18: gak 연도별 실사(media/chron) · 「그래서」 한 줄 */
const CHRON = [
  { y: "1993", en: "Handmade", t: "손으로 만든 첫 롤러", d: "창업자가 손으로 슬라이딩 롤러를 만들고 첫 국가 특허를 받았어요.", img: "/media/chron/c1993.webp", so: "롤러 같은 작은 부품부터 OPK가 만들어요." },
  { y: "1996", en: "Founded", t: "청두에 세운 부품 회사", d: "쓰촨 청두에 공장을 세우고 문을 움직이는 부품 회사로 시작했어요.", img: "/media/chron/c1996.webp" }, // 07 #5 #6: 1993 「그래서」와 겹치는 줄 뺌
  { y: "2000", en: "Zhongshan", t: "부품 공장이 모인 중산으로", d: "광둥 중산으로 공장을 옮겼어요. 금속 겉면에 막을 입혀 녹을 막는 설비도 이때 갖췄어요.", img: "/media/chron/c2000.webp", so: "표면 처리도 직접 해요. 습기가 있어도 잘 녹슬지 않아요." },
  { y: "2007", en: "Brand", t: "OPK라는 이름", d: "OPK 상표를 등록하고 이듬해 브랜드를 정식으로 내놓았어요.", img: "/media/chron/c2007.webp" },
  { y: "2009", en: "Damping", t: "끝에서 천천히", d: "모든 롤러에 끝에서 천천히 멈추는 장치를 넣었어요.", img: "/media/chron/c2009.webp", so: "세게 밀어도 끝에서 속도를 줄여 천천히 멈춰요." },
  // 2017 「그래서」 줄은 시험 규격(기관 · 규격명)을 받으면 넣음 — (가) PH-0xx 시험 규격
  { y: "2017", en: "Europe", t: "독일에 세운 OPK Europe", d: "독일 트로이스도르프에 OPK Europe을 세우고 유럽 시장에 나섰어요.", img: "/media/chron/c2017.webp" },
  { y: "2022", en: "Perfect System", t: "보이지 않는 시스템", d: "장치를 모두 숨긴 Perfect System을 내놓았어요. 한 짝을 밀면 최대 10짝이 함께 움직여요.", img: "/media/chron/c2022.webp", so: "레일과 장치가 문틀 안에 숨어 보이지 않아요." },
  { y: "2026", en: "Korea", t: "OPK 코리아", d: "한국 법인 OPK 코리아를 세웠어요.", img: "/media/chron/c2026.webp", so: "A/S 접수는 OPK 코리아가, 실측과 설치는 OPK 마스터가 맡아요." }, // 07 #8 #9: 쇼룸 이야기는 Now 카드에서 한 번
];

/** 첫 시작 사진 줄 (opk_2026-10-29_v2 홈과 같은 짜임) — 가운데 줄은 방식별 큰 사진, 위아래 줄은 방식 사진 · 세 칸에 한 번은 괄호 속 3D 부품 */
const HERO = ["/media/generated/sliding-wide.webp", "/media/doors/stage-two-panel-sliding.jpg", "/media/generated/biparting-wide.webp", "/media/doors/stage-pocket.jpg", "/media/generated/pivot-wide.webp", "/media/doors/stage-hidden-hanger.jpg", "/media/generated/swing-wide.webp"];
const PARTS = ["roller-exploded-v1", "roller-sculpture-v1", "soft-close-sculpture-v1"].map((n) => `/media/thumb/generated/${n}-cut.webp`);
const ZOOM_ROWS = [0, 1].map((r) =>
  Array.from({ length: 7 }, (_, i) => {
    const d = DOORS[(i * 2 + r * 3) % DOORS.length];
    const w = WORDS[(i * 2 + r * 5) % WORDS.length];
    return { src: d.photos[(i + r) % d.photos.length], kw: w.kw, img: (i + r) % 3 === 1 ? PARTS[(i + r * 2) % PARTS.length] : undefined };
  }),
);
const HERO_ROW = HERO.map((src, i) => ({ src, kw: WORDS[(i * 3) % WORDS.length].kw, img: i % 3 === 2 ? PARTS[i % PARTS.length] : undefined }));

export default function BrandPage() {
  return (
    <div className="bs">
      {/* 11-16: 첫 시작 = opk_2026-10-29_v2 홈 첫 부분 — 큰 한 문장 + 넘어가는 사진 → 사진 · (괄호 말) 줄로 빠지며 로고 「o」 속으로 → 로고 + 한 문장 */}
      <MoZoom hero={HERO_ROW} rows={ZOOM_ROWS} title={["한 번 달면,", "더는 신경 쓰지", "않는 문."]} line="OPK는 문을 움직이는 부품부터 만들어요." /* 07 #1: 홈 h1 · RParts와 겹치지 않고 연대기로 이어지게, 375px 한 줄 */ />

      {/* 11-18: 밝은 가로 연대기 → gak 어두운 몰입형(가운데 카드 크게 · 연도별 실사 · 「그래서」 한 줄) */}
      <BChronFlow
        intro={{ k: "OPK SINCE 1996", t: ["롤러 하나에서", "시작한 30년"], d: "창업자가 손으로 만든 롤러 하나가 150개 국가와 지역에 공급하는 시스템이 됐어요. 옆으로 넘겨 보세요." }}
        items={CHRON}
      />

      {/* 11-16: 잡지 결 두 쪽 — 큰 문장 · 비대칭 사진 · 세로 설명, 들여 쓴 문단 · 엇갈린 사진 */}
      {/* 11-18: 잡지 결 두 쪽(BMag) → gak 편집 구간(NOT LOUDER, BUT SOFTER · MADE BY HAND …) */}
      <BEditorial />

      {/* 07 #11: 예전 /brand#smooth 링크(방식 · 디자인 상세, 메인)는 「움직이는 장치」가 있는 네 가지 구간으로 */}
      <div id="smooth" />

      <RParts title={["문 한 짝을 이루는", "네 가지"]} lead="OPK는 네 가지를 처음부터 하나의 시스템으로 설계해요." items={systemParts.map((p, i) => ({ en: PART_EN[i] ?? p.key, name: p.b2c.name, desc: p.b2c.desc }))} />

      {/* 11-18 dasom-v2: gak 소비자 관점 신뢰 구간 — 숫자로 보는 약속(가안) · 일반 중문과 비교 · 달고 난 뒤의 약속 */}
      <BPromise />

      {/* 11-18: 「회사 · 끝까지 책임」 두 칸 바로가기(.bnx) 뺌 — 두 페이지는 메뉴(브랜드)로 들어감 (gak 과 같음) */}

      <section className="be" data-rv aria-label="쇼룸 오픈 안내">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/generated/gallery-wide.webp" alt="" loading="lazy" />
        <div className="be-in">
          <p className="be-k">OPK SHOWROOM / PAJU</p>
          <h2>
            {/* 11-19 A: 열기 전 쇼룸을 명령형으로 권하지 않음 */}
            쇼룸이 열리기 전에도
            <br />
            <b>상담할 수 있어요</b>
          </h2>
          <p>파주 쇼룸은 오픈 준비 중이에요. 상담을 신청하면 {consultTerms.reply} 연락드리고, 오픈 일정도 먼저 알려 드려요.</p>
          <div className="be-acts">
            <Link href="/showroom/consult">상담 신청 →</Link>
            <Link href="/doors">문 방식 전체 보기</Link>
          </div>
        </div>
      </section>

      <ScrollVars />
      <CoverFx />
    </div>
  );
}
