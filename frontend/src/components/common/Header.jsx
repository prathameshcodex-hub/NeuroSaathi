import Logo from "./Logo.jsx";
import Button from "./Button.jsx";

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

          <Button
            styles={styles}
            variant="profile"
            onClick={onProfile}
            ariaLabel="Open profile"
          >
            👤
          </Button>
        </>
      ) : (
        <>
          <Button
            styles={styles}
            variant="back"
            onClick={onBack}
            ariaLabel={`Go back to ${backLabel}`}
          >
            ← {backLabel}
          </Button>

          <Logo styles={styles} />

          <div style={{ width: "70px" }} aria-hidden="true" />
        </>
      )}
    </header>
  );
}