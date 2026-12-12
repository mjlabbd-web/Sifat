import React from 'react';

export function SifatMotorLogo({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const sifatTextColor = variant === 'dark' ? 'text-white' : 'text-[#111111]';
  const bikeBodyColor = variant === 'dark' ? '#FFFFFF' : '#111111';
  const taglineColor = variant === 'dark' ? 'text-neutral-200' : 'text-[#111111]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Custom sleek sport motorcycle silhouette matching screenshot */}
      <svg
        viewBox="0 0 110 58"
        className="w-16 h-9 sm:w-20 sm:h-11 shrink-0"
        aria-hidden="true"
      >
        {/* Red aerodynamic speed swoosh behind bike */}
        <path
          d="M6 34 C24 14, 52 10, 88 22 C66 20, 42 23, 18 39 Z"
          fill="#E60012"
        />
        <path
          d="M2 41 L24 38 L16 43 Z"
          fill="#E60012"
        />
        {/* Rear & Front Wheels */}
        <circle cx="24" cy="42" r="10.5" fill="none" stroke={bikeBodyColor} strokeWidth="3.2" />
        <circle cx="24" cy="42" r="4.5" fill="none" stroke="#E60012" strokeWidth="1.8" />
        <circle cx="85" cy="42" r="10.5" fill="none" stroke={bikeBodyColor} strokeWidth="3.2" />
        <circle cx="85" cy="42" r="4.5" fill="none" stroke="#E60012" strokeWidth="1.8" />
        {/* Sportbike Fairing, Tank & Tail */}
        <path
          d="M17 26 L36 27 L48 18 L66 17 L79 25 L85 40 L78 40 L72 29 L55 36 L34 36 L25 41 L21 38 L29 31 Z"
          fill={bikeBodyColor}
        />
        {/* Red Fairing Accent & Windshield */}
        <path
          d="M47 19 L65 18 L73 25 L57 26 Z"
          fill="#E60012"
        />
        <path
          d="M63 16 L71 10 L76 19 Z"
          fill={bikeBodyColor}
        />
        {/* Exhaust & Engine Detail */}
        <path
          d="M36 37 L53 37 L49 42 L34 41 Z"
          fill="#E60012"
        />
      </svg>

      {/* Brand Wordmark + Tagline */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 font-display italic font-extrabold tracking-tight text-2xl sm:text-[28px]">
          <span className={sifatTextColor}>Sifat</span>
          <span className="text-[#E60012]">Motor</span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="h-[1.5px] w-3.5 bg-[#E60012] shrink-0" />
          <span
            className={`text-[9.5px] sm:text-[10.5px] italic font-semibold tracking-tight whitespace-nowrap ${taglineColor}`}
          >
            Drive Better. Go Further
          </span>
          <span className="h-[1.5px] w-3.5 bg-[#E60012] shrink-0" />
        </div>
      </div>
    </div>
  );
}

export function RacingSlashAccent({ className = 'w-6 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 22" className={className} aria-hidden="true">
      <polygon points="8,2 14,2 7,20 1,20" fill="#E60012" />
      <polygon points="18,2 24,2 17,20 11,20" fill="#E60012" />
    </svg>
  );
}

export function CategoryOilBottleIcon({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <rect x="26" y="10" width="16" height="7" rx="2" fill="#1F2937" />
      <rect x="28" y="17" width="12" height="3" fill="#374151" />
      <path
        d="M25 20 L43 20 L58 32 L58 66 C58 68.5 56 70 53.5 70 L20.5 70 C18 70 16 68.5 16 66 L16 32 Z"
        fill="#111111"
      />
      <path d="M44 27 L52 34 L52 43 L44 43 Z" fill="#FFFFFF" />
      <rect x="22" y="39" width="22" height="24" rx="4" fill="#262626" stroke="#404040" strokeWidth="1.5" />
      <path
        d="M33 43 C33 43 39 50.5 39 54.5 C39 57.8 36.3 60.5 33 60.5 C29.7 60.5 27 57.8 27 54.5 C27 50.5 33 43 33 43 Z"
        fill="#FFFFFF"
      />
      <path
        d="M31 53 C30.5 54.5 31 56.5 32.5 57.5"
        stroke="#111111"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function CategorySprocketIcon({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <g fill="#111111">
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i * 360) / 18;
          return (
            <rect
              key={i}
              x="37.5"
              y="7"
              width="5"
              height="9"
              rx="1.2"
              transform={`rotate(${angle} 40 40)`}
            />
          );
        })}
      </g>
      <circle cx="40" cy="40" r="27" fill="#111111" />
      <circle cx="40" cy="40" r="20" fill="#FFFFFF" />
      <g stroke="#111111" strokeWidth="4.5" strokeLinecap="round">
        <line x1="40" y1="18" x2="40" y2="62" />
        <line x1="21" y1="29" x2="59" y2="51" />
        <line x1="59" y1="29" x2="21" y2="51" />
      </g>
      <circle cx="40" cy="40" r="10.5" fill="#111111" />
      <circle cx="40" cy="40" r="5" fill="#FFFFFF" />
      <circle cx="40" cy="32.5" r="1.5" fill="#FFFFFF" />
      <circle cx="46.5" cy="43.5" r="1.5" fill="#FFFFFF" />
      <circle cx="33.5" cy="43.5" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

export function CategoryToolsIcon({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <g transform="rotate(-45 40 40)">
        <rect x="35.5" y="16" width="9" height="46" rx="2.5" fill="#1F2937" />
        <path
          d="M32 10 C29 13 29 20 34 22 L46 22 C51 20 51 13 48 10 L44 15 L36 15 Z"
          fill="#1F2937"
        />
        <circle cx="40" cy="60" r="6.5" fill="#1F2937" />
        <circle cx="40" cy="60" r="2.8" fill="#FFFFFF" />
      </g>
      <g transform="rotate(45 40 40)">
        <rect x="37" y="12" width="6" height="32" rx="1.5" fill="#4B5563" />
        <rect x="35" y="9" width="10" height="5" rx="1.5" fill="#111111" />
        <rect x="34" y="42" width="12" height="24" rx="4" fill="#111111" />
        <line x1="37" y1="47" x2="37" y2="61" stroke="#525252" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="43" y1="47" x2="43" y2="61" stroke="#525252" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FacebookIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125 0-1.484.766-2.219 1.047-2.516.281-.313.609-.375.813-.375h.594c.188 0 .453-.063.703.531.266.625.891 2.156.969 2.313.078.156.125.344.031.547-.109.203-.156.328-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.5.141.688-.078.188-.219.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.188 1.047.313.156.531.234.609.359.078.141.078.797-.172 1.5z" />
    </svg>
  );
}
