import { GREEN_D, LOGO_D } from "./logo";

/** 원본 OPK 로고 (글자 = currentColor, 반원 = 초록) */
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 353 195" aria-hidden="true">
      <path d={LOGO_D} fillRule="evenodd" fill="currentColor" />
      <path d={GREEN_D} fill="#6cbd45" />
    </svg>
  );
}
