import { renderClubIcon } from "@/lib/club-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Generate the Apple touch icon for Science Club ASIET. */
export default function AppleIcon() {
  return renderClubIcon(size.width, 116);
}
