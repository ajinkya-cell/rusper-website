import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so this is a full square.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fe551e" }}>
        <svg width="180" height="180" viewBox="0 0 1024 1024">
          <g transform="translate(512 512) scale(.9) translate(-548 -511)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M337 384 V300 A50 50 0 0 1 387 250 H580 A178 178 0 0 1 580 606 L738 772" stroke="#fff" strokeWidth="92" />
            <path d="M337 604 V772" stroke="#fff" strokeWidth="92" />
            <path d="M313 489 V489" stroke="#fff" strokeWidth="40" />
            <path d="M366 466 V512" stroke="#fff" strokeWidth="34" />
            <path d="M419 430 V548" stroke="#fff" strokeWidth="34" />
            <path d="M473 386 V590" stroke="#fff" strokeWidth="34" />
            <path d="M527 430 V548" stroke="#fff" strokeWidth="34" />
            <path d="M580 466 V512" stroke="#fff" strokeWidth="34" />
            <path d="M634 489 V489" stroke="#e6ff3d" strokeWidth="40" />
          </g>
        </svg>
      </div>
    ),
    size
  );
}
