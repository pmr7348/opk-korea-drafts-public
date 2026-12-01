"use client";

import { useState } from "react";
import { Chip } from "seed-design/ui/chip";
import { options, type Design } from "@/content/site";

/**
 * 갈래 3 미리보기 중 상태가 필요한 것 — 맞춤 옵션(components/site/Customize.tsx)의 옵션 묶음 하나를 같은 마크업, 같은 SEED 칩으로.
 * 3D 미리보기는 빼고 묶음만(문서 그림을 가볍게)
 */
export function CzInline({ design, methodName, only = "frame" }: { design: Design; methodName: string; only?: string }) {
  const o = options.find((x) => x.key === only) ?? options[0];
  const [v, setV] = useState<string>(design.base[o.key as "frame"]);
  return (
    <div className="cz" data-method={methodName}>
      <div className="cz-group">
        <h3>
          {o.label}
          <span>{v}</span>
        </h3>
        <Chip.RadioRoot className="cz-opts opk-chips" aria-label={o.label} value={v} onValueChange={(x) => x && setV(x)}>
          {o.items.map((it) => (
            <Chip.RadioItem key={it.name} value={it.name} variant="outlineWeak" size="large">
              {"swatch" in it && it.swatch && <span className="cz-sw" style={{ background: it.swatch }} aria-hidden="true" />}
              <Chip.Label>{it.name}</Chip.Label>
            </Chip.RadioItem>
          ))}
        </Chip.RadioRoot>
      </div>
    </div>
  );
}
