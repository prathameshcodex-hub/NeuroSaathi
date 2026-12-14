import { useState } from "react";

import WelcomeScreen from "./pages/Welcome/WelcomeScreen.jsx";
import HomeScreen from "./pages/PatientDashboard/HomeScreen.jsx";
import GamesScreenPage from "./pages/CognitiveGames/GamesScreen.jsx";
import MemoryGamePage from "./pages/MemoryGame/MemoryGame.jsx";
import SequenceGamePage from "./pages/SequenceGame/SequenceGame.jsx";
import MemoryVaultPage from "./pages/MemoryVault/MemoryVault.jsx";
import VoiceAssistantPage from "./pages/VoiceAssistant/VoiceAssistant.jsx";
import ProgressPage from "./pages/Progress/ProgressScreen.jsx";
import CaregiverDashboardPage from "./pages/CaregiverDashboard/CaregiverDashboard.jsx";
import ProfilePage from "./pages/Profile/ProfileScreen.jsx";

import styles from "./styles/styles.js";

function App() {
  const [screen, setScreen] = useState("welcome");

  const goHome = () => setScreen("home");

  switch (screen) {
    case "welcome":
      return (
        <WelcomeScreen
          onStart={goHome}
          styles={styles}
        />
      );

    case "games":
      return (
        <GamesScreenPage
          styles={styles}
          onBack={goHome}
          onOpenGame={setScreen}
        />
      );

    case "memory-game":
      return (
        <MemoryGamePage
          styles={styles}
          onBack={() => setScreen("games")}
        />
      );

    case "sequence-game":
      return (
        <SequenceGamePage
          styles={styles}
          onBack={() => setScreen("games")}
        />
      );

    case "vault":
      return (
        <MemoryVaultPage
          styles={styles}
          onBack={goHome}
        />
      );

    case "voice":
      return (
        <VoiceAssistantPage
          styles={styles}
          onBack={goHome}
        />
      );

    case "progress":
      return (
        <ProgressPage
          styles={styles}
          onBack={goHome}
        />
      );

    case "caregiver":
      return (
        <CaregiverDashboardPage
          styles={styles}
          onBack={goHome}
        />
      );

    case "profile":
      return (
        <ProfilePage
          styles={styles}
          onBack={goHome}
        />
      );

    case "home":
    default:
      return (
        <HomeScreen
          styles={styles}
          onGames={() => setScreen("games")}
          onVault={() => setScreen("vault")}
          onVoice={() => setScreen("voice")}
          onProgress={() => setScreen("progress")}
          onCaregiver={() => setScreen("caregiver")}
          onProfile={() => setScreen("profile")}
        />
      );
  }
}

export default App;