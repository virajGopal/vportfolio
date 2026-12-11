interface MonogramProps {
  className?: string;
}

export function Monogram({ className = "w-8 h-8" }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="9"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.25"
        fill="rgba(255,255,255,0.03)"
      />
      <path
        d="M9.5 13L15.5 27L21.5 13"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 15.5C29.3 13.9 27.4 13 25.2 13C21.6 13 19.2 15.8 19.2 20C19.2 24.2 21.6 27 25.4 27C28.4 27 30.5 25.1 30.5 22.3V20.5H25.8"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
