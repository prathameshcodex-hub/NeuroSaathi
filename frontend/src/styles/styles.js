/* =========================================================
   NEUROSAATHI — SHARED INLINE STYLE SYSTEM
   Visual direction: premium, calm, human-centred cognitive care
   Palette and typography aligned with the Figma design tokens.
   Keep the existing style keys: page components depend on them.
========================================================= */

const styles = {
  /* ---------------------------------------------------------
     ONBOARDING / WELCOME
  --------------------------------------------------------- */
  welcomePage: {
    minHeight: "100vh",
    width: "100%",
    background:
      "radial-gradient(circle at 14% 16%, rgba(34,146,159,0.10), transparent 30%), radial-gradient(circle at 86% 82%, rgba(118,108,181,0.09), transparent 28%), linear-gradient(135deg, var(--ns-ivory-100) 0%, var(--ns-ivory-50) 55%, var(--ns-sage-50) 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "clamp(20px, 4vw, 48px)",
    fontFamily: "var(--ns-font-body)",
    color: "var(--ns-text-primary)",
    boxSizing: "border-box",
  },

  welcomeCard: {
    width: "100%",
    maxWidth: "760px",
    background: "rgba(255,255,255,0.94)",
    border: "1px solid rgba(229,221,208,0.82)",
    borderRadius: "32px",
    padding: "clamp(32px, 5.5vw, 64px)",
    textAlign: "center",
    boxShadow: "0 24px 70px rgba(14,31,47,0.10), 0 4px 16px rgba(14,31,47,0.04)",
    boxSizing: "border-box",
    backdropFilter: "blur(16px)",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "13px",
  },

  logoIcon: {
    fontSize: "42px",
    lineHeight: 1,
    flexShrink: 0,
  },

  logoText: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "clamp(27px, 3vw, 32px)",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    lineHeight: 1.05,
    letterSpacing: "-0.045em",
  },

  logoSubtext: {
    fontFamily: "var(--ns-font-body)",
    fontSize: "13px",
    fontWeight: "500",
    color: "var(--ns-navy-600)",
    marginTop: "6px",
    letterSpacing: "0.025em",
    lineHeight: 1.4,
  },

  welcomeBrain: {
    fontSize: "clamp(64px, 8vw, 82px)",
    lineHeight: 1,
    marginTop: "38px",
  },

  welcomeTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "clamp(38px, 5.2vw, 54px)",
    lineHeight: 1.08,
    color: "var(--ns-navy-950)",
    margin: "26px 0 18px",
    fontWeight: "800",
    letterSpacing: "-0.045em",
  },

  welcomeText: {
    fontFamily: "var(--ns-font-body)",
    fontSize: "19px",
    lineHeight: 1.75,
    color: "var(--ns-navy-600)",
    maxWidth: "560px",
    margin: "0 auto",
  },

  welcomeFeatures: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    margin: "30px 0",
  },

  featurePill: {
    background: "var(--ns-teal-50)",
    color: "var(--ns-teal-800)",
    border: "1px solid var(--ns-teal-100)",
    padding: "11px 17px",
    borderRadius: "var(--ns-radius-full)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "15px",
    fontWeight: "600",
    lineHeight: 1.35,
  },

  primaryButton: {
    border: "1px solid var(--ns-teal-700)",
    background: "linear-gradient(135deg, var(--ns-teal-600), var(--ns-teal-800))",
    color: "#FFFFFF",
    padding: "17px 34px",
    minHeight: "56px",
    borderRadius: "16px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "18px",
    fontWeight: "800",
    letterSpacing: "-0.015em",
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(15,92,102,0.22)",
    transition: "transform 180ms ease, box-shadow 180ms ease, background 180ms ease",
  },

  smallNote: {
    color: "var(--ns-navy-500)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "13px",
    fontWeight: "500",
    marginTop: "20px",
    letterSpacing: "0.08em",
    lineHeight: 1.5,
  },

  /* ---------------------------------------------------------
     SHARED PAGE SHELL / HEADER
  --------------------------------------------------------- */
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at 92% 4%, rgba(34,146,159,0.055), transparent 25%), var(--ns-background)",
    fontFamily: "var(--ns-font-body)",
    color: "var(--ns-text-primary)",
    fontSize: "18px",
    lineHeight: 1.6,
  },

  header: {
    minHeight: "88px",
    background: "rgba(253,251,248,0.94)",
    borderBottom: "1px solid var(--ns-border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "0 clamp(20px, 5vw, 64px)",
    boxSizing: "border-box",
    position: "sticky",
    top: 0,
    zIndex: 20,
    backdropFilter: "blur(16px)",
  },

  profileButton: {
    width: "48px",
    height: "48px",
    minWidth: "48px",
    minHeight: "48px",
    borderRadius: "50%",
    border: "1px solid var(--ns-border)",
    background: "var(--ns-surface)",
    color: "var(--ns-teal-800)",
    fontFamily: "var(--ns-font-display)",
    fontSize: "21px",
    cursor: "pointer",
    boxShadow: "var(--ns-shadow-sm)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  backButton: {
    border: "none",
    background: "transparent",
    color: "var(--ns-teal-800)",
    fontFamily: "var(--ns-font-body)",
    fontWeight: "700",
    fontSize: "17px",
    cursor: "pointer",
    minWidth: "82px",
    minHeight: "48px",
    padding: "8px 4px",
    textAlign: "left",
    borderRadius: "10px",
  },

  container: {
    width: "min(92%, 1180px)",
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "clamp(30px, 4vw, 50px) 0 76px",
    boxSizing: "border-box",
  },

  gameContainer: {
    width: "min(92%, 920px)",
    maxWidth: "920px",
    margin: "0 auto",
    padding: "clamp(30px, 4vw, 50px) 0 76px",
    textAlign: "center",
    boxSizing: "border-box",
  },

  voiceContainer: {
    width: "min(92%, 760px)",
    maxWidth: "760px",
    margin: "0 auto",
    padding: "clamp(36px, 5vw, 64px) 0 76px",
    textAlign: "center",
    boxSizing: "border-box",
  },

  /* ---------------------------------------------------------
     TYPOGRAPHY / DASHBOARD INTRO
  --------------------------------------------------------- */
  greeting: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "24px",
    marginBottom: "36px",
  },

  eyebrow: {
    color: "var(--ns-teal-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "13px",
    fontWeight: "800",
    letterSpacing: "0.12em",
    lineHeight: 1.4,
    margin: "0 0 10px",
    textTransform: "uppercase",
  },

  mainTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "clamp(36px, 4.5vw, 46px)",
    lineHeight: 1.12,
    letterSpacing: "-0.04em",
    color: "var(--ns-navy-950)",
    margin: "0 0 12px",
    fontWeight: "800",
  },

  pageTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "clamp(34px, 4vw, 42px)",
    lineHeight: 1.14,
    letterSpacing: "-0.035em",
    margin: "0 0 12px",
    fontWeight: "800",
    color: "var(--ns-navy-950)",
  },

  subtitle: {
    fontFamily: "var(--ns-font-body)",
    color: "var(--ns-navy-600)",
    fontSize: "18px",
    lineHeight: 1.7,
    margin: 0,
    fontWeight: "400",
  },

  streakBox: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "18px",
    padding: "16px 22px",
    boxShadow: "var(--ns-shadow-sm)",
    display: "flex",
    alignItems: "center",
    gap: "9px",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "16px",
    fontWeight: "600",
  },

  streakIcon: {
    fontSize: "26px",
    lineHeight: 1,
  },

  /* ---------------------------------------------------------
     PATIENT DASHBOARD
  --------------------------------------------------------- */
  baselineCard: {
    background: "linear-gradient(115deg, var(--ns-teal-100) 0%, var(--ns-sage-50) 100%)",
    borderRadius: "24px",
    padding: "clamp(22px, 3vw, 30px)",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "42px",
    border: "1px solid rgba(22,118,130,0.14)",
    boxShadow: "var(--ns-shadow-sm)",
  },

  baselineIcon: {
    fontSize: "40px",
    lineHeight: 1,
    flexShrink: 0,
  },

  baselineContent: {
    flex: 1,
    minWidth: 0,
    textAlign: "left",
  },

  cardTitle: {
    fontFamily: "var(--ns-font-display)",
    margin: "0 0 8px",
    fontSize: "24px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
  },

  cardText: {
    fontFamily: "var(--ns-font-body)",
    margin: 0,
    color: "var(--ns-navy-600)",
    lineHeight: 1.65,
    fontSize: "17px",
  },

  smallPrimaryButton: {
    border: "1px solid var(--ns-teal-700)",
    background: "linear-gradient(135deg, var(--ns-teal-600), var(--ns-teal-800))",
    color: "#FFFFFF",
    borderRadius: "13px",
    padding: "13px 21px",
    minHeight: "48px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "16px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 7px 18px rgba(15,92,102,0.16)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  sectionTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "28px",
    lineHeight: 1.2,
    letterSpacing: "-0.03em",
    color: "var(--ns-navy-900)",
    fontWeight: "800",
    margin: "0 0 20px",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "24px",
  },

  dashboardCard: {
    background: "var(--ns-surface)",
    borderRadius: "26px",
    padding: "clamp(22px, 2.6vw, 30px)",
    boxShadow: "var(--ns-shadow-md)",
    border: "1px solid rgba(229,221,208,0.9)",
    textAlign: "left",
    minWidth: 0,
    transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
  },

  dashboardIcon: {
    fontSize: "44px",
    lineHeight: 1.1,
    marginBottom: "18px",
  },

  dashboardTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "24px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 10px",
  },

  dashboardDescription: {
    fontFamily: "var(--ns-font-body)",
    color: "var(--ns-navy-600)",
    fontSize: "18px",
    lineHeight: 1.65,
    minHeight: "58px",
    margin: "0 0 24px",
  },

  cardButton: {
    border: "1px solid var(--ns-teal-100)",
    background: "var(--ns-teal-50)",
    color: "var(--ns-teal-800)",
    padding: "13px 18px",
    minHeight: "48px",
    borderRadius: "13px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "16px",
    fontWeight: "800",
    cursor: "pointer",
    transition: "background 180ms ease, transform 180ms ease",
  },

  quickRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "28px",
    flexWrap: "wrap",
  },

  quickButton: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "14px",
    padding: "14px 19px",
    minHeight: "48px",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "var(--ns-shadow-sm)",
    transition: "border-color 180ms ease, transform 180ms ease",
  },

  safetyCard: {
    display: "flex",
    gap: "16px",
    background: "var(--ns-coral-50)",
    border: "1px solid var(--ns-coral-100)",
    borderRadius: "20px",
    padding: "20px",
    marginTop: "30px",
    alignItems: "flex-start",
  },

  safetyIcon: {
    fontSize: "27px",
    lineHeight: 1,
    flexShrink: 0,
  },

  safetyTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "17px",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 5px",
  },

  safetyText: {
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "15px",
    lineHeight: 1.65,
    margin: "5px 0 0",
  },

  /* ---------------------------------------------------------
     PAGE HEADERS / COGNITIVE GAMES
  --------------------------------------------------------- */
  pageHeader: {
    marginBottom: "38px",
  },

  gameHeader: {
    marginBottom: "36px",
  },

  gameGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "24px",
  },

  gameCard: {
    background: "var(--ns-surface)",
    borderRadius: "26px",
    padding: "clamp(22px, 2.6vw, 30px)",
    textAlign: "left",
    border: "1px solid var(--ns-border)",
    boxShadow: "var(--ns-shadow-md)",
    minWidth: 0,
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  gameIcon: {
    fontSize: "48px",
    lineHeight: 1,
    marginBottom: "20px",
  },

  gameTopRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "14px",
  },

  levelBadge: {
    background: "var(--ns-sage-100)",
    color: "var(--ns-sage-700)",
    padding: "7px 12px",
    borderRadius: "var(--ns-radius-full)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "13px",
    fontWeight: "800",
    lineHeight: 1.3,
  },

  duration: {
    color: "var(--ns-navy-500)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "14px",
    fontWeight: "500",
  },

  gameTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "25px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 10px",
  },

  gameDescription: {
    fontFamily: "var(--ns-font-body)",
    color: "var(--ns-navy-600)",
    fontSize: "18px",
    lineHeight: 1.65,
    minHeight: "58px",
    margin: "0 0 18px",
  },

  gameButton: {
    width: "100%",
    marginTop: "12px",
    border: "1px solid var(--ns-teal-700)",
    background: "linear-gradient(135deg, var(--ns-teal-600), var(--ns-teal-800))",
    color: "#FFFFFF",
    padding: "15px 18px",
    minHeight: "54px",
    borderRadius: "14px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "17px",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(15,92,102,0.16)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  disabledButton: {
    background: "var(--ns-ivory-200)",
    borderColor: "var(--ns-ivory-200)",
    color: "var(--ns-navy-500)",
    cursor: "not-allowed",
    boxShadow: "none",
  },

  /* ---------------------------------------------------------
     MEMORY MATCH / GAMEPLAY
  --------------------------------------------------------- */
  scoreRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "32px",
  },

  scoreBox: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "18px",
    padding: "16px 28px",
    minWidth: "116px",
    boxShadow: "var(--ns-shadow-sm)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "15px",
  },

  memoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "16px",
    width: "100%",
    maxWidth: "560px",
    margin: "0 auto",
  },

  memoryCard: {
    aspectRatio: "1",
    border: "1px solid rgba(255,255,255,0.24)",
    borderRadius: "20px",
    background: "linear-gradient(145deg, var(--ns-teal-600), var(--ns-teal-800))",
    color: "#FFFFFF",
    fontFamily: "var(--ns-font-display)",
    fontSize: "clamp(30px, 4vw, 42px)",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 10px 22px rgba(15,92,102,0.18)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  memoryCardFlipped: {
    background: "var(--ns-surface)",
    color: "var(--ns-navy-900)",
    border: "2px solid var(--ns-teal-500)",
    boxShadow: "0 8px 22px rgba(22,118,130,0.12)",
  },

  successCard: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "28px",
    padding: "clamp(28px, 4vw, 40px)",
    maxWidth: "540px",
    margin: "0 auto",
    boxShadow: "var(--ns-shadow-lg)",
  },

  successEmoji: {
    fontSize: "60px",
    lineHeight: 1,
  },

  successTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "32px",
    lineHeight: 1.2,
    letterSpacing: "-0.03em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "14px 0",
  },

  successText: {
    color: "var(--ns-navy-600)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "18px",
    lineHeight: 1.7,
    marginBottom: "28px",
  },

  /* ---------------------------------------------------------
     SEQUENCE CHALLENGE
  --------------------------------------------------------- */
  sequenceScore: {
    display: "inline-block",
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    padding: "14px 26px",
    borderRadius: "16px",
    marginBottom: "28px",
    color: "var(--ns-navy-800)",
    fontFamily: "var(--ns-font-display)",
    fontSize: "18px",
    fontWeight: "700",
    boxShadow: "var(--ns-shadow-sm)",
  },

  sequenceDisplay: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "18px",
    marginBottom: "32px",
  },

  sequenceCircle: {
    width: "76px",
    height: "76px",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--ns-teal-50)",
    border: "1px solid var(--ns-teal-100)",
    fontSize: "36px",
    boxShadow: "var(--ns-shadow-sm)",
    transition: "transform 180ms ease, background 180ms ease",
  },

  chooseTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "25px",
    lineHeight: 1.25,
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    marginTop: "34px",
    marginBottom: "20px",
  },

  colorGrid: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
  },

  colorButton: {
    width: "76px",
    height: "76px",
    minWidth: "64px",
    minHeight: "64px",
    border: "2px solid var(--ns-border)",
    background: "var(--ns-surface)",
    borderRadius: "22px",
    fontSize: "32px",
    cursor: "pointer",
    boxShadow: "var(--ns-shadow-sm)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  /* ---------------------------------------------------------
     MEMORY VAULT
  --------------------------------------------------------- */
  memoryVaultHero: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
    background: "linear-gradient(120deg, var(--ns-teal-100), var(--ns-sage-100))",
    padding: "clamp(22px, 3vw, 32px)",
    border: "1px solid rgba(22,118,130,0.12)",
    borderRadius: "26px",
    marginBottom: "28px",
  },

  vaultLargeIcon: {
    fontSize: "54px",
    lineHeight: 1,
    flexShrink: 0,
  },

  vaultHeroTitle: {
    fontFamily: "var(--ns-font-display)",
    margin: "0 0 9px",
    fontSize: "26px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
  },

  vaultHeroText: {
    margin: 0,
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "17px",
    lineHeight: 1.65,
  },

  vaultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "28px",
  },

  vaultCard: {
    background: "var(--ns-surface)",
    padding: "26px",
    borderRadius: "24px",
    border: "1px solid var(--ns-border)",
    boxShadow: "var(--ns-shadow-md)",
    minWidth: 0,
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  vaultIcon: {
    fontSize: "44px",
    lineHeight: 1,
    marginBottom: "16px",
  },

  vaultCardTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "23px",
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 9px",
  },

  vaultCardText: {
    color: "var(--ns-navy-600)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "17px",
    lineHeight: 1.6,
    minHeight: "52px",
  },

  outlineButton: {
    border: "1px solid var(--ns-teal-600)",
    color: "var(--ns-teal-800)",
    background: "var(--ns-surface)",
    padding: "12px 17px",
    minHeight: "48px",
    borderRadius: "13px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "16px",
    fontWeight: "800",
    cursor: "pointer",
    transition: "background 180ms ease, transform 180ms ease",
  },

  /* ---------------------------------------------------------
     VOICE SAATHI
  --------------------------------------------------------- */
  voiceOrb: {
    width: "190px",
    height: "190px",
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 28%, #FFFFFF 0%, var(--ns-teal-100) 58%, var(--ns-sage-100) 100%)",
    border: "1px solid rgba(22,118,130,0.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "48px auto 30px",
    boxShadow: "0 0 0 12px rgba(22,118,130,0.045), 0 18px 48px rgba(14,31,47,0.09)",
    transition: "transform 260ms ease, box-shadow 260ms ease",
  },

  voiceOrbActive: {
    transform: "scale(1.045)",
    boxShadow: "0 0 0 16px rgba(22,118,130,0.08), 0 0 0 34px rgba(22,118,130,0.035), 0 18px 48px rgba(14,31,47,0.10)",
  },

  voiceOrbSpan: {
    fontSize: "64px",
    lineHeight: 1,
  },

  voiceMessage: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "22px",
    padding: "22px 24px",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "19px",
    lineHeight: 1.65,
    marginBottom: "24px",
    boxShadow: "var(--ns-shadow-md)",
  },

  voiceButton: {
    border: "1px solid var(--ns-teal-700)",
    background: "linear-gradient(135deg, var(--ns-teal-600), var(--ns-teal-800))",
    color: "#FFFFFF",
    padding: "17px 34px",
    minHeight: "56px",
    borderRadius: "var(--ns-radius-full)",
    fontFamily: "var(--ns-font-display)",
    fontWeight: "800",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(15,92,102,0.22)",
    transition: "transform 180ms ease, box-shadow 180ms ease",
  },

  voiceSuggestions: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "32px",
  },

  suggestion: {
    background: "var(--ns-teal-50)",
    border: "1px solid var(--ns-teal-100)",
    color: "var(--ns-teal-800)",
    borderRadius: "var(--ns-radius-full)",
    padding: "11px 16px",
    fontFamily: "var(--ns-font-body)",
    fontSize: "15px",
    lineHeight: 1.4,
  },

  /* ---------------------------------------------------------
     PROGRESS / INSIGHTS
  --------------------------------------------------------- */
  progressSummary: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "26px",
  },

  progressStat: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    padding: "26px",
    borderRadius: "24px",
    textAlign: "center",
    boxShadow: "var(--ns-shadow-md)",
  },

  progressStatStrong: {
    display: "block",
    fontFamily: "var(--ns-font-display)",
    fontSize: "34px",
    lineHeight: 1.15,
    fontWeight: "800",
    letterSpacing: "-0.035em",
    color: "var(--ns-teal-800)",
  },

  chartCard: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "26px",
    padding: "clamp(22px, 3vw, 34px)",
    marginBottom: "24px",
    boxShadow: "var(--ns-shadow-md)",
  },

  chartTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "25px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    margin: "0 0 24px",
    color: "var(--ns-navy-900)",
  },

  chart: {
    height: "230px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-around",
    gap: "15px",
    borderBottom: "1px solid var(--ns-border)",
  },

  chartColumn: {
    height: "100%",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "9px",
    color: "var(--ns-navy-600)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "14px",
  },

  chartBar: {
    width: "70%",
    maxWidth: "48px",
    minHeight: "15px",
    background: "linear-gradient(180deg, var(--ns-teal-500), var(--ns-teal-800))",
    borderRadius: "12px 12px 3px 3px",
    boxShadow: "0 5px 12px rgba(22,118,130,0.16)",
  },

  insightCard: {
    background: "var(--ns-sage-50)",
    border: "1px solid var(--ns-sage-200)",
    borderRadius: "22px",
    padding: "22px",
    display: "flex",
    alignItems: "flex-start",
    gap: "17px",
  },

  insightIcon: {
    fontSize: "34px",
    lineHeight: 1,
    flexShrink: 0,
  },

  insightTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "21px",
    lineHeight: 1.3,
    letterSpacing: "-0.02em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 7px",
  },

  insightText: {
    margin: 0,
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "16px",
    lineHeight: 1.65,
  },

  /* ---------------------------------------------------------
     CAREGIVER / PATIENT OVERVIEW
  --------------------------------------------------------- */
  patientCard: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "26px",
    padding: "26px",
    display: "flex",
    alignItems: "center",
    gap: "22px",
    marginBottom: "24px",
    boxShadow: "var(--ns-shadow-md)",
  },

  patientAvatar: {
    width: "76px",
    height: "76px",
    minWidth: "76px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, var(--ns-teal-100), var(--ns-lavender-100))",
    color: "var(--ns-teal-800)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--ns-font-display)",
    fontSize: "32px",
    fontWeight: "800",
    boxShadow: "inset 0 0 0 1px rgba(22,118,130,0.10)",
  },

  patientName: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "24px",
    lineHeight: 1.25,
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 6px",
  },

  patientInfo: {
    margin: "0 0 10px",
    color: "var(--ns-navy-600)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "16px",
    lineHeight: 1.5,
  },

  activeBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    color: "var(--ns-sage-700)",
    background: "var(--ns-sage-100)",
    borderRadius: "var(--ns-radius-full)",
    padding: "6px 11px",
    fontFamily: "var(--ns-font-body)",
    fontSize: "13px",
    fontWeight: "800",
  },

  caregiverGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "18px",
    marginBottom: "24px",
  },

  caregiverStat: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "22px",
    padding: "22px",
    textAlign: "center",
    boxShadow: "var(--ns-shadow-sm)",
  },

  reportCard: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "26px",
    padding: "28px",
    boxShadow: "var(--ns-shadow-md)",
  },

  reportTitle: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "25px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    marginTop: 0,
  },

  activityRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    padding: "18px 0",
    borderBottom: "1px solid var(--ns-border)",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "16px",
    lineHeight: 1.5,
  },

  caregiverNotice: {
    display: "flex",
    alignItems: "flex-start",
    gap: "13px",
    background: "var(--ns-coral-50)",
    border: "1px solid var(--ns-coral-100)",
    borderRadius: "18px",
    padding: "18px 20px",
    marginTop: "24px",
    color: "var(--ns-navy-700)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "15px",
    lineHeight: 1.65,
  },

  /* ---------------------------------------------------------
     PATIENT PROFILE / SETTINGS
  --------------------------------------------------------- */
  profileCard: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "28px",
    padding: "clamp(28px, 4vw, 42px)",
    textAlign: "center",
    boxShadow: "var(--ns-shadow-md)",
    marginBottom: "24px",
  },

  profileAvatar: {
    width: "104px",
    height: "104px",
    borderRadius: "32px",
    background: "linear-gradient(135deg, var(--ns-teal-100), var(--ns-lavender-100))",
    color: "var(--ns-teal-800)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 18px",
    fontFamily: "var(--ns-font-display)",
    fontSize: "42px",
    fontWeight: "800",
    boxShadow: "inset 0 0 0 1px rgba(22,118,130,0.10)",
  },

  profileName: {
    fontFamily: "var(--ns-font-display)",
    fontSize: "27px",
    lineHeight: 1.25,
    letterSpacing: "-0.025em",
    fontWeight: "800",
    color: "var(--ns-navy-900)",
    margin: "0 0 7px",
  },

  profileAge: {
    color: "var(--ns-navy-600)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "17px",
    lineHeight: 1.5,
    margin: 0,
  },

  settingsList: {
    background: "var(--ns-surface)",
    border: "1px solid var(--ns-border)",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "var(--ns-shadow-md)",
  },

  settingRow: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "22px 24px",
    borderBottom: "1px solid var(--ns-border)",
    color: "var(--ns-navy-800)",
    fontFamily: "var(--ns-font-body)",
    fontSize: "17px",
    lineHeight: 1.55,
  },
};

export default styles;
