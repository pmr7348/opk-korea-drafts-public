"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DayEveImg, DayEveToggle } from "@/components/c/DayEve";

/**
 * 11-26 /ds 브랜드 2차 — 원칙 03 Real(실물처럼)을 문서 화면에도
 * HeroDoor: 첫 화면 넷째 칸의 3D 열림 영상(사이트 /media/motion 그대로). 움직임 줄이기면 멈춘 그림만
 * DoorStrip: 실제 문 사진 4장 + 사이트의 아침 / 저녁 토글(같은 부품, 같은 기억값)
 * Band: 개요 머리 — 첫 화면과 같은 검정 띠 + 4칸 격자선 + 묶음 링크
 */

const DOORS = [
  { slug: "perfect-sliding", en: "Perfect Sliding", name: "퍼펙트 슬라이딩 도어", how: "여러 짝이 한쪽으로 겹쳐 열려요" },
  { slug: "hidden-hanger", en: "Hidden Hanger", name: "행거도어", how: "바닥 레일 없이 천장에 매달려 움직여요" },
  { slug: "pocket", en: "Pocket", name: "포켓도어", how: "문짝이 벽 안으로 들어가 숨어요" },
  { slug: "pivot", en: "Pivot", name: "피벗도어", how: "문 가운데 축을 기준으로 돌아 열려요" },
];

export function HeroDoor() {
  const v = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const d = DOORS[i];
  return (
    <figure className="ds-hero-door">
      <div className="ds-hero-door-media">
        {still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/media/motion/${d.slug}-poster.jpg`} alt={`${d.name} 3D 그림`} />
        ) : (
          <video
            ref={v}
            key={d.slug}
            src={`/media/motion/${d.slug}.mp4`}
            poster={`/media/motion/${d.slug}-poster.jpg`}
            autoPlay
            muted
            playsInline
            preload="metadata"
            aria-label={`${d.name}가 열리는 3D 영상`}
            onEnded={() => setI((x) => (x + 1) % DOORS.length)}
          />
        )}
        <span className="ds-hero-door-note">3D 연출</span>
      </div>
      <figcaption>
        <span className="ds-hero-door-k">
          <small>
            {String(i + 1).padStart(2, "0")} / {String(DOORS.length).padStart(2, "0")}
          </small>
          <span className="ds-hero-door-dots" role="group" aria-label="문 바꾸기">
            {DOORS.map((x, k) => (
              <button key={x.slug} type="button" aria-label={x.name} aria-pressed={k === i} onClick={() => setI(k)} />
            ))}
          </span>
        </span>
        <b>{d.en}</b>
        <span className="ds-hero-door-how">{d.how}</span>
      </figcaption>
    </figure>
  );
}

export function DoorStrip() {
  return (
    <div className="ds-doors">
      <div className="ds-doors-bar">
        <p>
          아래 토글은 사이트의 <Link href="/ds/components/day-eve">아침 / 저녁</Link> 부품 그대로예요. 여기서 바꾸면 사이트 사진도 같이 바뀌어요.
        </p>
        <DayEveToggle />
      </div>
      <ul>
        {DOORS.map((d) => (
          <li key={d.slug}>
            <Link href={`/doors/${d.slug}`}>
              <figure>
                <DayEveImg src={`/media/generated/looks/${d.slug}-d1.webp`} alt={`${d.name} 디자인 사진`} />
                <span className="ds-doors-note">AI 연출 이미지</span>
              </figure>
              <small>{d.en}</small>
              <b>{d.name}</b>
              <span>{d.how}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
