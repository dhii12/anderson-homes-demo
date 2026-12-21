interface BrandMarkProps {
  className?: string;
}

/**
 * Refined geometric AH roofline monogram honoring Anderson Homes' original emblem,
 * rendered cleanly in currentColor so it adapts seamlessly across obsidian ink and limestone paper.
 */
export function BrandMark({ className = 'h-7 w-auto' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left pitched roofline A-stroke + H vertical & crossbar */}
      <path
        d="M3 32L24.5 6H31.5V32H25.2V14.8L10.8 32H3Z"
        fill="currentColor"
      />
      <path
        d="M31.5 18.2H47.5V11H53.8V32H47.5V23.8H31.5V18.2Z"
        fill="currentColor"
      />
      {/* Subtle architectural baseline accent */}
      <rect x="57.5" y="26.5" width="3.5" height="5.5" fill="var(--accent-light)" />
    </svg>
  );
}
