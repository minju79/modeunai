type AiSealProps = {
  size?: number;
  label?: string;
  className?: string;
};

export function AiSeal({ size = 120, label = "AI 인증", className = "" }: AiSealProps) {
  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label} 직인`}
    >
      <div
        className="animate-seal-sweep absolute inset-0 rounded-full opacity-70"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, var(--gold-bright) 18deg, transparent 50deg)",
        }}
      />
      <div className="absolute inset-[6px] rounded-full bg-background" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
          strokeDasharray="2 4"
        />
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--gold)" strokeWidth="1" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-[0.6rem] tracking-[0.25em] text-gold-bright uppercase">
          {label}
        </span>
        <span className="font-data mt-1 text-[0.55rem] tracking-widest text-foreground-muted">
          MODEUN AI
        </span>
      </div>
    </div>
  );
}
