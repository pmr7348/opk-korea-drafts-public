import Link from "next/link";
import Btn from "./Btn";

/**
 * 쇼룸 (일광 THE S 「OPEN CITY」 띠 + 「WHERE TO FIND US?」 참고)
 * ① 거친 종이 결 회색 띠 — 왼쪽 한 줄 · 가운데 큰 영문 두 줄 · 오른쪽 한 줄, 아래 가운데가 물방울처럼 뾰족하게 내려온다.
 * 흰 띠는 앞 구간(공간으로 찾아보기, 화면에 고정된 채)을 아래에서 덮으며 올라온다.
 * ② 어두운 사진 위 흰 상자 — 쇼룸 이름 · 주소 · 상태 · 운영, 지도 보기와 방문 신청.
 */
export default function RShowroom({
  left,
  right,
  big,
  img,
  info,
}: {
  left: [string, string];
  right: [string, string];
  big: [string, string];
  img: string;
  info: { name: string; address: string; status: string; hours: string; map: string };
}) {
  return (
    <section className="rw" aria-label="쇼룸">
      <div className="rw-band" data-rv>
        {/* 위 가장자리 — 앞 구간(공간 사진)이 물방울처럼 뾰족하게 내려와 보이도록 가운데를 파낸 흰 면 (센트레빌 아스테리움 거제 참고) */}
        <svg className="rw-notch" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C50 0 92 18 100 80C108 18 150 0 200 0V80H0Z" />
        </svg>
        <p className="rw-label">SHOWROOM</p>
        <div className="rw-l">
          <h2>{left[0]}</h2>
          <p>{left[1]}</p>
        </div>
        <p className="rw-big" aria-hidden="true">
          <span>{big[0]}</span>
          <span>{big[1]}</span>
        </p>
        <div className="rw-r">
          <p className="rw-r-h">{right[0]}</p>
          <p>{right[1]}</p>
        </div>
        <svg className="rw-drop" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H200V0C150 0 108 18 100 80C92 18 50 0 0 0Z" />
        </svg>
      </div>
      <div className="rw-find">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" />
        <div className="rw-card" data-rv>
          <h3>WHERE TO FIND US?</h3>
          <dl>
            <div>
              <dt>{info.name}</dt>
              <dd>{info.address}</dd>
            </div>
            <div>
              <dt>상태</dt>
              <dd>{info.status}</dd>
            </div>
            <div>
              <dt>운영</dt>
              <dd>{info.hours}</dd>
            </div>
          </dl>
          <div className="rw-acts">
            <Btn href="/showroom/consult" look="fill">방문 · 상담 신청</Btn>
            <Btn href={info.map} external>지도 보기</Btn>
            <Link href="/showroom" className="rw-link">
              쇼룸 안내
            </Link>
          </div>
        </div>
        <span className="rh-staged">연출 이미지</span>
      </div>
    </section>
  );
}
