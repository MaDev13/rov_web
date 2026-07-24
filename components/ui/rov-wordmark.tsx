"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface RovWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "h-7 w-auto",
  md: "h-9 w-auto",
  lg: "h-14 w-auto sm:h-16",
};

/** Wordmark SVG — solo letras ROV, siempre legible */
export function RovWordmark({ className, size = "md" }: RovWordmarkProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `rov-mark-${uid}`;

  return (
    <svg
      viewBox="0 0 148 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizes[size], "shrink-0", className)}
      role="img"
      aria-label="ROV"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="148" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8FD63A" />
          <stop offset="0.45" stopColor="#4F9E28" />
          <stop offset="1" stopColor="#1A4D0E" />
        </linearGradient>
      </defs>

      <path
        fill={`url(#${gradId})`}
        d="M8 6h22c8.3 0 14.5 4.8 14.5 13.2 0 5.6-2.8 9.6-7.4 11.6L46 42h-12.5l-7.8-10.4H20V42H8V6zm12 8.2v9h9.2c3.6 0 5.8-1.8 5.8-4.6s-2.2-4.4-5.8-4.4H20z"
      />

      <path
        fill={`url(#${gradId})`}
        fillRule="evenodd"
        d="M74 4c12.7 0 22.5 9.2 22.5 20S86.7 44 74 44 51.5 34.8 51.5 24 61.3 4 74 4zm0 9.5c-6.4 0-11 4.6-11 10.5s4.6 10.5 11 10.5 11-4.6 11-10.5-4.6-10.5-11-10.5z"
      />

      <path
        fill="#F8FCF5"
        d="M67.2 18.2h6.2v12.4h-4.4a1.8 1.8 0 0 1-1.8-1.8V18.2zm7.4 0h6.2v10.6a1.8 1.8 0 0 1-1.8 1.8h-4.4V18.2z"
      />
      <path
        stroke="#2E7D1A"
        strokeWidth="1.2"
        strokeLinecap="round"
        d="M74 18.2v12.4"
      />

      <path
        fill={`url(#${gradId})`}
        d="M96 6h12.2L116.5 30.5 124.8 6H137L122.2 42h-11.4L96 6z"
      />

      <path
        fill="#8FD63A"
        d="M132.5 28c3.2 1.4 6.8 4.2 8.8 7.2-2.8.2-6.4-.4-9.2-1.6-1.6-3-1.4-5.2.4-5.6z"
        opacity="0.9"
      />
    </svg>
  );
}
