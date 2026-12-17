import type { Lane } from "@/lib/lanes";

/** Long-form articles. Listed in the sitemap and linked from their lane page. */
export const articles: { href: string; linkLabel: string; lane: Exclude<Lane, "other"> }[] = [
  { href: "/event-tech/eventbrite-alternative", linkLabel: "Eventbrite alternatives", lane: "event-tech" },
];

export function articlesForLane(lane: Lane) {
  return articles.filter((a) => a.lane === lane);
}
