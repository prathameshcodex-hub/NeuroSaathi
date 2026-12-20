import Header from "../../components/common/Header.jsx";

export default function MemoryVault({ onBack, styles }) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Home"
      />

      <main style={styles.container}>
        <div style={styles.pageHeader}>
          <p style={styles.eyebrow}>PERSONAL MEMORY VAULT</p>

          <h1 style={styles.pageTitle}>
            My Memories 💭
          </h1>

          <p style={styles.subtitle}>
            A place for the people, places and moments that matter.
          </p>
        </div>

        <div style={styles.memoryVaultHero}>
          <div style={styles.vaultLargeIcon}>💙</div>

          <div>
            <h2 style={styles.vaultHeroTitle}>
              Your memories matter.
            </h2>

            <p style={styles.vaultHeroText}>
              NeuroSaathi is being developed to help organise
              meaningful memories, familiar people and special
              moments in one place.
            </p>
          </div>
        </div>

        <div
          style={styles.chartCard}
          role="status"
          aria-live="polite"
        >
          <div style={styles.vaultLargeIcon}>📖</div>

          <h2 style={styles.chartTitle}>
            Your memory space is getting ready
          </h2>

          <p style={styles.insightText}>
            Memory storage is not connected yet. You cannot
            currently add, view or manage personal memories
            or photographs.
          </p>

          <p style={styles.insightText}>
            Once this feature is implemented, you will be
            able to organise important people, places and
            special moments here.
          </p>
        </div>
      </main>
    </div>
  );
}