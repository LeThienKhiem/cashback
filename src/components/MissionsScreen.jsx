const MissionsScreen = ({ missions, onBack, onClaimMission }) => {
  const completedCount = missions.filter((m) => m.claimed).length;
  const totalCount = missions.length;
  const progressPercent = Math.min((completedCount / totalCount) * 100, 100);

  return (
    <div className="min-h-screen bg-lux-gradient text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[560px] flex-col px-6 pb-10 pt-8">
        <div className="flex items-center gap-3">
          <button
            className="flex items-center gap-2 rounded-full border border-[#FFD700]/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD700] transition hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
            onClick={onBack}
          >
            ← Back
          </button>
          <h1 className="text-xl font-semibold">Daily Operations</h1>
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-luxGold/20 text-3xl">
              🧰
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Daily Chest
              </p>
              <p className="text-lg font-semibold text-white">
                Complete {totalCount}/{totalCount} missions to unlock the Gold
                Chest
              </p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-luxGold shadow-glow transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-white/60">
                Resets in 04:22:10
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 space-y-4">
          {missions.map((mission) => {
            const progressPercent = Math.min(
              (mission.progress / mission.target) * 100,
              100
            );
            const isComplete = progressPercent >= 100;
            return (
              <div
                key={mission.id}
                className="glass-panel rounded-3xl border border-white/10 p-5 shadow-glow"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    {mission.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold">{mission.title}</p>
                    <p className="text-xs text-white/60">
                      Reward: ${mission.reward.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    {mission.claimed ? (
                      <span className="text-sm font-semibold text-luxGreen">
                        Completed ✓
                      </span>
                    ) : isComplete ? (
                      <button
                        className="rounded-full bg-gradient-to-r from-[#F0E68C] via-[#FFD700] to-[#B8860B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-[0_0_20px_rgba(255,215,0,0.5)] animate-pulse-glow"
                        onClick={() => onClaimMission(mission.id)}
                      >
                        Claim
                      </button>
                    ) : (
                      <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>
                      {mission.progress}/{mission.target}
                    </span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-luxGold transition-all duration-700"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default MissionsScreen;
