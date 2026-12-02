export function Logo({ size = 38, strokeWidth = 7 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <path
        d="M30 50 H106 V64 H90 C84 64 80 68 80 74 V82 H92 V96 H28 V82 H40 V74 C40 68 36 64 30 64 C21 64 13 60 6 57 C13 53 21 50 30 50 Z"
        fill="#16120F"
      />
      <rect x="52" y="43" width="32" height="7" rx="3.5" fill="#FF5B1F" />
      <g stroke="#FF5B1F" strokeWidth={strokeWidth} strokeLinecap="round">
        <line x1="68" y1="33" x2="68" y2="13" />
        <line x1="55" y1="35" x2="45" y2="21" />
        <line x1="81" y1="35" x2="91" y2="21" />
      </g>
    </svg>
  );
}
