import { seo } from "@/content/site";
import { moonlitImage, OG_SIZE } from "@/lib/og";

export const alt = seo.home.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return moonlitImage({});
}
