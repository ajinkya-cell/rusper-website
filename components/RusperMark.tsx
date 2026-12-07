import React from "react";

/**
 * The Rusper "R": a chunky rounded R whose stem is cut by a little voice
 * waveform. Redrawn flat and round from the original logo, with the last
 * waveform dot as the pop-colour full stop.
 */
export function RusperGlyph({
  color = "#fff",
  dot = "var(--lime)",
}: {
  color?: string;
  dot?: string;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* stem top + bowl + leg */}
      <path d="M337 384 V300 A50 50 0 0 1 387 250 H580 A178 178 0 0 1 580 606 L738 772" stroke={color} strokeWidth="92" />
      {/* stem bottom */}
      <path d="M337 604 V772" stroke={color} strokeWidth="92" />
      {/* waveform */}
      <g stroke={color} strokeWidth="34">
        <path d="M313 489 V489" strokeWidth="40" />
        <path d="M366 466 V512" />
        <path d="M419 430 V548" />
        <path d="M473 386 V590" />
        <path d="M527 430 V548" />
        <path d="M580 466 V512" />
      </g>
      <path d="M634 489 V489" stroke={dot} strokeWidth="40" />
    </g>
  );
}

export function RusperMark({
  size = 32,
  tile = "var(--rec)",
  color = "#fff",
  dot = "var(--lime)",
  className = "",
}: {
  size?: number;
  tile?: string;
  color?: string;
  dot?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" className={className} aria-hidden>
      <rect width="1024" height="1024" rx="248" fill={tile} />
      <g transform="translate(512 512) scale(.9) translate(-548 -511)">
        <RusperGlyph color={color} dot={dot} />
      </g>
    </svg>
  );
}
