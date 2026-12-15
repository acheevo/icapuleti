export default function MotionButton({ play, pause }: { play: string; pause: string }) {
  return (
    <button className="motion-button" type="button" data-play={play} data-pause={pause} hidden>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M4 3h4v14H4zm8 0h4v14h-4z" />
        <path d="M5 2l13 8-13 8z" />
      </svg>
    </button>
  );
}
