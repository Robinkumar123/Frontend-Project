interface VaultDialProps {
  /** 0 to 1, how "full" the progress ring is */
  progress: number;
  size?: number;
  primaryText: string;
  secondaryText?: string;
  variant?: 'accent' | 'success' | 'warning';
}

const VARIANT_COLORS: Record<string, string> = {
  accent: 'var(--accent)',
  success: 'var(--success)',
  warning: 'var(--warning)',
};

/**
 * The signature motif of VAULT82: a combination-lock dial used everywhere a
 * countdown or live gauge appears (drop timers, stock levels). Ticks around
 * the ring reference a physical vault dial; the progress arc communicates
 * urgency at a glance.
 */
export default function VaultDial({
  progress,
  size = 130,
  primaryText,
  secondaryText,
  variant = 'accent',
}: VaultDialProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - clamped);
  const center = 60;
  const color = VARIANT_COLORS[variant];

  const ticks = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * 2 * Math.PI - Math.PI / 2;
    const major = i % 5 === 0;
    const outerR = 58;
    const innerR = major ? 51 : 54;
    const x1 = center + outerR * Math.cos(angle);
    const y1 = center + outerR * Math.sin(angle);
    const x2 = center + innerR * Math.cos(angle);
    const y2 = center + innerR * Math.sin(angle);
    return { x1, y1, x2, y2, major, key: i };
  });

  return (
    <svg
      className="vault-dial"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${primaryText} ${secondaryText ?? ''}`}
    >
      <circle className="dial-ring" cx={center} cy={center} r={58} />
      {ticks.map((t) => (
        <line
          key={t.key}
          className={`dial-tick${t.major ? ' major' : ''}`}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
        />
      ))}
      <circle
        className="dial-progress"
        cx={center}
        cy={center}
        r={r}
        style={{ stroke: color }}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${center} ${center})`}
      />
      <circle className="dial-center" cx={center} cy={center} r={38} />
      <text x={center} y={center - 2} textAnchor="middle" className="dial-readout">
        {primaryText}
      </text>
      {secondaryText && (
        <text x={center} y={center + 14} textAnchor="middle" className="dial-readout-label">
          {secondaryText}
        </text>
      )}
    </svg>
  );
}
