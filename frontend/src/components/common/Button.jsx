export default function Button({
  styles,
  variant = "primary",
  onClick,
  children,
  type = "button",
  disabled = false,
  ariaLabel,
  style,
  ...rest
}) {
  const variants = {
    primary: styles.primaryButton,
    small: styles.smallPrimaryButton,
    card: styles.cardButton,
    back: styles.backButton,
    outline: styles.outlineButton,
    profile: styles.profileButton,
  };

  const buttonStyle = variants[variant] || styles.primaryButton;

  return (
    <button
      {...rest}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{
        ...buttonStyle,
        ...style,
        ...(disabled
          ? { opacity: 0.6, cursor: "not-allowed" }
          : {}),
      }}
    >
      {children}
    </button>
  );
}