type LogoMarkProps = {
  className?: string;
};

export default function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden="true" focusable="false">
      <rect x="12" y="12" width="54" height="54" fill="#101418" />
      <rect x="9.5" y="9.5" width="54" height="54" fill="#ffd91a" />
      <rect x="6" y="6" width="54" height="54" fill="#101418" />
      <rect x="9" y="9" width="48" height="48" fill="#1b5bff" />
      <g stroke="#ffffff" strokeWidth="6" fill="none" strokeLinejoin="miter" strokeLinecap="butt">
        <path d="M18 46.5 L29.5 19.5 L41 46.5" />
        <path d="M23 37.5 H36" />
        <line x1="48" y1="19.5" x2="48" y2="46.5" />
      </g>
    </svg>
  );
}
