import Header from "../../components/common/Header.jsx";

export default function CaregiverDashboard({ onBack, styles }) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Home"
      />

      <main style={styles.container}>
        <div style={styles.pageHeader}>
          <p style={styles.eyebrow}>CAREGIVER VIEW</p>

          <h1 style={styles.pageTitle}>
            Caregiver Dashboard 👨‍👩‍👧
          </h1>

          <p style={styles.subtitle}>
            A supportive space for managing everyday care.
          </p>
        </div>

        <div
          style={styles.chartCard}
          role="status"
          aria-live="polite"
        >
          <div style={styles.insightIcon}>💙</div>

          <h2 style={styles.chartTitle}>
            No patient connected yet
          </h2>

          <p style={styles.subtitle}>
            Patient information and activity summaries
            will appear here after a secure caregiver
            linking feature is implemented.
          </p>

          <p style={styles.insightText}>
            NeuroSaathi does not currently have access
            to any patient records. No patient activity
            or personal information is being displayed.
          </p>
        </div>

        <div style={styles.caregiverNotice}>
          <span>ℹ️</span>

          <p>
            Future caregiver insights will be intended
            to support everyday care and should not
            be interpreted as medical diagnoses.
          </p>
        </div>
      </main>
    </div>
  );
}