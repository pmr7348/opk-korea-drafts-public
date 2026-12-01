import { site } from "@/lib/site";
import t from "@/messages/ko";
import { PhoneIcon } from "./Header";

/** 모바일 하단 고정: 전화·견적 문의 (모든 화면에서 보이게, PRD 3.2 공통 규칙) */
export default function MobileCallBar() {
  return (
    <div className="mobile-bar">
      <a href={site.phoneHref} className="mobile-bar-call">
        <PhoneIcon /> {t.mobileBar.call}
      </a>
      <a href="/contact" className="mobile-bar-quote">
        {t.mobileBar.quote}
      </a>
    </div>
  );
}
