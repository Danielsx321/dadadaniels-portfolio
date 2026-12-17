import { ogCard, ogSize } from "@/lib/og/card";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Dada Daniels: Eventbrite alternatives, when to own your ticketing";

export default function Image() {
  return ogCard({ eyebrow: "Event tech guide", title: "Eventbrite alternatives:", accent: "own your ticketing" });
}
