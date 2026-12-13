import Logo from "./Logo.jsx";

export default function Header({
  styles,
  onBack,
  backLabel = "Home",
  onProfile,
  variant = "page",
}) {
  return (
    <header style={styles.header}>
      {variant === "home" ? (
        <>
          <Logo styles={styles} />

          <button
            type="button"
            style={styles.profileButton}
            onClick={onProfile}
            aria-label="Open profile"
          >
            👤
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            style={styles.backButton}
            onClick={onBack}
            aria-label={`Go back to ${backLabel}`}
          >
            ← {backLabel}
          </button>

          <Logo styles={styles} />

          <div style={{ width: "70px" }} aria-hidden="true" />
        </>
      )}
    </header>
  );
}