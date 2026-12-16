import React from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#111827"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.25"
        />
        <path
          d="M9.5 25.5V10.5L21 25.5V10.5"
          stroke="url(#nevBrandGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26.75" cy="11.5" r="2.35" fill="#14B8A6" />
        <path
          d="M26.75 17V25.5"
          stroke="#6366F1"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="nevBrandGrad"
            x1="9.5"
            y1="10.5"
            x2="21"
            y2="25.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6366F1" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-[15px] font-extrabold tracking-[0.06em] text-ink">
        NEV <span className="font-semibold text-ink-secondary">DİJİTAL</span>
      </span>
    </span>
  );
}

