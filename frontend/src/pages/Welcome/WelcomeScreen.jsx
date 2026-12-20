import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";

export default function WelcomeScreen({ onStart, styles }) {
  return (
    <div style={styles.welcomePage}>
      <div style={styles.welcomeCard}>
        <Logo styles={styles} />

        <div style={styles.welcomeBrain}>🧠</div>

        <h1 style={styles.welcomeTitle}>
          Your Mind.
          <br />
          Your Memories.
          <br />
          Your Saathi.
        </h1>

        <p style={styles.welcomeText}>
          A simple AI-powered cognitive companion designed to support
          memory, daily activities and meaningful connections.
        </p>

        <div style={styles.welcomeFeatures}>
          <div style={styles.featurePill}>🧩 Cognitive Games</div>
          <div style={styles.featurePill}>💭 Memories</div>
          <div style={styles.featurePill}>🎙️ Voice Support</div>
        </div>

        <Button
          styles={styles}
          variant="primary"
          onClick={onStart}
        >
          Get Started →
        </Button>

        <p style={styles.smallNote}>
          Assist • Personalize • Monitor
        </p>
      </div>
    </div>
  );
}