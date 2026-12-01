"use client";

import { useEffect, useRef } from "react";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 11-17: 브랜드 편집 구간 (레퍼런스 liet.co.kr) — 격자를 벗어난 잡지 같은 배치.
 * 블록 1: 큰 세로 사진(왼쪽, 아래로 내려감) + 작은 가로 사진(오른쪽 위) + 영문 소제목 · 두 줄 카피 · 설명.
 * 블록 2: 반대로 — 글(왼쪽) · 큰 가로 사진(오른쪽).  모서리에 천천히 도는 원형 문구.
 * 스크롤하면 요소마다 다른 속도로 움직인다(data-speed, --y). 사진은 Codex 연출 (_assets/sources/image-codex/editorial).
 */
const CIRCLE = "CLOSE SOFTLY / OPK SYSTEM / SINCE 1996 / MADE IN-HOUSE / "; // 07 #15: 지금 부품은 공장에서 만듦

export default function BEditorial() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const s = ref.current;
    if (!s || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(s.querySelectorAll<HTMLElement>("[data-speed]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        const c = (r.top + r.height / 2 - vh / 2) / vh; // 화면 가운데 기준 -1 … 1
        el.style.setProperty("--y", `${(c * Number(el.dataset.speed) * 100).toFixed(1)}px`);
      });
      s.style.setProperty("--rot", `${(window.scrollY * 0.06).toFixed(1)}deg`);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  return (
    <section ref={ref} className="bed" aria-label="OPK가 만드는 문">
      <div className="bed-b1">
        <figure className="bed-tall" data-rv>
          <div data-speed="0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-close.webp" alt="손끝으로 유리문을 조용히 닫는 모습" loading="lazy" />
          </div>
        </figure>
        <figure className="bed-wide" data-rv>
          <div data-speed="-0.6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-light.webp" alt="물결 유리를 지난 빛이 벽에 남긴 줄무늬" loading="lazy" />
          </div>
        </figure>
        <div className="bed-copy bed-copy1" data-rv>
          <div data-speed="-0.25">
            <p className="bed-en">Not louder, but softer.</p>
            <h2>
              화려한 문보다,
              <br />
              <em>조용히 닫히는 문을.</em>
            </h2>
            <p className="bed-d">
              OPK는 장식보다 매일 여닫을 때 가볍고 조용한 것을 먼저 챙겨요.{" "}
              <br />
              <b>그래서 30년 동안 문을 움직이는 부품부터 만들어 왔어요.</b>
            </p>
          </div>
        </div>
        <div className="bed-ring" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="bed-ring-p" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1 -156 0" />
            </defs>
            <text>
              <textPath href="#bed-ring-p" textLength="486" lengthAdjust="spacing">{CIRCLE}</textPath>
            </text>
            {/* 11-17: 가운데 롤러(바퀴) — 홈 파인 바퀴 · 베어링 볼 · 축. 문구와 함께 스크롤만큼 굴러간다 */}
            <g className="bed-wheel">
              <circle cx="100" cy="100" r="52" className="w-tire" />
              <circle cx="100" cy="100" r="45" className="w-groove" />
              <circle cx="100" cy="100" r="30" className="w-rim" />
              {Array.from({ length: 10 }, (_, i) => {
                const a = (i / 10) * Math.PI * 2;
                return <circle key={i} cx={(100 + Math.cos(a) * 22).toFixed(2)} cy={(100 + Math.sin(a) * 22).toFixed(2)} r="4.2" className="w-ball" />;
              })}
              <circle cx="100" cy="100" r="13" className="w-hub" />
              <circle cx="100" cy="100" r="5" className="w-axle" />
              <path d="M100 48v8M100 144v8M48 100h8M144 100h8" className="w-tick" />
            </g>
          </svg>
        </div>
      </div>

      <div className="bed-b2">
        <div className="bed-copy bed-copy2" data-rv>
          <div data-speed="0.3">
            <p className="bed-en">Designed for your space.</p>
            <h2>
              문 자리부터 재고
              <br />
              <em>방식을 정해요</em>
            </h2>
            <p className="bed-d">
              입구의 폭과 높이, 옆 벽의 여유, 바닥 상태까지 살펴요.{" "}
              <br />
              그다음 우리 집에 맞는 중문 종류를 함께 정해요.{" "}
              <br />
              집 방문 실측은 30,000원이고, 설치하면 그만큼 빼 드려요. {/* 07 #13 (가) PH-011 */}
            </p>
          </div>
        </div>
        <figure className="bed-room" data-rv>
          <div data-speed="-0.4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-room.webp" alt="빛이 드는 방 사이에 반쯤 열린 슬림 유리문" loading="lazy" />
          </div>
          <AiBadge as="figcaption" />
        </figure>
      </div>

      {/* 블록 3 — 엇갈린 사진 셋 + 편집 숫자 */}
      <div className="bed-b3">
        <div className="bed-copy bed-copy3" data-rv>
          <div data-speed="-0.2">
            <p className="bed-en">Made in-house, made to last.</p>
            <h2>
              롤러와 레일도
              <br />
              <em>OPK가 만들어요</em>
            </h2>
            <p className="bed-d">롤러와 레일처럼 문 안과 위에 숨은 부품, 그리고 프레임을 OPK가 설계하고 만들어요. 실측과 설치는 OPK 마스터(OPK 교육을 마친 시공 기사)가 맡아요.</p>
          </div>
        </div>
        <figure className="bed-s1" data-rv>
          <div data-speed="0.55">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-roller.webp" alt="정밀 롤러를 손으로 살펴보는 모습" loading="lazy" />
          </div>
          <figcaption className="bed-vcap">
            <b>롤러</b>
            <span>바퀴와 베어링</span>
          </figcaption>
        </figure>
        <figure className="bed-s2" data-rv>
          <div data-speed="-0.35">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-profile.webp" alt="알루미늄 프레임 단면" loading="lazy" />
          </div>
          <figcaption className="bed-vcap">
            <b>프레임</b>
            <span>레일과 문틀</span>
          </figcaption>
        </figure>
        <figure className="bed-s3" data-rv>
          <div data-speed="0.25">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/editorial/ed-measure.webp" alt="입구 폭을 재는 설치 장면" loading="lazy" />
          </div>
          <figcaption className="bed-vcap">
            <b>실측과 설치</b>
            <span>시공 기사가 직접</span>
          </figcaption>
        </figure>
        <ul className="bed-nums" data-rv>
          <li>
            <b>30</b>
            <span>년, 문을 움직이는 부품을 만든 시간</span>
          </li>
          <li>
            <b>150</b>
            <span>개 국가와 지역에 공급</span>
          </li>
          <li>
            <b>10</b>
            <span>짝까지 함께 움직이는 Perfect System</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
