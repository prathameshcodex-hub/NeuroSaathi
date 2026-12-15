import logoMark from "../../assets/branding/neurosaathi-mark.png";

export default function Logo({ styles }) {
  return (
    <div style={styles.logo}>
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        style={{
          width: "48px",
          height: "48px",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />

      <div>
        <div style={styles.logoText}>
          <span style={{ color: "#0E1F2F" }}>Neuro</span>
          <span style={{ color: "#0F7C83" }}>Saathi</span>
        </div>

        <div style={styles.logoSubtext}>
          AI Powered Cognitive Companion
        </div>
      </div>
    </div>
  );
}