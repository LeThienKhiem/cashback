import { useEffect, useMemo, useRef, useState } from "react";
import { WHEEL_ITEMS } from "../data/constants";

const WheelScreen = ({ maxWager, onBack, onComplete }) => {
  const [wager, setWager] = useState(Math.min(50, maxWager));
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [resultLabel, setResultLabel] = useState("");
  const [netResult, setNetResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const timeoutRef = useRef(null);

  const segmentColors = useMemo(
    () => [
      "#F0E68C",
      "#B8860B",
      "#1F7A54",
      "#186B48",
      "#2B8A5E",
      "#5A1A2B",
      "#4A1424",
      "#3A0E1D",
      "#120814",
      "#5A1A2B",
    ],
    []
  );

  const conicGradient = useMemo(() => {
    const slice = 360 / WHEEL_ITEMS.length;
    return WHEEL_ITEMS.map((_, index) => {
      const color = segmentColors[index] || "#2a1749";
        const start = index * slice;
        const end = (index + 1) * slice;
        return `${color} ${start}deg ${end}deg`;
      }).join(", ");
  }, [segmentColors]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSpin = () => {
    if (spinning) {
      return;
    }
    const safeWager = Math.max(0, Math.min(Number(wager) || 0, maxWager));
    if (!safeWager) {
      return;
    }
    setSpinning(true);
    setResultLabel("");
    setNetResult(null);
    setShowResult(false);
    const index = Math.floor(Math.random() * WHEEL_ITEMS.length);
    const base = 360 * (4 + Math.floor(Math.random() * 3));
    const segmentAngle = 360 / WHEEL_ITEMS.length;
    const offset = 360 - index * segmentAngle - segmentAngle / 2;
    const nextRotation = rotation + base + offset;
    setRotation(nextRotation);
    timeoutRef.current = setTimeout(() => {
      const outcome = WHEEL_ITEMS[index];
      const net = safeWager * outcome.value;
      setResultLabel(outcome.label);
      setNetResult(net);
      setSpinning(false);
      setShowResult(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#12081a] via-[#140a20] to-[#0f0a15] text-white">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFD700]/20 blur-[120px]" />
        <div className="absolute left-10 top-40 h-48 w-48 rounded-full bg-[#3b1b5f]/30 blur-3xl" />
      </div>
      <div className="relative mx-auto flex min-h-screen w-full max-w-[560px] flex-col px-6 pb-10 pt-8 font-sans">
        <div className="flex items-center">
          <button
            className="flex items-center gap-2 rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700] transition hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
            onClick={onBack}
          >
            ← Back
          </button>
        </div>

        <div className="mt-10 flex flex-1 flex-col items-center justify-center gap-6">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-[#FFD700]/20 blur-[140px]" />
            <div className="relative h-72 w-72 rounded-full p-[10px] shadow-[0_0_40px_rgba(255,215,0,0.35)]">
              <div className="absolute inset-0 rounded-full border-[10px] border-[#FFD700]/70" />
              <div className="absolute inset-4 rounded-full border border-[#FFD700]/40" />
              <div
                className="absolute inset-6 rounded-full"
                style={{
                  background: `conic-gradient(${conicGradient})`,
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? "transform 3s cubic-bezier(0.2, 0.8, 0.2, 1)"
                    : "transform 0.6s ease-out",
                }}
              >
                {WHEEL_ITEMS.map((item, index) => {
                  const slice = 360 / WHEEL_ITEMS.length;
                  const angle = index * slice + slice / 2;
                  return (
                    <div
                      key={`${item.label}-${index}`}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `rotate(${angle}deg) translateY(-115px)`,
                      }}
                    >
                      <span
                        className="block text-xs font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
                        style={{ transform: `rotate(${-angle}deg)` }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="absolute inset-10 rounded-full border border-white/10 bg-black/40" />
              <div className="absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.7)]" />
              <div className="absolute left-1/2 top-2 h-6 w-6 -translate-x-1/2 rounded-b-full bg-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.7)]" />
            </div>
            <div className="pointer-events-none absolute top-0 flex h-8 w-8 items-center justify-center text-lg text-[#FFD700]">
              ◆
            </div>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.3em] text-[#FFD700]">
              Wager Amount
            </p>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <button
                  className="rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700]"
                  onClick={() => setWager(1)}
                >
                  Min
                </button>
                <input
                  type="range"
                  min="0"
                  max={maxWager}
                  value={wager}
                  onChange={(event) => setWager(event.target.value)}
                  className="h-2 w-full cursor-pointer accent-[#FFD700]"
                />
                <button
                  className="rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700]"
                  onClick={() => setWager(Math.round(maxWager / 2))}
                >
                  50%
                </button>
                <button
                  className="rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700]"
                  onClick={() => setWager(maxWager)}
                >
                  Max
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="rounded-xl border border-white/10 bg-black/50 px-4 py-2 text-lg font-semibold text-white">
                  {Number(wager || 0).toFixed(0)}
                </div>
                <p className="text-sm text-white/70">
                  Cashback Available:{" "}
                  <span className="text-[#FFD700]">$128.75</span>
                </p>
              </div>
            </div>
          </div>

          {resultLabel && (
            <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">
              Result: {resultLabel}
            </p>
          )}

          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center backdrop-blur">
            <p className="text-xs uppercase tracking-[0.3em] text-[#FFD700]">
              How It Works
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>• Risk your cashback for a chance to multiply it.</li>
              <li>• Land on gold segments to win, red to lose.</li>
              <li>• Outcome is instant and final.</li>
              <li>• Maximum multiplier: x10!</li>
            </ul>
          </div>
        </div>

        <button
          className={`mt-6 w-full rounded-2xl px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] ${
            spinning
              ? "bg-white/10 text-white/40"
              : "bg-gradient-to-r from-[#F0E68C] via-[#FFD700] to-[#B8860B] text-black shadow-[0_0_30px_rgba(255,215,0,0.6)]"
          }`}
          disabled={spinning}
          onClick={handleSpin}
        >
          Spin Now
        </button>
      </div>

      {showResult && netResult !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
          <div className="glass-panel w-full max-w-sm rounded-3xl border border-white/10 p-6 text-center shadow-glow animate-result-pop">
            <p
              className={`text-xs uppercase tracking-[0.3em] ${
                netResult >= 0 ? "text-[#FFD700]" : "text-red-300"
              }`}
            >
              {netResult >= 0 ? "You Won!" : "Better luck next time"}
            </p>
            <h3
              className={`mt-3 text-3xl font-semibold ${
                netResult >= 0 ? "text-[#FFD700]" : "text-red-200"
              }`}
            >
              {netResult >= 0
                ? `+$${netResult.toFixed(2)}`
                : `-$${Math.abs(netResult).toFixed(2)}`}
            </h3>
            <p className="mt-2 text-sm text-white/70">Result: {resultLabel}</p>
            <button
              className={`mt-6 w-full rounded-2xl px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] ${
                netResult >= 0
                  ? "bg-gradient-to-r from-[#F0E68C] via-[#FFD700] to-[#B8860B] text-black shadow-[0_0_30px_rgba(255,215,0,0.6)]"
                  : "border border-white/20 bg-white/5 text-white/80"
              }`}
              onClick={() => {
                onComplete(netResult);
                setShowResult(false);
              }}
            >
              {netResult >= 0 ? "Collect & Return" : "Continue"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WheelScreen;
