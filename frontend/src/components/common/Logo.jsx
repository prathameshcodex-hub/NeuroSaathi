export default function Logo({ styles }) {
  return (
    <div style={styles.logo}>
      <div style={styles.logoIcon}>🧠</div>

      <div>
        <div style={styles.logoText}>NeuroSaathi</div>
        <div style={styles.logoSubtext}>
          AI Cognitive Companion
        </div>
      </div>
    </div>
  );
}