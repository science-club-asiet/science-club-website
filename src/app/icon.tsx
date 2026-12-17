import { renderClubIcon } from "@/lib/club-icon";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

/** Generate the Science Club ASIET square PNG icon for browsers and Google Search. */
export default function Icon() {
  return renderClubIcon(size.width, 124);
}
