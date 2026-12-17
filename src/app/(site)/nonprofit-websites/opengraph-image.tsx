import { getTopic } from "@/content/topics";
import { ogCard, ogSize } from "@/lib/og/card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Dada Daniels: nonprofit website design and development";

export default function Image() {
  const topic = getTopic("nonprofit-websites");
  return ogCard({ eyebrow: topic.eyebrow, title: topic.headline, accent: topic.headlineAccent });
}
