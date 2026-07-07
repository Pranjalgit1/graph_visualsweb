interface Props {
  isPlaying: boolean;
  currentIndex: number;
  totalSteps: number;
  speedMultiplier: number;
  onPrev: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function PlaybackBar({
  isPlaying,
  currentIndex,
  totalSteps,
  speedMultiplier,
  onPrev,
  onPlayPause,
  onNext,
  onReset,
  onSpeedChange,
}: Props) {
  const current = currentIndex + 1;
  const progress = totalSteps > 0 ? current / totalSteps : 0;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#2a3a4e] bg-gradient-to-r from-[#0f1923] via-[#141e2b] to-[#0f1923] px-5 py-2.5">
      <button onClick={onPrev} style={{ background: '#e74c3c' }} className="rounded-lg px-4 py-2 text-sm font-bold text-white">
        ⏮ Prev
      </button>
      <button onClick={onPlayPause} style={{ background: '#27ae60' }} className="rounded-lg px-4 py-2 text-sm font-bold text-white">
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>
      <button onClick={onNext} style={{ background: '#8e44ad' }} className="rounded-lg px-4 py-2 text-sm font-bold text-white">
        Next ⏭
      </button>
      <button onClick={onReset} style={{ background: '#555e6b' }} className="rounded-lg px-4 py-2 text-sm font-bold text-white">
        🔄 Reset
      </button>

      <div className="flex-1" />

      <span className="text-[11px] font-bold text-[#8e9aaf]">Speed</span>
      <input
        type="range"
        min={0.25}
        max={4}
        step={0.25}
        value={speedMultiplier}
        onChange={(e) => onSpeedChange(Number(e.target.value))}
        className="w-36 accent-[#3498db]"
      />
      <span className="w-9 text-xs font-bold text-[#f39c12]">{speedMultiplier.toFixed(1)}x</span>

      <span className="text-sm font-bold text-white">
        Step: {current} / {totalSteps}
      </span>

      <div className="h-3 w-32 overflow-hidden rounded-full bg-[#1a2332]">
        <div className="h-full bg-[#3498db] transition-all" style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
}
