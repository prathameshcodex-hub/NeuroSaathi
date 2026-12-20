import Header from "../../components/common/Header.jsx";

export default function ProfileScreen({ onBack, styles }) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Home"
      />

      <main style={styles.container}>
        <div style={styles.pageHeader}>
          <p style={styles.eyebrow}>PERSONAL SETTINGS</p>
          <h1 style={styles.pageTitle}>My Profile 👤</h1>
        </div>

        <div style={styles.profileCard}>
          <div style={styles.profileAvatar}>R</div>

          <h2 style={styles.profileName}>Ramesh Kumar</h2>
          <p style={styles.profileAge}>Age: 68</p>
        </div>

        <div style={styles.settingsList}>
          <div style={styles.settingRow}>
            <span>🌐</span>
            <div>
              <strong>Preferred Language</strong>
              <p>English</p>
            </div>
          </div>

          <div style={styles.settingRow}>
            <span>🔔</span>
            <div>
              <strong>Daily Reminder</strong>
              <p>9:00 AM</p>
            </div>
          </div>

          <div style={styles.settingRow}>
            <span>👨‍👩‍👧</span>
            <div>
              <strong>Caregiver</strong>
              <p>Family Member</p>
            </div>
          </div>

          <div style={styles.settingRow}>
            <span>🔒</span>
            <div>
              <strong>Privacy</strong>
              <p>Your data is handled with care.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}