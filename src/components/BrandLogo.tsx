interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Originalus „Daisy šunų kirpykla“ SVG logotipas:
 * minimalus linijinis šuns siluetas, smulkus ramunės žiedas ir rafinuota tipografija.
 */
export function BrandLogo({
  variant = 'dark',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  const primary = variant === 'light' ? '#FAF7F2' : '#34483D';
  const accent = '#C6A777';
  const petal = variant === 'light' ? '#FAF7F2' : '#849481';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist hair-line crest circle */}
        <circle cx="20" cy="20" r="18.25" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />

        {/* Small daisy flower mark */}
        <g transform="translate(27.5, 12)">
          <ellipse cx="0" cy="-3.3" rx="1.25" ry="2.5" fill={petal} />
          <ellipse cx="0" cy="3.3" rx="1.25" ry="2.5" fill={petal} />
          <ellipse cx="-3.3" cy="0" rx="2.5" ry="1.25" fill={petal} />
          <ellipse cx="3.3" cy="0" rx="2.5" ry="1.25" fill={petal} />
          <ellipse
            cx="-2.3"
            cy="-2.3"
            rx="1.15"
            ry="2.2"
            transform="rotate(-45 -2.3 -2.3)"
            fill={petal}
            opacity="0.85"
          />
          <ellipse
            cx="2.3"
            cy="-2.3"
            rx="1.15"
            ry="2.2"
            transform="rotate(45 2.3 -2.3)"
            fill={petal}
            opacity="0.85"
          />
          <ellipse
            cx="-2.3"
            cy="2.3"
            rx="1.15"
            ry="2.2"
            transform="rotate(45 -2.3 2.3)"
            fill={petal}
            opacity="0.85"
          />
          <ellipse
            cx="2.3"
            cy="2.3"
            rx="1.15"
            ry="2.2"
            transform="rotate(-45 2.3 2.3)"
            fill={petal}
            opacity="0.85"
          />
          <circle cx="0" cy="0" r="1.8" fill={accent} />
        </g>

        {/* Minimal line-art dog silhouette (ear, forehead, muzzle) */}
        <path
          d="M10.5 27.5C10.5 21.8 13.4 17.5 18.2 17.5C21.1 17.5 23.2 19.1 24.4 21.3C25.2 22.7 26.6 23.2 27.6 23.8C28.4 24.3 28.4 25.6 27.4 26.3C25.7 27.4 23 27.6 20.5 27.2C18.4 26.9 16.5 27.8 15.2 29.2"
          stroke={primary}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.4 18.8C13.6 18.9 12.2 21.1 12.2 23.7C12.2 25 12.7 26 13.8 26.6"
          stroke={primary}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="20.4" cy="22.1" r="0.95" fill={primary} />
      </svg>

      {showWordmark && (
        <span
          className={`font-serif text-[1.6rem] leading-none font-semibold tracking-[0.02em] whitespace-nowrap ${
            variant === 'light' ? 'text-[#FAF7F2]' : 'text-[#292B28]'
          }`}
        >
          Daisy
        </span>
      )}
    </span>
  );
}
