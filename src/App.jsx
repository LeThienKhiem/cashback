import { useState } from "react";
import DashboardScreen from "./components/DashboardScreen";
import WheelScreen from "./components/WheelScreen";
import MissionsScreen from "./components/MissionsScreen";
import WalletHistoryScreen from "./components/WalletHistoryScreen";
import StreakScreen from "./components/StreakScreen";
import { MISSIONS, TRANSACTIONS } from "./data/constants";

const App = () => {
  const [view, setView] = useState("dashboard");
  const [balance, setBalance] = useState(2480.5);
  const [wagered, setWagered] = useState(320);
  const [missions, setMissions] = useState(
    MISSIONS.map((mission) => ({ ...mission, claimed: false }))
  );
  const [transactions, setTransactions] = useState(TRANSACTIONS);

  const user = {
    name: "Khiem Le",
    vip: "VIP Gold",
    initials: "KL",
  };

  const handleGoToWheel = () => {
    setView("wheel");
  };

  const handleGoToMissions = () => {
    setView("missions");
  };

  const handleGoToHistory = () => {
    setView("history");
  };

  const handleGoToStreak = () => {
    setView("streak");
  };

  const handleBackToDashboard = () => {
    setView("dashboard");
  };

  const handleWheelComplete = (netResult) => {
    setBalance((prev) => prev + netResult);
    setTransactions((prev) => [
      {
        type: "wheel_reward",
        amount: netResult,
        date: "Just now",
        status: "Success",
      },
      ...prev,
    ]);
    setView("dashboard");
  };

  const handleClaim = (amount) => {
    setBalance((prev) => prev + amount);
    setTransactions((prev) => [
      {
        type: "cashback",
        amount,
        date: "Just now",
        status: "Success",
      },
      ...prev,
    ]);
  };

  if (view === "wheel") {
    return (
      <WheelScreen
        maxWager={balance}
        onBack={handleBackToDashboard}
        onComplete={handleWheelComplete}
      />
    );
  }

  if (view === "missions") {
    return (
      <MissionsScreen
        missions={missions}
        onBack={handleBackToDashboard}
        onClaimMission={(missionId) => {
          setMissions((prev) => {
            const target = prev.find((mission) => mission.id === missionId);
            if (!target || target.claimed) {
              return prev;
            }
            setBalance((balancePrev) => balancePrev + target.reward);
            return prev.map((mission) =>
              mission.id === missionId
                ? { ...mission, claimed: true }
                : mission
            );
          });
        }}
      />
    );
  }

  if (view === "history") {
    return (
      <WalletHistoryScreen
        transactions={transactions}
        onBack={handleBackToDashboard}
      />
    );
  }

  if (view === "streak") {
    return <StreakScreen streakDays={7} onBack={handleBackToDashboard} />;
  }

  return (
    <DashboardScreen
      user={user}
      balance={balance}
      setBalance={setBalance}
      wagered={wagered}
      setWagered={setWagered}
      onGoToWheel={handleGoToWheel}
      onClaim={handleClaim}
      missions={missions}
      onGoToMissions={handleGoToMissions}
      onGoToHistory={handleGoToHistory}
      transactions={transactions}
      onGoToStreak={handleGoToStreak}
    />
  );
};

export default App;
