const WalletHistoryScreen = ({ transactions, onBack }) => {
  const totals = transactions.reduce(
    (acc, tx) => {
      if (tx.amount >= 0) {
        acc.in += tx.amount;
      } else {
        acc.out += Math.abs(tx.amount);
      }
      return acc;
    },
    { in: 0, out: 0 }
  );

  const typeMeta = {
    deposit: { title: "Bank Transfer", icon: "⬇️", color: "text-luxGreen", bg: "bg-luxGreen/20" },
    withdraw: { title: "Withdrawal", icon: "⬆️", color: "text-red-300", bg: "bg-red-500/20" },
    cashback: { title: "Daily Cashback", icon: "🎁", color: "text-luxGold", bg: "bg-luxGold/20" },
    game_win: { title: "Game Win", icon: "🎁", color: "text-luxGold", bg: "bg-luxGold/20" },
    wheel_reward: { title: "Wheel Win", icon: "🎁", color: "text-luxGold", bg: "bg-luxGold/20" },
  };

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
          <h1 className="text-xl font-semibold">Wallet History</h1>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="glass-panel rounded-2xl border border-white/10 p-4 shadow-glow">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Total In</p>
            <p className="mt-2 text-2xl font-semibold text-luxGreen">
              +${totals.in.toFixed(2)}
            </p>
          </div>
          <div className="glass-panel rounded-2xl border border-white/10 p-4 shadow-glow">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Total Out</p>
            <p className="mt-2 text-2xl font-semibold text-red-300">
              -${totals.out.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur">
          <div className="max-h-[65vh] space-y-3 overflow-y-auto pr-2">
            {transactions.map((tx, index) => {
              const meta = typeMeta[tx.type] || typeMeta.deposit;
              const isPositive = tx.amount >= 0;
              return (
                <div
                  key={`${tx.type}-${index}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${meta.bg}`}>
                      <span className={meta.color}>{meta.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{meta.title}</p>
                      <p className="text-xs text-white/60">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${isPositive ? "text-luxGreen" : "text-red-300"}`}>
                      {isPositive ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
                    </p>
                    <span className="mt-1 inline-flex rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white/60">
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletHistoryScreen;
