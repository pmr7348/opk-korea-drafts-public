"use client";

import { useState } from "react";
import { resources } from "@/content/site";
import { ChipTabsList, ChipTabsRoot, ChipTabsTrigger } from "seed-design/ui/chip-tabs";

/**
 * 자료실 목록 — 분류 칩으로 거르기 + 표(넓은 화면) / 한 줄 카드(폰) (QA 11-23 enterprise-resources #2 #3)
 * 내려받기 주소는 아직 없음(결정 필요: 실제 파일 경로) — 준비되면 r.href 를 받아 연결
 */
export default function ResourceList() {
  const cats = ["전체", ...Array.from(new Set(resources.map((r) => r.cat)))];
  const [cat, setCat] = useState("전체");
  const list = cat === "전체" ? resources : resources.filter((r) => r.cat === cat);

  return (
    <>
      <div className="rl-bar">
        {/* 11-23: SEED ChipTabs — 하나만 고르는 분류 탭(화살표 키 이동) */}
        <ChipTabsRoot className="dl-chiptabs" value={cat} onValueChange={(v) => setCat(v)} variant="neutralSolid" size="medium">
          <ChipTabsList aria-label="자료 분류">
            {cats.map((c) => (
              <ChipTabsTrigger key={c} value={c}>
                {c}
              </ChipTabsTrigger>
            ))}
          </ChipTabsList>
        </ChipTabsRoot>
      </div>
      <p className="dl-count" aria-live="polite">
        {cat === "전체" ? "전체" : cat} <b>{list.length}</b>건
      </p>
      <table className="bd-table rl-table">
        <thead>
          <tr>
            <th scope="col">번호</th>
            <th scope="col">분류</th>
            <th scope="col">자료</th>
            <th scope="col">형식</th>
            <th scope="col">받기</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r, i) => (
            <tr key={r.title}>
              <td className="n">{list.length - i}</td>
              <td className="c">
                <span className="bd-cat">{r.cat}</span>
              </td>
              <td className="t">{r.title}</td>
              <td className="f">{r.format} · {r.size}</td>
              <td className="s">
                {r.ready && r.url ? (
                  // 바깥 링크(OPK Europe 원본 카탈로그) · 영상 = 새 창, 사이트 안 PDF = 바로 받기
                  <a className="sbx-link rl-get" href={r.url} {...(r.url.startsWith("http") || r.format === "영상" ? { target: "_blank", rel: "noopener" } : { download: "" })}>
                    {r.url.startsWith("http") || r.format === "영상" ? "보기 ↗" : "내려받기"}
                  </a>
                ) : (
                  <span className="bd-wait">준비 중</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
