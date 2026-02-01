import { useEffect, useRef, useState } from "react";
import ProfileModal from "./ProfileModal";
import {
  CLAIMABLE_AMOUNT,
  WEEKLY_CAP_PROGRESS,
  WAGER_TIERS,
} from "../data/constants";

const animateNumber = (from, to, duration, onUpdate) => {
  const start = Date.now();
  const delta = to - from;
  const tick = 20;
  const timer = setInterval(() => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const nextValue = from + delta * progress;
    onUpdate(nextValue);
    if (progress >= 1) {
      clearInterval(timer);
    }
  }, tick);
  return () => clearInterval(timer);
};

const SuccessModal = ({ amount, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
    <div className="glass-panel w-full max-w-sm rounded-3xl border border-luxGold/40 p-6 text-center shadow-glow">
      <p className="text-xs uppercase tracking-[0.3em] text-white/60">Success</p>
      <h3 className="mt-2 text-2xl font-semibold">+${amount.toFixed(2)}</h3>
      <p className="mt-2 text-sm text-white/70">
        Cashback added to your balance.
      </p>
      <button
        className="mt-5 w-full rounded-2xl bg-luxGold px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black"
        onClick={onClose}
      >
        Continue
      </button>
    </div>
  </div>
);

const RescueModal = ({ onClaim, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
    <div className="glass-panel w-full max-w-sm rounded-3xl border border-luxGold/40 p-6 text-center shadow-glow">
      <p className="text-xs uppercase tracking-[0.3em] text-white/60">
        Rescue Bonus
      </p>
      <h3 className="mt-2 text-2xl font-semibold">Emergency Cashback</h3>
      <p className="mt-2 text-sm text-white/70">
        Your balance is low. Claim a rescue boost to stay in play.
      </p>
      <button
        className="mt-5 w-full rounded-2xl bg-luxGold px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black"
        onClick={onClaim}
      >
        Claim Rescue
      </button>
      <button
        className="mt-3 w-full rounded-2xl border border-white/10 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white/60"
        onClick={onClose}
      >
        Maybe Later
      </button>
    </div>
  </div>
);

const CashbackRulesModal = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5">
    <div className="glass-panel w-full max-w-md rounded-3xl border border-luxGold/40 p-6 text-left shadow-glow">
      <p className="text-xs uppercase tracking-[0.3em] text-white/60">
        Cashback Mechanics
      </p>
      <h3 className="mt-2 text-2xl font-semibold">Cashback Mechanics</h3>
      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
        <div className="grid grid-cols-3 border-b border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
          <span>Tier</span>
          <span>Wager</span>
          <span>Rate</span>
        </div>
        {[
          { tier: "Starter", wager: "$0", rate: "0%" },
          { tier: "Iron", wager: "$100", rate: "0.5%" },
          { tier: "Silver", wager: "$500", rate: "1.5%" },
          { tier: "Gold", wager: "$2000", rate: "3.0%" },
        ].map((row) => (
          <div
            key={row.tier}
            className="grid grid-cols-3 items-center border-b border-white/5 px-4 py-3 text-sm"
          >
            <span className="text-white/80">{row.tier}</span>
            <span className="text-white/70">{row.wager}</span>
            <span className="text-luxGold">{row.rate}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">
          How it Works
        </p>
        <ul className="mt-3 space-y-2 text-sm text-white/70">
          <li>Resets daily at 00:00 UTC</li>
          <li>Rewards are calculated based on total wager</li>
          <li>Unclaimed rewards expire</li>
        </ul>
      </div>
      <button
        className="mt-5 w-full rounded-2xl bg-luxGold px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black"
        onClick={onClose}
      >
        Got it
      </button>
    </div>
  </div>
);

const DashboardScreen = ({
  user,
  balance,
  setBalance,
  wagered,
  setWagered,
  onGoToWheel,
  missions,
  onGoToMissions,
  onGoToHistory,
  transactions,
  onGoToStreak,
  onClaim,
}) => {
  const [claimed, setClaimed] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [cashbackDisplay, setCashbackDisplay] = useState("0.00");
  const [progressDisplay, setProgressDisplay] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showRescue, setShowRescue] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const cleanupRef = useRef(null);
  const progressCleanup = useRef(null);

  const isLocked = wagered < WAGER_TIERS.lock;
  const isBoosted = wagered > WAGER_TIERS.boost && wagered <= WAGER_TIERS.maxVip;
  const isMaxVip = wagered > WAGER_TIERS.maxVip;
  const cashbackRate = isMaxVip ? 3.0 : isBoosted ? 1.5 : 0.5;
  const targetCashback = !isLocked && !claimed ? CLAIMABLE_AMOUNT : 0;
  const targetProgress = !isLocked && !claimed ? WEEKLY_CAP_PROGRESS : 0;

  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (cleanupRef.current) {
      cleanupRef.current();
    }
    if (progressCleanup.current) {
      progressCleanup.current();
    }
    cleanupRef.current = animateNumber(0, targetCashback, 1400, (value) =>
      setCashbackDisplay(value.toFixed(2))
    );
    progressCleanup.current = animateNumber(0, targetProgress, 1500, (value) =>
      setProgressDisplay(Math.round(value))
    );
  }, [targetCashback, targetProgress]);

  useEffect(() => {
    if (balance < 5 && !showRescue) {
      setShowRescue(true);
    }
  }, [balance, showRescue]);

  useEffect(() => {
    const calcSecondsLeft = () => {
      const now = new Date();
      const next = new Date();
      next.setHours(24, 0, 0, 0);
      return Math.max(0, Math.floor((next - now) / 1000));
    };
    setSecondsLeft(calcSecondsLeft());
    const timer = setInterval(() => {
      setSecondsLeft(calcSecondsLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds) => {
    const safe = Math.max(totalSeconds, 0);
    const hours = String(Math.floor(safe / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
    const seconds = String(safe % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const handleClaim = () => {
    if (isLocked || claimed || isClaiming) {
      return;
    }
    setIsClaiming(true);
    setTimeout(() => {
      setIsClaiming(false);
      setClaimed(true);
      onClaim(CLAIMABLE_AMOUNT);
      setShowSuccess(true);
    }, 800);
  };

  const nextTarget = isLocked
    ? WAGER_TIERS.lock
    : isMaxVip
    ? 2500
    : isBoosted
    ? WAGER_TIERS.maxVip
    : WAGER_TIERS.boost;
  const remaining = Math.max(nextTarget - wagered, 0);
  const wagerProgress = Math.min((wagered / nextTarget) * 100, 100);
  const statusMessage = isLocked
    ? `Bet $${remaining.toFixed(0)} more to unlock rewards`
    : isMaxVip
    ? "Max VIP unlocked: 3.0% Cashback"
    : `Next Tier: Bet $${remaining.toFixed(0)} more for ${
        isBoosted ? "3.0%" : "1.5%"
      } Cashback`;

  const dashOffset = circumference - (progressDisplay / 100) * circumference;
  const completedMissions = missions.filter((mission) => mission.claimed).length;
  const totalMissions = missions.length;

  return (
    <div className="min-h-screen bg-lux-gradient">
      <div className="mx-auto min-h-screen w-full max-w-[460px] px-5 pb-24 pt-8 sm:max-w-[560px]">
        <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80"
            onClick={() => setShowProfile(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                setShowProfile(true);
              }
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-luxGold/20 text-sm font-semibold text-luxGold">
              {user.initials}
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                {user.name}
              </p>
              <p className="text-sm font-semibold text-luxGold">{user.vip}</p>
            </div>
          </div>
          <div
            className="flex items-center gap-3 text-right cursor-pointer hover:opacity-80"
            onClick={onGoToHistory}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                onGoToHistory();
              }
            }}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                Balance
              </p>
              <p className="text-xl font-semibold text-white">
                {"$" + balance.toFixed(2)}
              </p>
            </div>
          </div>
        </header>

        <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">Cashback Vault</h1>
              <button
                className="flex h-7 w-7 items-center justify-center rounded-full border border-luxGold/40 text-xs text-luxGold transition hover:border-luxGold/70"
                onClick={() => setShowRules(true)}
                aria-label="Cashback rules"
              >
                i
              </button>
            </div>
            <div
              className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                isLocked
                  ? "border-white/10 text-white/50"
                  : "border-luxGold/50 text-luxGold"
              }`}
            >
              {isLocked ? "Locked" : isMaxVip ? "Max VIP" : "Eligible"}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center">
            <div className="relative">
              <svg width="220" height="220">
                <defs>
                  <linearGradient id="goldGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFE48A" />
                    <stop offset="100%" stopColor="#FFD700" />
                  </linearGradient>
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r="90"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="14"
                  fill="none"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="90"
                  stroke="url(#goldGlow)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-[stroke-dashoffset] duration-700 ease-out"
                  transform="rotate(-90 110 110)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  Cashback
                </p>
                <p className="text-4xl font-semibold text-luxGold">
                  ${cashbackDisplay}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-white/60">
              {progressDisplay}% of weekly cap · {cashbackRate}% rate
            </p>

            <div className="mt-5 grid w-full gap-3 sm:grid-cols-2">
              <button
                className="w-full rounded-2xl border border-luxGold/20 bg-luxPurple px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-luxPurple/80"
                onClick={onGoToWheel}
              >
                🎲 Try Your Luck
              </button>
              <button
                className={`relative w-full overflow-hidden rounded-2xl px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] transition ${
                  !claimed && !isLocked
                    ? "bg-luxGold text-black shadow-glow animate-pulse-glow"
                    : "cursor-not-allowed bg-white/10 text-white/40"
                }`}
                disabled={isLocked || claimed || isClaiming}
                onClick={handleClaim}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isClaiming && (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/40 border-t-black" />
                  )}
                  {claimed ? "CLAIMED" : isClaiming ? "Processing" : "CLAIM NOW"}
                </span>
              </button>
            </div>

            <div className="mt-4 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Next Reset
                  </p>
                  <p className="mt-1 text-lg font-semibold font-mono">
                    {formatTime(secondsLeft)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Status
                  </p>
                  <div className="mt-1 flex items-center justify-end gap-2 text-sm text-luxGreen">
                    <span className="h-2 w-2 rounded-full bg-luxGreen" />
                    Active
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Wager Progress
                </p>
                <span className="text-sm font-semibold text-white/70">
                  ${wagered.toFixed(0)} / ${nextTarget}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isBoosted || isMaxVip ? "bg-luxGold shadow-glow" : "bg-luxGold"
                  }`}
                  style={{ width: `${wagerProgress}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-white/60">{statusMessage}</p>
            </div>

            <section className="mt-6 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="animate-flame-pulse flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20 text-lg">
                    🔥
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Live Streak
                    </p>
                    <p className="text-sm text-white/80">7 Days</p>
                    <p className="text-xs text-white/50">
                      Next Reward: Tomorrow
                    </p>
                  </div>
                </div>
                <button
                  className="text-xs uppercase tracking-[0.2em] text-luxGold hover:opacity-80"
                  onClick={onGoToStreak}
                >
                  View Streak →
                </button>
              </div>
            </section>

            <section className="mt-4 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Daily Missions
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {completedMissions}/{totalMissions} Completed
                  </p>
                </div>
                <button
                  className="text-xs uppercase tracking-[0.2em] text-luxGold hover:opacity-80"
                  onClick={onGoToMissions}
                >
                  View All Missions →
                </button>
              </div>
            </section>

            <section className="mt-6 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Recent Claims
                </h3>
                <button
                  className="text-xs uppercase tracking-[0.2em] text-luxGold hover:opacity-80"
                  onClick={onGoToHistory}
                >
                  View All
                </button>
              </div>
              <div className="mt-3 space-y-2 text-sm text-white/80">
                {transactions
                  .filter(
                    (item) =>
                      item.type === "cashback" || item.type === "wheel_reward"
                  )
                  .slice(0, 3)
                  .map((item, index) => (
                    <div
                      key={`${item.type}-${item.date}-${index}`}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                    >
                      <span className="text-white/60">{item.date}</span>
                      <span className="text-luxGold">
                        {item.amount >= 0 ? "+" : "-"}$
                        {Math.abs(item.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                {transactions.filter(
                  (item) =>
                    item.type === "cashback" || item.type === "wheel_reward"
                ).length === 0 && (
                  <p className="text-xs text-white/50">
                    No claims yet. Spin the wheel or claim cashback.
                  </p>
                )}
              </div>
            </section>
          </div>
        </section>

        <details className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/60 shadow-glow backdrop-blur">
          <summary className="cursor-pointer text-xs uppercase tracking-[0.2em] text-white/60">
            Dev Tools (Hidden)
          </summary>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                Wager Simulator
              </p>
              <span className="text-sm font-semibold text-luxGold">
                ${wagered.toFixed(0)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="2500"
              value={wagered}
              onChange={(event) => {
                setWagered(Number(event.target.value));
                setClaimed(false);
              }}
              className="mt-4 w-full accent-[#FFD700]"
            />
            <div className="mt-2 flex justify-between text-xs text-white/40">
              <span>$0</span>
              <span>$2500</span>
            </div>
          </div>
        </details>
      </div>

      {showSuccess && (
        <SuccessModal
          amount={CLAIMABLE_AMOUNT}
          onClose={() => setShowSuccess(false)}
        />
      )}

      {showRescue && (
        <RescueModal
          onClaim={() => {
            setBalance((prev) => prev + 25);
            setShowRescue(false);
          }}
          onClose={() => setShowRescue(false)}
        />
      )}

      {showRules && <CashbackRulesModal onClose={() => setShowRules(false)} />}

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </div>
  );
};

export default DashboardScreen;
