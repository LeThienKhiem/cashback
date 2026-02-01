const ProfileModal = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
    <div className="glass-panel w-full max-w-md rounded-3xl border border-luxGold/40 p-6 text-left shadow-glow">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-luxGold/20 text-xl font-semibold text-luxGold">
          KL
        </div>
        <div>
          <p className="text-lg font-semibold">Khiem Le</p>
          <p className="text-sm text-white/60">khiem.le@vipvault.com</p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-luxGold/40 bg-black/30 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          Current Tier
        </p>
        <p className="mt-1 text-xl font-semibold text-luxGold">Gold VIP</p>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
          <span>Total Wagered</span>
          <span>Next Tier Goal</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-white/80">
          <span>$320</span>
          <span>$500</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[64%] rounded-full bg-luxGold shadow-glow" />
        </div>
        <p className="mt-2 text-xs text-white/60">
          Wager $180 more to reach Platinum
        </p>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          Tier Benefits
        </p>
        <ul className="mt-3 space-y-2 text-sm text-white/80">
          <li>✅ 2.0% Daily Cashback</li>
          <li>✅ Access to Wheel of Fortune</li>
          <li>✅ Instant Withdrawals</li>
          <li>✅ Dedicated Support</li>
        </ul>
      </div>

      <div className="mt-5 h-px w-full bg-white/10" />

      <div className="mt-5">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          Tier Roadmap
        </p>
        <div className="mt-3 space-y-2">
          {[
            { tier: "Starter", amount: 0, status: "completed" },
            { tier: "Iron", amount: 100, status: "completed" },
            { tier: "Silver", amount: 500, status: "completed" },
            { tier: "Gold", amount: 2000, status: "current" },
            { tier: "Platinum", amount: 10000, status: "locked" },
            { tier: "Diamond", amount: 50000, status: "locked" },
          ].map((row) => {
            const isCurrent = row.status === "current";
            const isCompleted = row.status === "completed";
            return (
              <div
                key={row.tier}
                className={`flex items-center justify-between rounded-2xl border px-3 py-2 text-sm ${
                  isCurrent
                    ? "border-luxGold/60 bg-luxGold/10 shadow-glow"
                    : "border-white/10 bg-black/20"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm ${
                      isCurrent
                        ? "text-luxGold"
                        : isCompleted
                        ? "text-white/50"
                        : "text-white/80"
                    }`}
                  >
                    {isCompleted ? "✅" : row.status === "locked" ? "🔒" : "★"}
                  </span>
                  <span
                    className={`font-semibold ${
                      isCurrent
                        ? "text-luxGold"
                        : isCompleted
                        ? "text-white/60"
                        : "text-white/90"
                    }`}
                  >
                    {row.tier}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full border border-luxGold/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-luxGold">
                      Current
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs ${
                    isCurrent
                      ? "text-luxGold"
                      : isCompleted
                      ? "text-white/50"
                      : "text-white/70"
                  }`}
                >
                  {row.status === "locked"
                    ? `Reach $${(row.amount / 1000).toFixed(0)}k`
                    : `$${row.amount.toLocaleString()}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        className="mt-6 w-full rounded-2xl bg-luxGold px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  </div>
);

export default ProfileModal;
