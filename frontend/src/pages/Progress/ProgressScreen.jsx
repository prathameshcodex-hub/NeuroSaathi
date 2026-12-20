import Header from "../../components/common/Header.jsx";

export default function ProgressScreen({ onBack, styles }) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Home"
      />

      <main style={styles.container}>
        <div style={styles.pageHeader}>
          <p style={styles.eyebrow}>YOUR JOURNEY</p>

          <h1 style={styles.pageTitle}>
            My Progress 📈
          </h1>

          <p style={styles.subtitle}>
            Every small step matters.
          </p>
        </div>

        <div style={styles.chartCard}>
          <div style={styles.insightIcon}>📊</div>

          <h2 style={styles.chartTitle}>
            Your activity history will appear here
          </h2>

          <p style={styles.subtitle}>
            Complete cognitive activities to get started.
            Your saved activity sessions will help us display
            your activity history here.
          </p>

          <p style={styles.insightText}>
            Progress tracking is not connected yet.
            No activity statistics are currently available.
          </p>
        </div>

        <div style={styles.insightCard}>
          <div style={styles.insightIcon}>💙</div>

          <div>
            <h3 style={styles.insightTitle}>
              Every day is different
            </h3>

            <p style={styles.insightText}>
              Take your time, enjoy activities at your own pace,
              and ask your caregiver for support whenever needed.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}