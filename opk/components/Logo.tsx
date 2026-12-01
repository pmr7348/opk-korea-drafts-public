/** OPK KOREA 워드마크 (임시). 최종 로고 파일 수령 후 SVG로 교체. 원형 모티프 = 바퀴. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-label="OPK KOREA">
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="14" cy="14" r="4" fill="var(--logo-red)" />
      </svg>
      <span className="logo-word">
        OPK<span className="logo-sub">KOREA</span>
      </span>
    </span>
  );
}
