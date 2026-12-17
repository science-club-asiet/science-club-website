import { ImageResponse } from "next/og";

/** Render the Science Club ASIET square Atom emblem as a PNG ImageResponse. */
export function renderClubIcon(size: number, iconSize: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#001C58",
          borderRadius: Math.round(size * 0.19),
        }}
      >
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#DA291C"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="1.4" fill="#DA291C" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(45 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-45 12 12)" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
