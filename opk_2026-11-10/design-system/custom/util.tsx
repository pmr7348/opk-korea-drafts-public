export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export const Arrow = () => (
  <span className="ods-btn__arrow" aria-hidden="true">
    →
  </span>
);
