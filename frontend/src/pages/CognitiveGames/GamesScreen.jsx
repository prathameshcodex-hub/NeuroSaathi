import Header from "../../components/common/Header.jsx";

function GameCard({
  styles,
  icon,
  title,
  level,
  duration,
  description,
  onClick,
  disabled,
}) {
  return (
    <div style={styles.gameCard}>
      <div style={styles.gameIcon}>{icon}</div>

      <div style={styles.gameTopRow}>
        <span style={styles.levelBadge}>{level}</span>
        <span style={styles.duration}>⏱ {duration}</span>
      </div>

      <h3 style={styles.gameTitle}>{title}</h3>

      <p style={styles.gameDescription}>{description}</p>

      <button
        type="button"
        style={{
          ...styles.gameButton,
          ...(disabled ? styles.disabledButton : {}),
        }}
        onClick={onClick}
        disabled={disabled}
      >
        {disabled ? "Coming Soon" : "Start Activity →"}
      </button>
    </div>
  );
}

export default function GamesScreen({
  styles,
  onBack,
  onOpenGame,
}) {
  return (
    <div style={styles.page}>
      <Header
        styles={styles}
        onBack={onBack}
        backLabel="Back"
      />

      <main style={styles.container}>
        <div style={styles.pageHeader}>
          <p style={styles.eyebrow}>COGNITIVE TRAINING</p>

          <h1 style={styles.pageTitle}>
            Choose an Activity 🧩
          </h1>

          <p style={styles.subtitle}>
            Short, simple activities designed to keep your mind active.
          </p>
        </div>

        <div style={styles.gameGrid}>
          <GameCard
            styles={styles}
            icon="🧠"
            title="Memory Match"
            level="Easy"
            duration="5 min"
            description="Find matching pairs and exercise visual memory."
            onClick={() => onOpenGame("memory-game")}
          />

          <GameCard
            styles={styles}
            icon="🔢"
            title="Sequence Challenge"
            level="Easy"
            duration="3 min"
            description="Remember the sequence and repeat it correctly."
            onClick={() => onOpenGame("sequence-game")}
          />

          <GameCard
            styles={styles}
            icon="👨‍👩‍👧"
            title="People & Names"
            level="Coming Soon"
            duration="5 min"
            description="Practice remembering familiar people and names."
            disabled
          />

          <GameCard
            styles={styles}
            icon="🎯"
            title="Attention Focus"
            level="Coming Soon"
            duration="4 min"
            description="Simple activities to practice attention and focus."
            disabled
          />
        </div>
      </main>
    </div>
  );
}