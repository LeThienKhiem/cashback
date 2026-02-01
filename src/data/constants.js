export const CLAIMABLE_AMOUNT = 128.75;
export const WEEKLY_CAP_PROGRESS = 72;

export const WAGER_TIERS = {
  lock: 100,
  boost: 500,
  maxVip: 2000,
};

export const WHEEL_ITEMS = [
  { label: "x10", value: 10 },
  { label: "x2", value: 2 },
  { label: "+50%", value: 0.5 },
  { label: "+20%", value: 0.2 },
  { label: "+30%", value: 0.3 },
  { label: "-10%", value: -0.1 },
  { label: "-20%", value: -0.2 },
  { label: "-50%", value: -0.5 },
  { label: "-100% 💀", value: -1 },
  { label: "-10%", value: -0.1 },
];

export const MISSIONS = [
  {
    id: "spin-50",
    title: "Spin 50 times",
    icon: "🎰",
    reward: 5,
    progress: 30,
    target: 50,
  },
  {
    id: "win-200",
    title: "Win $200",
    icon: "🏆",
    reward: 8,
    progress: 120,
    target: 200,
  },
  {
    id: "live-3",
    title: "Play 3 live tables",
    icon: "🃏",
    reward: 6,
    progress: 1,
    target: 3,
  },
];

export const HISTORY = [
  { amount: 86.4, date: "Jan 29, 2026", rate: "0.5%" },
  { amount: 102.15, date: "Jan 27, 2026", rate: "1.5%" },
];

export const TRANSACTIONS = [
  { type: "deposit", amount: 500, date: "Today, 09:00 AM", status: "Success" },
  { type: "cashback", amount: 12.5, date: "Yesterday", status: "Success" },
  { type: "withdraw", amount: -200, date: "Feb 10", status: "Processing" },
  { type: "game_win", amount: 150, date: "Feb 9, 07:18 PM", status: "Success" },
  { type: "wheel_reward", amount: 64, date: "Feb 8, 04:05 PM", status: "Success" },
];
