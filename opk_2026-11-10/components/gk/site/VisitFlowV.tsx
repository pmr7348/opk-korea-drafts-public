"use client";

import { useEffect, useRef, useState } from "react";
import { showroom } from "@/content/gk/site";
import { AiBadge, Badge } from "@/design-system/custom"; // 11-26: 사진 배지 / 꼬리표 = 디자인 시스템 부품

/**
 * 11-11: 신청부터 설치까지 — 왼쪽 세로선 따라 1~4단계, 오른쪽 사진이 단계마다 바뀜.
 * 스크롤해서 단계가 화면 가운데를 지나면 · 또는 마우스를 올리면 그 단계가 켜짐. 세로선은 지금 단계까지 초록으로 채워짐
 */
// 11-17: 단계 6개 (앱과 같은 이름) — 신청 · 확인 · 상담 · 실측 예약 · 견적 · 시공 · 완료 확인
const PHOTOS = ["/media/generated/showroom-consult.webp", "/media/generated/showroom-arrive.webp", "/media/generated/showroom-try.webp", "/media/showroom/sr-homevisit.webp", "/media/generated/care-install.webp", "/media/care/p-after.webp"];

export default function VisitFlowV() {
  const [k, setK] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("li") ?? []);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setK(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const n = showroom.flow.length;
  return (
    <div className="vfv" style={{ ["--k" as string]: k, ["--n" as string]: n }}>
      <ol ref={list} className="vfv-list">
        <i className="vfv-line" aria-hidden="true" />
        {showroom.flow.map((s, i) => (
          <li key={s.title} data-i={i} className={i === k ? "on" : i < k ? "past" : undefined} onMouseEnter={() => setK(i)}>
            <span className="vfv-dot" aria-hidden="true" />
            <p className="vfv-n">{String(i + 1).padStart(2, "0")}</p>
            <h3>{s.title}</h3>
            <p className="vfv-d">{s.desc}</p>
            <dl>
              <div>
                <dt>누가</dt>
                <dd>{s.who}</dd>
              </div>
              <div>
                <dt>언제</dt>
                <dd>{s.when}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <div className="vfv-pics" aria-hidden="true">
        {PHOTOS.slice(0, n).map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p} src={p} alt="" loading="lazy" className={i === k ? "on" : undefined} />
        ))}
        <Badge as="p" className="vfv-cap">
          <b>{String(k + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")} / {showroom.flow[k]?.title}
        </Badge>
        <AiBadge className="sbx-image-note" />
      </div>
    </div>
  );
}
