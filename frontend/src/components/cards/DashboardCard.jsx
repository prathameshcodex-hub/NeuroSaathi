export default function DashboardCard({
  styles,
  icon,
  title,
  description,
  button,
  onClick,
}) {
  return (
    <div style={styles.dashboardCard}>
      <div style={styles.dashboardIcon}>{icon}</div>

      <h3 style={styles.dashboardTitle}>{title}</h3>

      <p style={styles.dashboardDescription}>
        {description}
      </p>

      <button
        style={styles.cardButton}
        onClick={onClick}
        type="button"
      >
        {button} →
      </button>
    </div>
  );
}