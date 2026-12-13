import { useState } from "react";
import Header from "../../components/common/Header.jsx";

export default function VoiceAssistant({ onBack, styles }) {
  const [listening, setListening] = useState(false);

  const [message, setMessage] = useState(
    "Hello! I’m your VoiceSaathi. How can I help you today?"
  );

  const toggleVoice = () => {
    if (listening) {
      setListening(false);
      setMessage("I’m here whenever you need me.");
    } else {
      setListening(true);
      setMessage("Listening... Tell me what you need.");
    }
  };

  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Home"
      />

      <main style={styles.voiceContainer}>
        <p style={styles.eyebrow}>
          VOICE-FIRST ASSISTANCE
        </p>

        <h1 style={styles.pageTitle}>
          Voice Saathi 🎙️
        </h1>

        <p style={styles.subtitle}>
          Talk naturally. NeuroSaathi is here to listen and assist.
        </p>

        <div
          style={{
            ...styles.voiceOrb,
            ...(listening ? styles.voiceOrbActive : {}),
          }}
        >
          <span>🎙️</span>
        </div>

        <div style={styles.voiceMessage}>
          <p>{message}</p>
        </div>

        <button
          type="button"
          style={styles.voiceButton}
          onClick={toggleVoice}
          aria-pressed={listening}
        >
          {listening ? "Stop Listening" : "Tap to Talk"}
        </button>

        <div style={styles.voiceSuggestions}>
          <div style={styles.suggestion}>
            “What is my plan today?”
          </div>

          <div style={styles.suggestion}>
            “Show my memories.”
          </div>

          <div style={styles.suggestion}>
            “Start a game.”
          </div>
        </div>
      </main>
    </div>
  );
}