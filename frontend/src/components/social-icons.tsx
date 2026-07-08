/**
 * Brand glyphs for social links. lucide-react no longer ships brand marks, so
 * these are minimal inline SVGs that inherit `currentColor` and size like
 * lucide icons (className `size-*`).
 */

type IconProps = { className?: string }

export function GithubIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  )
}

/**
 * CodeForces — three ascending bars, their signature mark. Uses `fill` on
 * three rects so it reads as the brand even in a single accent color.
 */
export function CodeforcesIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M4.5 7.5A1.5 1.5 0 0 1 6 9v9a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 0 18V9a1.5 1.5 0 0 1 1.5-1.5h3Zm9-3A1.5 1.5 0 0 1 15 6v12a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 18V6a1.5 1.5 0 0 1 1.5-1.5h3Zm9 6A1.5 1.5 0 0 1 24 12v6a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 18 18v-6a1.5 1.5 0 0 1 1.5-1.5h3Z" />
    </svg>
  )
}

/** AtCoder — a stylized "A" chevron. */
export function AtcoderIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 2 1 20h4.2l6.8-11.2L18.8 20H23L12 2Zm0 8.7L8.9 16h6.2L12 10.7Z" />
    </svg>
  )
}

/** LeetCode — its interlocking-arc glyph, simplified. */
export function LeetcodeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M13.48 0a1.37 1.37 0 0 0-.98.42L6.2 6.9a3.7 3.7 0 0 0-1.06 2.6 3.7 3.7 0 0 0 1.06 2.62l4.3 4.35a3.83 3.83 0 0 0 2.72 1.12 3.83 3.83 0 0 0 2.72-1.12l1.6-1.62a1.37 1.37 0 0 0-1.95-1.94l-1.6 1.62a1.1 1.1 0 0 1-.77.32 1.1 1.1 0 0 1-.78-.32l-4.3-4.35a.98.98 0 0 1-.29-.7.98.98 0 0 1 .29-.68l6.3-6.48A1.37 1.37 0 0 0 13.48 0Zm-1.1 8.28a1.37 1.37 0 0 0 0 2.74h9.15a1.37 1.37 0 0 0 0-2.74h-9.15Z" />
    </svg>
  )
}

/** Generic globe for a personal portfolio / website link. */
export function GlobeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
    </svg>
  )
}
