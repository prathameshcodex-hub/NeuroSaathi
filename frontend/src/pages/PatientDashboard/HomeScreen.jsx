import Header from "../../components/common/Header.jsx";
import DashboardCard from "../../components/cards/DashboardCard.jsx";

export default function HomeScreen({
  onGames,
  onVault,
  onVoice,
  onProgress,
  onCaregiver,
  onProfile,
  styles,
}) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        variant="home"
        onProfile={onProfile}
      />

      <main style={styles.container}>
        <div style={styles.greeting}>
          <div>
            <p style={styles.eyebrow}>
              WELCOME TO NEUROSAATHI
            </p>

            <h1 style={styles.mainTitle}>
              Your Saathi is here 💙
            </h1>

            <p style={styles.subtitle}>
              Take your time. Choose something you would
              like to explore today.
            </p>
          </div>
        </div>

        <div style={styles.baselineCard}>
          <div style={styles.baselineIcon}>✨</div>

          <div style={styles.baselineContent}>
            <h3 style={styles.cardTitle}>
              A Gentle Place to Begin
            </h3>

            <p style={styles.cardText}>
              Explore simple cognitive activities at your
              own pace. Personalised activity plans are
              not available yet.
            </p>
          </div>

          <button
            style={styles.smallPrimaryButton}
            onClick={onGames}
            type="button"
          >
            Explore
          </button>
        </div>

        <h2 style={styles.sectionTitle}>
          What would you like to do?
        </h2>

        <div style={styles.cardGrid}>
          <DashboardCard
            styles={styles}
            icon="🧩"
            title="Cognitive Games"
            description="Try simple memory and attention activities."
            button="Play Now"
            onClick={onGames}
          />

          <DashboardCard
            styles={styles}
            icon="💭"
            title="My Memories"
            description="Your personal memory space is being prepared."
            button="Open Vault"
            onClick={onVault}
          />

          <DashboardCard
            styles={styles}
            icon="🎙️"
            title="Voice Saathi"
            description="Preview the voice companion interface. Live voice is not connected yet."
            button="View Preview"
            onClick={onVoice}
          />

          <DashboardCard
            styles={styles}
            icon="📈"
            title="My Progress"
            description="Activity history will appear once progress tracking is available."
            button="View Progress"
            onClick={onProgress}
          />
        </div>

        <div style={styles.quickRow}>
          <button
            style={styles.quickButton}
            onClick={onCaregiver}
            type="button"
          >
            👨‍👩‍👧 Caregiver Dashboard
          </button>

          <button
            style={styles.quickButton}
            onClick={onProfile}
            type="button"
          >
            ⚙️ My Profile
          </button>
        </div>

        <div style={styles.safetyCard}>
          <span style={styles.safetyIcon}>🛡️</span>

          <div>
            <strong style={styles.safetyTitle}>
              Designed with care
            </strong>

            <p style={styles.safetyText}>
              NeuroSaathi is designed to support everyday
              cognitive wellbeing. It does not replace
              professional medical advice or care.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}