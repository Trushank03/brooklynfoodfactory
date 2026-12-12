import { useId } from "react";

/** The B.F.F. badge, redrawn as an SVG so it stays crisp at any size. */
export function Logo({ size = 64, dark = false, className }: { size?: number; dark?: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const ink = dark ? "#f4e8d0" : "#3b2418";
  const paper = dark ? "transparent" : "#f4e8d0";
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label="Brooklyn Food Factory">
      <defs>
        <path id={`${id}t`} d="M 27 100 A 73 73 0 0 1 173 100" />
        <path id={`${id}b`} d="M 14 100 A 86 86 0 0 0 186 100" />
      </defs>
      <circle cx="100" cy="100" r="97" fill={paper} stroke={ink} strokeWidth="4" />
      <circle cx="100" cy="100" r="89" fill="none" stroke={ink} strokeWidth="1.2" />
      <circle cx="100" cy="100" r="55" fill="none" stroke={ink} strokeWidth="1.2" />
      <text fill={ink} fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="21" letterSpacing="5">
        <textPath href={`#${id}t`} startOffset="50%" textAnchor="middle">
          BROOKLYN
        </textPath>
      </text>
      <text fill={ink} fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="17" letterSpacing="3.5">
        <textPath href={`#${id}b`} startOffset="50%" textAnchor="middle">
          FOOD FACTORY
        </textPath>
      </text>
      <text x="100" y="116" textAnchor="middle" fill={ink} fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="44" letterSpacing="1">
        B.F.F.
      </text>
      {[
        [23, 99],
        [177, 99],
      ].map(([x, y]) => (
        <text key={x} x={x} y={y + 4} textAnchor="middle" fill={ink} fontSize="9">
          ★
        </text>
      ))}
      {[-26, 0, 26].map((dx) => (
        <text key={dx} x={100 + dx} y="150" textAnchor="middle" fill={ink} fontSize="8">
          ★
        </text>
      ))}
    </svg>
  );
}
