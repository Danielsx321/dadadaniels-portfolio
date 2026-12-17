import { getTopic } from "@/content/topics";
import { ogCard, ogSize } from "@/lib/og/card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Dada Daniels: charity and fundraising event ticketing";

export default function Image() {
  const topic = getTopic("fundraising-events");
  return ogCard({ eyebrow: topic.eyebrow, title: topic.headline, accent: topic.headlineAccent });
}
