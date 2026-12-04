import { useEffect } from "react";
import { applyTheme, loadSavedTheme, useTheme } from "../../lib/theme";

/** A small hidden-in-plain-sight moon (night) or smiley cloud (day) that flips the whole site's light. */
export function ThemeToggle() {
  const theme = useTheme();
  useEffect(() => {
    loadSavedTheme();
  }, []);
  const day = theme === "day";
  return (
    <button
      type="button"
      className={"theme-toggle" + (day ? " is-day" : "")}
      onClick={() => applyTheme(day ? "night" : "day")}
      aria-pressed={day}
      aria-label={day ? "Switch back to night mode" : "Switch to day mode"}
      title={day ? "Back to night" : "A little secret"}
    >
      {day ? (
        <svg viewBox="0 0 64 44" aria-hidden="true" focusable="false">
          <g fill="#f4e9ee" stroke="#c9b9c6" strokeWidth="2">
            <circle cx="20" cy="26" r="11" />
            <circle cx="32" cy="18" r="14" />
            <circle cx="46" cy="26" r="10" />
            <rect x="9" y="26" width="46" height="12" rx="6" />
          </g>
          <circle cx="27" cy="26" r="1.8" fill="#4a3a58" />
          <circle cx="38" cy="26" r="1.8" fill="#4a3a58" />
          <path d="M29 30 q4.5 4 9 0" fill="none" stroke="#4a3a58" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="23" cy="30" rx="3" ry="1.8" fill="#ff8a9a" opacity="0.7" />
          <ellipse cx="43" cy="30" rx="3" ry="1.8" fill="#ff8a9a" opacity="0.7" />
        </svg>
      ) : (
        <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
          <path d="M28 4 A18 18 0 1 0 40 30 A15 15 0 0 1 28 4z" fill="#fff6c9" stroke="#e8d996" strokeWidth="1.5" />
          <circle cx="22" cy="24" r="1.6" fill="#7a6a2e" />
          <circle cx="29" cy="28" r="1.6" fill="#7a6a2e" />
          <path d="M20 29 q4 4.5 8 1.5" fill="none" stroke="#7a6a2e" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="18" cy="28" rx="2.2" ry="1.4" fill="#ff8a9a" opacity="0.7" />
        </svg>
      )}
    </button>
  );
}
