"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export function ContinuumMark({
  className = "w-7 h-7",
  strokeColor = "currentColor",
  accentColor = "#2563EB",
}: {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Qorvaynology Continuum Mark"
    >
      <circle
        cx="32"
        cy="44"
        r="15"
        stroke={strokeColor}
        strokeWidth="8"
      />
      <path
        d="M47 28 L47 72 Q47 86 61 86 L84 28"
        stroke={strokeColor}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 28 L70 54"
        stroke={accentColor}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RegisteredMark({ className = "" }: { className?: string }) {
  return (
    <sup
      aria-hidden="true"
      className={`font-display font-medium leading-none align-super select-none ${className}`}
    >
      ®
    </sup>
  );
}

export function TeamAvatar({
  initials,
  name,
  photo,
  alt,
  tone = "from-[#2563EB]/40 via-[#0B1020] to-[#040711]",
  size = "md",
  active = false,
  priority = false,
}: {
  initials: string;
  name: string;
  photo?: string;
  alt?: string;
  tone?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  active?: boolean;
  priority?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photo]);

  const sizeConfig = {
    xs: { cls: "w-7 h-7 text-[10px]", px: 28, sizes: "28px" },
    sm: { cls: "w-10 h-10 text-xs", px: 40, sizes: "40px" },
    md: { cls: "w-12 h-12 text-sm", px: 48, sizes: "48px" },
    lg: { cls: "w-20 h-20 text-xl", px: 80, sizes: "80px" },
    xl: { cls: "w-32 h-32 md:w-40 md:h-40 text-3xl", px: 160, sizes: "160px" },
  }[size];

  const showPhoto = Boolean(photo) && !imgFailed;

  return (
    <div
      title={name}
      className={`relative rounded-full overflow-hidden flex items-center justify-center shrink-0 select-none bg-gradient-to-br ${tone} ${sizeConfig.cls} ${
        active
          ? "ring-2 ring-[#2563EB] shadow-[0_0_24px_rgba(37,99,235,0.35)]"
          : "ring-1 ring-white/20"
      } transition-all duration-300`}
    >
      <span
        aria-hidden={showPhoto}
        className="relative z-10 font-display font-semibold tracking-tight text-white"
      >
        {initials}
      </span>

      {showPhoto && photo && (
        <Image
          src={photo}
          alt={alt || `${name}, Qorvaynology`}
          width={sizeConfig.px}
          height={sizeConfig.px}
          sizes={sizeConfig.sizes}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top z-20"
        />
      )}
    </div>
  );
}
