interface SublatencyLogoProps {
  size: 36 | 28 | 26 | 22;
  className?: string;
}

export function SublatencyLogo({ size, className = '' }: SublatencyLogoProps) {
  return (
    <img
      src="/assets/sublatency-mark.svg"
      alt="Sublatency logo"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      className={`shrink-0 object-contain select-none ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
}
