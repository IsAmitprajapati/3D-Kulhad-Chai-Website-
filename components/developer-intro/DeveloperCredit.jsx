"use client";
import { DEVELOPER, openDeveloperIntro } from "./developer";

/**
 * "Developed by Amit Prajapati" chip with the profile photo; click opens the developer popup.
 * variant="stacked" shows the two-line header style (DEVELOPED BY / name) with an online dot.
 */
export default function DeveloperCredit({ variant = "inline", prefix = "", className = "" }) {
  return (
    <button
      type="button"
      onClick={openDeveloperIntro}
      title={`View ${DEVELOPER.name}'s profile`}
      className={`dev-credit dev-credit--${variant} ${className}`}
    >
      <span className="dev-avatar">
        <img src={DEVELOPER.photo} alt="" width={32} height={32} />
        {variant === "stacked" && <i className="dev-online" />}
      </span>
      {variant === "stacked" ? (
        <span className="dev-stack">
          <small>Developed by</small>
          <strong>{DEVELOPER.name}</strong>
        </span>
      ) : (
        <span>
          {prefix}Developed by <strong>{DEVELOPER.name}</strong>
        </span>
      )}
    </button>
  );
}
