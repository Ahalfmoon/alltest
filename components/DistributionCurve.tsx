interface Props {
  /** estimated percentile 1-99 */
  percentile: number;
  accent: string;
  text: string;
  subtext: string;
}

/**
 * Bell-curve "where you land" visual — inspired by IQ-style population charts.
 * The curve is illustrative; the marker sits at the user's estimated percentile.
 */
export default function DistributionCurve({ percentile, accent, text, subtext }: Props) {
  const W = 320;
  const H = 118;
  const baseY = 100;
  const peakY = 14;
  const cx = W / 2;
  const sigma = 52;

  const pts: string[] = [];
  for (let x = 0; x <= W; x += 4) {
    const d = (x - cx) / sigma;
    const y = baseY - (baseY - peakY) * Math.exp(-0.5 * d * d);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const curve = `M0,${baseY} L${pts.join(" L")} L${W},${baseY} Z`;
  const curveLine = `M${pts.join(" L")}`;

  const markerX = 14 + (percentile / 100) * (W - 28);
  const markerD = (markerX - cx) / sigma;
  const markerY = baseY - (baseY - peakY) * Math.exp(-0.5 * markerD * markerD);

  // Shaded region under the curve to the left of the marker
  const shade: string[] = [];
  for (let x = 0; x <= markerX; x += 4) {
    const d = (x - cx) / sigma;
    const y = baseY - (baseY - peakY) * Math.exp(-0.5 * d * d);
    shade.push(`${x},${y.toFixed(1)}`);
  }
  const lastD = (markerX - cx) / sigma;
  const lastY = baseY - (baseY - peakY) * Math.exp(-0.5 * lastD * lastD);
  const shadePath = `M0,${baseY} L${shade.join(" L")} L${markerX.toFixed(1)},${lastY.toFixed(1)} L${markerX.toFixed(1)},${baseY} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`You are around the ${percentile}th percentile`}>
        <defs>
          <linearGradient id="dc-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <path d={shadePath} fill="url(#dc-shade)" />

        <path d={curve} fill="none" stroke={subtext} strokeWidth="1.4" opacity="0.55" />

        {/* center reference */}
        <line x1={cx} y1={peakY - 4} x2={cx} y2={baseY} stroke={subtext} strokeWidth="1" strokeDasharray="2 4" opacity="0.35" />

        {/* marker */}
        <line x1={markerX} y1={markerY} x2={markerX} y2={baseY} stroke={accent} strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx={markerX} cy={markerY} r="4.5" fill={accent} />
        <circle cx={markerX} cy={markerY} r="9" fill={accent} opacity="0.22" />

        {/* baseline */}
        <line x1="0" y1={baseY} x2={W} y2={baseY} stroke={subtext} strokeWidth="1" opacity="0.3" />

        <text x="2" y={baseY + 14} fill={subtext} fontSize="8" opacity="0.7">lower</text>
        <text x={W - 2} y={baseY + 14} fill={subtext} fontSize="8" textAnchor="end" opacity="0.7">higher</text>
      </svg>
      <div className="mt-1 text-center">
        <span className="text-2xl font-black" style={{ color: accent }}>{percentile}</span>
        <span className="ml-1 text-xs font-bold" style={{ color: subtext }}>th percentile</span>
        <p className="mt-0.5 text-[11px]" style={{ color: subtext }}>
          illustrative estimate · entertainment only
        </p>
      </div>
      <span className="sr-only" style={{ color: text }}>{percentile}</span>
    </div>
  );
}
