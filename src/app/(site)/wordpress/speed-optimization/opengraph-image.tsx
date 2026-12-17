import { getTopic } from "@/content/topics";
import { ogCard, ogSize } from "@/lib/og/card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Dada Daniels: WordPress speed optimization";

export default function Image() {
  const topic = getTopic("speed-optimization");
  return ogCard({ eyebrow: topic.eyebrow, title: topic.headline, accent: topic.headlineAccent });
}
