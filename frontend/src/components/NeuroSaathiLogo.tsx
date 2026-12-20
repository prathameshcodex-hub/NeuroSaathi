import React from "react";

interface NeuroSaathiLogoProps {
  variant?: "full" | "mark";
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const logoMark = new URL(
  "../assets/branding/neurosaathi-mark.png",
  import.meta.url
).href;

export default function NeuroSaathiLogo({
  variant = "full",
  theme = "light",
  size = "md",
  className = "",
}: NeuroSaathiLogoProps) {
  const sizes = {
    sm: { image: 36, title: "text-lg" },
    md: { image: 46, title: "text-xl" },
    lg: { image: 58, title: "text-2xl" },
  };

  const isDark = theme === "dark";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        width={sizes[size].image}
        height={sizes[size].image}
        className="shrink-0 object-contain"
      />

      {variant === "full" && (
        <div className="flex flex-col">
          <span
  className={`${sizes[size].title} font-display font-extrabold tracking-tight`}
  style={{ color: isDark ? '#FFFFFF' : '#172B3A' }}
>
  Neuro
  <span style={{ color: isDark ? '#5EEAD4' : '#0F766E' }}>
    Saathi
  </span>
</span>

          <span
            className={`text-xs font-medium tracking-wide mt-1 ${
              isDark ? "text-ivory-200" : "text-navy-600"
            }`}
          >
            AI Powered Cognitive Companion
          </span>
        </div>
      )}
    </div>
  );
}