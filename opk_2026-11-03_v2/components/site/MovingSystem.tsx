"use client";

import { useEffect, useRef } from "react";
import { loadThree } from "./three";
import { MS_MARKUP } from "./movingSystemMarkup";
import { startMovingSystem } from "./movingSystemEngine";
import "./moving-system.css";

/**
 * 「OPK 무빙 시스템」 — 바퀴 하나에서 시작해 캐리지 · 댐퍼 레일 · 문에 달리기 · 소프트 클로징까지 스크롤로 보여 주는 3D 연출.
 * 원본은 _assets/OPK 무빙 시스템 3.zip (단독 HTML). 마크업 · 스타일 · 스크립트는 그대로 옮기고 페이지 스크롤에 맞춰 돈다.
 * 모델: public/models/opk/moving/
 */
export default function MovingSystem() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dispose = () => {};
    let dead = false;
    loadThree()
      .then(() => {
        if (dead || !root.current) return;
        dispose = startMovingSystem(root.current, "/models/opk/moving/");
      })
      .catch(() => {
        const s = root.current?.querySelector("#status");
        if (s) s.textContent = "3D 모델을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.";
      });
    return () => {
      dead = true;
      dispose();
    };
  }, []);

  return <div ref={root} className="ms" dangerouslySetInnerHTML={{ __html: MS_MARKUP }} />;
}
