
/* ── PlayButton: 사진 위 ▶ / ■ — 터치 화면에서 3D 영상 재생 ── */
export function PlayButton({ on, label, onClick }: { on: boolean; label: string; onClick?: () => void }) {
  return (
    <button type="button" className="ods-play" aria-pressed={on} aria-label={on ? "멈추고 사진 보기" : label} onClick={onClick}>
      {on ? (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 3h6v6H3z" />
        </svg>
      ) : (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3.5 2.2 10 6l-6.5 3.8z" />
        </svg>
      )}
    </button>
  );
}
