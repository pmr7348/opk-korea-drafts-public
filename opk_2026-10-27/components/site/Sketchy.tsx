/**
 * 사이트 공통 손그림 결 (11/06 PM) — 기준은 문 스케치(DoorSketch) · 부품 스케치(HardwareSketch):
 * 흔들리는 연필 본선 + 살짝 비껴 지나간 연한 두 번째 선, 먹색 한 가지, 면 채움 없음.
 * 반듯한 도형으로 그린 그림(체감 · 평면도 · 분해 · QR 3단계 · 재는 법 · 약도)을 이 레이어로 감싸 같은 결로 맞춘다.
 * 색 · 채움 정리는 c.css 「그래픽 통일」.  SVG 안에서 쓴다 (filter id 는 그림마다 같은 정의라 겹쳐도 결과 같음).
 */
export default function Sketchy({ children, wobble = 1, id = "skx" }: { children: React.ReactNode; wobble?: number; id?: string }) {
  return (
    <>
      <defs>
        <filter id={`${id}-a`} x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".08 .3" numOctaves="2" seed="7" result="g" />
          <feDisplacementMap in="SourceGraphic" in2="g" scale={wobble} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={`${id}-b`} x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".06 .4" numOctaves="2" seed="3" result="g" />
          <feDisplacementMap in="SourceGraphic" in2="g" scale={wobble * 1.4} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      {/* 두 번째 연필 선 — 본선에서 살짝 비껴, 가늘고 연하게 */}
      <g className="skx-under" filter={`url(#${id}-b)`} transform="translate(.8 .6)" aria-hidden="true">
        {children}
      </g>
      <g className="skx-main" filter={`url(#${id}-a)`}>
        {children}
      </g>
    </>
  );
}
