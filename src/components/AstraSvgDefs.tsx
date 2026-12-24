import React from "react";

/**
 * Minimal geometric brand accent mark for Qorvaynology studio layouts.
 * Legacy fractalNoise / hero ink-bar filters have been removed.
 */
export function StudioSpark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2L21 15L34 18L21 21L18 34L15 21L2 18L15 15L18 2Z" />
    </svg>
  );
}
