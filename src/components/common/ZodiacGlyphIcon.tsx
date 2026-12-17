"use client";

import React from "react";
import type { ZodiacSignId } from "@/lib/engines/dailyHoroscopeEngine";

interface ZodiacGlyphIconProps {
  signId: ZodiacSignId;
  className?: string;
}

/**
 * Song-Edition Astronomical Line-Art Vector Glyphs for the 12 Zodiac Signs.
 * Pure crisp SVG paths (`currentColor`) — zero OS emoji rendering drift across iOS/Android/Desktop.
 */
export function ZodiacGlyphIcon({ signId, className = "w-3.5 h-3.5" }: ZodiacGlyphIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {signId === "aries" && (
        <>
          <path d="M12 20V9" />
          <path d="M12 10C12 6.5 9.2 4 6.5 4C4.5 4 3.5 5.4 3.5 7C3.5 8.4 4.4 9.5 5.6 9.8" />
          <path d="M12 10C12 6.5 14.8 4 17.5 4C19.5 4 20.5 5.4 20.5 7C20.5 8.4 19.6 9.5 18.4 9.8" />
        </>
      )}
      {signId === "taurus" && (
        <>
          <circle cx="12" cy="14.5" r="5.5" />
          <path d="M5.5 4.5C6.8 7.6 9.1 9 12 9C14.9 9 17.2 7.6 18.5 4.5" />
        </>
      )}
      {signId === "gemini" && (
        <>
          <path d="M5.5 4.5C8 6.2 16 6.2 18.5 4.5" />
          <path d="M5.5 19.5C8 17.8 16 17.8 18.5 19.5" />
          <path d="M9 6V18" />
          <path d="M15 6V18" />
        </>
      )}
      {signId === "cancer" && (
        <>
          <circle cx="7.5" cy="9" r="3" />
          <path d="M7.5 6C12 5 16.5 6.8 19 10.5" />
          <circle cx="16.5" cy="15" r="3" />
          <path d="M16.5 18C12 19 7.5 17.2 5 13.5" />
        </>
      )}
      {signId === "leo" && (
        <>
          <circle cx="7.5" cy="14.5" r="3" />
          <path d="M10.2 13.2C9.4 9.5 11.2 5.5 14.5 5.5C17.2 5.5 18.5 7.8 17.5 10.8L15.5 16.2C14.8 18 16 19.5 17.8 19.5C19 19.5 19.8 18.8 20.2 17.8" />
        </>
      )}
      {signId === "virgo" && (
        <>
          <path d="M4.5 6V17" />
          <path d="M4.5 9C4.5 6.8 6.3 6 7.8 6C9.3 6 10 7.2 10 9V17" />
          <path d="M10 9C10 6.8 11.8 6 13.3 6C14.8 6 15.5 7.2 15.5 9V16.5C15.5 18.5 16.8 20 18.8 20" />
          <path d="M15.5 10.5C17.5 9.2 19.8 10.2 19.8 12.6C19.8 15.5 16.2 17.8 12.5 19.5" />
        </>
      )}
      {signId === "libra" && (
        <>
          <path d="M4 18.5H20" />
          <path d="M4 14.5H8.5C7.6 13.6 7 12.2 7 10.8C7 8 9.2 5.8 12 5.8C14.8 5.8 17 8 17 10.8C17 12.2 16.4 13.6 15.5 14.5H20" />
        </>
      )}
      {signId === "scorpio" && (
        <>
          <path d="M4.5 6V16.5" />
          <path d="M4.5 9C4.5 6.8 6.2 6 7.7 6C9.2 6 10 7.2 10 9V16.5" />
          <path d="M10 9C10 6.8 11.7 6 13.2 6C14.7 6 15.5 7.2 15.5 9V16C15.5 18.2 17.4 19 19.5 17.2" />
          <path d="M17.2 16.2L19.8 16.8L19.2 19.4" />
        </>
      )}
      {signId === "sagittarius" && (
        <>
          <path d="M5 19L19 5" />
          <path d="M12.5 5H19V11.5" />
          <path d="M7.5 11.5L12.5 16.5" />
        </>
      )}
      {signId === "capricorn" && (
        <>
          <path d="M4.5 6.5L8.5 16.5L12.5 8.5C13.5 6.5 16 6.8 16 9.5V16.5C16 18.5 14.2 19.8 12.2 19.2" />
          <circle cx="17.8" cy="14.5" r="2.6" />
        </>
      )}
      {signId === "aquarius" && (
        <>
          <path d="M3.5 10L6.8 7L10.2 10L13.6 7L17 10L20.5 7" />
          <path d="M3.5 16.5L6.8 13.5L10.2 16.5L13.6 13.5L17 16.5L20.5 13.5" />
        </>
      )}
      {signId === "pisces" && (
        <>
          <path d="M6 4.5C9.5 8.5 9.5 15.5 6 19.5" />
          <path d="M18 4.5C14.5 8.5 14.5 15.5 18 19.5" />
          <path d="M4.5 12H19.5" />
        </>
      )}
    </svg>
  );
}
