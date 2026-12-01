import Link from "next/link";
import { DoDont, H2, P, PageHead, Table } from "@/components/ds/blocks";

export const metadata = { title: "서체" };

export default function Typeface() {
  return (
    <>
      <PageHead k="Brand / Typeface" title="서체" desc="영문과 숫자는 기하학적이고 조용한 Satoshi, 한글은 읽기 편한 Pretendard예요. 두 서체를 한 줄에 이어 써서 한 목소리처럼 보이게 해요." />

      <H2 id="satoshi">Satoshi</H2>
      <div className="ds-type-spec">
        <p style={{ fontFamily: "Satoshi", fontWeight: 400, fontSize: "clamp(48px, 7vw, 96px)", lineHeight: 1, letterSpacing: "-0.045em", color: "#111" }}>Aa Doors 1996</p>
        <p style={{ fontFamily: "Satoshi", fontSize: 18, color: "#555d6d", letterSpacing: "0.02em" }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p>
      </div>
      <Table
        head={["굵기", "보기", "쓰는 곳"]}
        rows={[
          ["400 Regular", <span key="a" style={{ fontFamily: "Satoshi", fontWeight: 400, fontSize: 28, color: "#111", letterSpacing: "-0.03em" }}>Showroom</span>, "영문 큰 제목(홈 첫 화면, Showroom, Consult), 큰 숫자"],
          ["500 Medium", <span key="b" style={{ fontFamily: "Satoshi", fontWeight: 500, fontSize: 16, color: "#111", letterSpacing: ".04em" }}>FOUR PARTS</span>, "영문 라벨(구간 위 작은 글)"],
          ["700 Bold", <span key="c" style={{ fontFamily: "Satoshi", fontWeight: 700, fontSize: 22, color: "#111" }}>100,000 회</span>, "숫자 강조"],
        ]}
      />

      <H2 id="pretendard">Pretendard</H2>
      <div className="ds-type-spec">
        <p style={{ fontFamily: "'Pretendard Variable', Pretendard", fontWeight: 700, fontSize: "clamp(32px, 4vw, 54px)", lineHeight: 1.25, letterSpacing: "-0.04em", color: "#111" }}>한 번 달면, 더는 신경 쓰지 않는 문</p>
        <p style={{ fontFamily: "'Pretendard Variable', Pretendard", fontSize: 16, lineHeight: 1.7, color: "#2a3038" }}>세게 밀어도 끝에서 천천히 멈춰요. 쇼룸에서 직접 밀어 보고, 우리 집에 맞는 방식을 함께 정해요.</p>
      </div>
      <P>한글 제목은 700, 본문은 400, 버튼과 라벨은 600이에요. 가변 글꼴(Variable)이라 굵기마다 파일을 따로 받지 않아요.</P>

      <H2 id="pairing">함께 쓰기</H2>
      <div className="ds-type-pair">
        <small style={{ fontFamily: "Satoshi", fontWeight: 500, letterSpacing: ".04em", color: "#437d17" }}>LIVING ROOM</small>
        <b style={{ fontFamily: "'Pretendard Variable', Pretendard", fontSize: 32, letterSpacing: "-0.035em", color: "#111" }}>거실</b>
        <p style={{ color: "#555d6d" }}>가장 오래 머무는 곳이에요. 입구가 넓다면 여러 짝으로 크게 여는 문이 어울려요.</p>
      </div>
      <P>
        영문 라벨 → 한글 제목 → 설명 순서가 OPK의 기본 묶음이에요. 크기와 토큰은 <Link href="/ds/foundations/typography">파운데이션 / 글자</Link>에서 볼 수 있어요.
      </P>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "영문은 짧게, 라벨로", text: "LIVING ROOM, FOUR PARTS처럼 한글 제목을 돕는 작은 라벨로 써요." },
          { ok: false, title: "영문이 정보를 대신함", text: "영문 라벨만 있고 한글 제목이 없으면 무엇인지 알 수 없어요." },
          { ok: true, title: "큰 영문은 한 화면에 하나", text: "Doors that move quietly, Showroom처럼 페이지의 얼굴이 되는 한 곳에만 크게 써요." },
          { ok: false, title: "다른 서체 섞기", text: "명조, 손글씨 같은 서체를 더하지 않아요." },
        ]}
      />
    </>
  );
}
