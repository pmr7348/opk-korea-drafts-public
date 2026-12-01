"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import RippleFeed from "./RippleFeed";

/**
 * 물결 카드 — 평소엔 그냥 사진, 처음 마우스를 올리는 순간 그 자리에 수면이 깔린다(그 뒤로는 계속 물결).
 * WebGL 화면을 처음부터 여러 개 만들지 않으려고 올릴 때 만든다. 영상이 있으면 수면 아래에서 영상이 돈다.
 */
export default function RippleCard({ href, img, video, no, tag, title, sub, tall }: { href: string; img: string; video?: string; no: string; tag: string; title: ReactNode; sub?: ReactNode; tall?: boolean }) {
  const [live, setLive] = useState(false);
  return (
    <Link href={href} className={`rpc${tall ? " rpc-tall" : ""}`} onPointerEnter={() => setLive(true)} onFocus={() => setLive(true)}>
      <span className="rpc-m">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" loading="lazy" decoding="async" />
        {live && <RippleFeed src={video ?? img} kind={video ? "video" : "image"} idle={0} strength={0.09} className="rpc-f" />}
        <span className="rpc-no">{no}</span>
      </span>
      <span className="rpc-b">
        <span className="rpc-tag">{tag}</span>
        <span className="rpc-t">{title}</span>
        {sub && <span className="rpc-s">{sub}</span>}
      </span>
    </Link>
  );
}
