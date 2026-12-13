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

 if (screen === "welcome") {
  return (
    <WelcomeScreen
      onStart={goHome}
      styles={styles}
    />
  );
}

  if (screen === "games") {
  return (
    <GamesScreenPage
      styles={styles}
      onBack={goHome}
      onOpenGame={(game) => setScreen(game)}
    />
  );
}

  if (screen === "memory-game") {
  return (
    <MemoryGamePage
      styles={styles}
      onBack={() => setScreen("games")}
    />
  );
}

  if (screen === "sequence-game") {
  return (
    <SequenceGamePage
      styles={styles}
      onBack={() => setScreen("games")}
    />
  );
}

  if (screen === "vault") {
  return (
    <MemoryVaultPage
      styles={styles}
      onBack={goHome}
    />
  );
}

  if (screen === "voice") {
  return (
    <VoiceAssistantPage
      styles={styles}
      onBack={goHome}
    />
  );
}

  if (screen === "progress") {
  return (
    <ProgressPage
      styles={styles}
      onBack={goHome}
    />
  );
}

  if (screen === "caregiver") {
  return (
    <CaregiverDashboardPage
      styles={styles}
      onBack={goHome}
    />
  );
}
  if (screen === "profile") {
  return (
    <ProfilePage
      styles={styles}
      onBack={goHome}
    />
  );
}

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


/* =========================
   RESPONSIVE STYLES
========================= */

if (typeof document !== "undefined") {
  const styleId = "neurosaathi-responsive-styles";

  if (!document.getElementById(styleId)) {
    const styleElement = document.createElement("style");
    styleElement.id = styleId;

    styleElement.innerHTML = `
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: #f7fbfc;
      }

      button {
        font-family: inherit;
      }

      @media (max-width: 800px) {
        .dummy {
          display: none;
        }
      }
    `;

    document.head.appendChild(styleElement);
  }
}

export default App;