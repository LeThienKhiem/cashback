import { useEffect, useRef, useState } from "react";

const StreakScreen = ({ streakDays = 7, onBack }) => {
  const [checkedIn, setCheckedIn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 20 * 60);
  const [showFirework, setShowFirework] = useState(false);
  const roadmapRef = useRef(null);
  const currentRef = useRef(null);

  useEffect(() => {
    if (!checkedIn) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [checkedIn]);

  useEffect(() => {
    if (currentRef.current && roadmapRef.current) {
      currentRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, []);

  const formatTime = (totalSeconds) => {
    const safe = Math.max(totalSeconds, 0);
    const hours = String(Math.floor(safe / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
    const seconds = String(safe % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const milestones = [
    { day: 1, reward: "10 Coins", status: "claimed" },
    { day: 3, reward: "Mystery Box", status: "claimed" },
    { day: 7, reward: "x1.1 Cashback Rate", status: "current" },
    { day: 14, reward: "5 Free Spins", status: "locked" },
    { day: 30, reward: "Gold Tier Instant Access", status: "locked" },
  ];

  const handleCheckIn = () => {
    setCheckedIn(true);
    setShowFirework(true);
    setTimeout(() => setShowFirework(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1b0a10] via-[#140a20] to-[#0f0a15] text-white overflow-x-hidden">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-8 pb-10 pt-8">
        <div className="flex items-center gap-3">
          <button
            className="flex items-center gap-2 rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700] transition hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
            onClick={onBack}
          >
            ← Back
          </button>
          <h1 className="text-xl font-semibold">Road to Glory</h1>
        </div>

        <section className="mt-8 flex flex-col items-center text-center">
          <div className="relative">
            <div className="h-40 w-40 rounded-full bg-gradient-to-b from-orange-500 to-red-600 blur-2xl opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-28 w-20 animate-flame-pulse rounded-full bg-gradient-to-b from-[#FFD700] via-orange-500 to-red-600 shadow-[0_0_35px_rgba(255,120,50,0.7)]" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-semibold tracking-[0.3em] text-[#FFD700]">
            {streakDays} DAY STREAK
          </h2>
          <p className="mt-3 text-sm text-white/70">
            You are on fire! Keep it up to unlock the x1.5 Multiplier.
          </p>
        </section>

        <section className="mt-8 overflow-visible">
          <h3 className="text-xs uppercase tracking-[0.3em] text-[#FFD700]">
            Streak Roadmap
          </h3>
          <div
            ref={roadmapRef}
            className="mt-4 max-h-[45vh] space-y-6 overflow-y-auto overflow-x-visible pr-4 pb-20 scrollbar-hide"
          >
            {milestones.map((item, index) => {
              const isCurrent = item.status === "current";
              const isClaimed = item.status === "claimed";
              const isLocked = item.status === "locked";
              const isPast = isClaimed || isCurrent;
              return (
                <div
                  key={item.day}
                  ref={isCurrent ? currentRef : null}
                  className="relative flex items-start gap-5 px-3"
                >
                  <div className="relative flex flex-col items-center">
                    {index > 0 && (
                      <div
                        className={`absolute -top-6 h-6 w-px ${
                          isPast ? "bg-[#FFD700]" : "bg-white/10"
                        }`}
                      />
                    )}
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                        isCurrent
                          ? "border-[#FFD700] bg-[#FFD700]/10 shadow-[0_0_25px_rgba(255,215,0,0.5)] animate-flame-pulse"
                          : isClaimed
                          ? "border-luxGreen/60 bg-luxGreen/20"
                          : "border-white/10 bg-white/5"
                      }`}
                    >
                      <span className="text-sm">
                        {isClaimed ? "✅" : isLocked ? "🔒" : "🔥"}
                      </span>
                    </div>
                    {index < milestones.length - 1 && (
                      <div
                        className={`h-16 w-px ${
                          isPast ? "bg-[#FFD700]/60" : "bg-white/10"
                        }`}
                      />
                    )}
                  </div>
                  <div
                    className={`w-full rounded-2xl border px-4 py-4 backdrop-blur ${
                      isCurrent
                        ? "border-2 border-[#FFD700] bg-gradient-to-r from-[#FFD700]/15 to-[#B8860B]/10 shadow-[0_0_30px_rgba(255,215,0,0.5)] py-6"
                        : isClaimed
                        ? "border-white/10 bg-white/5"
                        : "border-white/10 bg-black/20"
                    }`}
                    style={{
                      boxShadow: isCurrent
                        ? "0 0 35px rgba(255,215,0,0.55)"
                        : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-white/60">
                        Day {item.day}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full border border-[#FFD700]/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#FFD700]">
                          Current
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm font-semibold ${
                        isCurrent
                          ? "text-[#FFD700]"
                          : isClaimed
                          ? "text-white/50"
                          : "text-white/80"
                      }`}
                    >
                      {item.reward}
                    </p>
                    {isLocked && (
                      <p className="mt-2 text-xs text-white/50">
                        Locked · Keep your streak alive
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-auto pt-10" />
      </div>

      {showFirework && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="animate-firework text-4xl">🎆</div>
        </div>
      )}
    </div>
  );
};

export default StreakScreen;
