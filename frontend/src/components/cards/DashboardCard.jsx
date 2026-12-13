import Button from "../common/Button.jsx";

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

      <Button
        styles={styles}
        variant="card"
        onClick={onClick}
      >
        {button} →
      </Button>
    </div>
  );
}