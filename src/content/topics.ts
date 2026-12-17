import type { Lane } from "@/lib/lanes";

/**
 * Specialist pages for one kind of buyer (nonprofits, fundraising events).
 * Copy uses the buyer's own words. Proof points at case studies already on the site,
 * and every figure comes from context/proof-bank.md in the workspace.
 */
export type TopicContent = {
  slug: string;
  href: string;
  /** The lane page this sits under. It links here and this links back. */
  lane: Exclude<Lane, "other">;
  /** Short name for link rows on the home page, footer, lane pages and case studies. */
  linkLabel: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  priceFrom: string;
  priceNote: string;
  seoTitle: string;
  seoDescription: string;
  audience: { title: string; text: string }[];
  builds: { name: string; text: string }[];
  /** A measured result, shown as a callout. Only numbers with a written source. */
  result?: { figure: string; label: string; text: string; slug: string };
  proof: { slug: string; note: string }[];
  faq: { q: string; a: string }[];
};

export const topics: TopicContent[] = [
  {
    slug: "nonprofit-websites",
    href: "/nonprofit-websites",
    lane: "wordpress",
    linkLabel: "Websites for nonprofits",
    eyebrow: "Nonprofit websites",
    headline: "Websites that bring in",
    headlineAccent: "donations and volunteers",
    intro:
      "Website design and development for charities, foundations and community groups. A site your team can update, that takes donations properly and turns visitors into volunteers.",
    priceFrom: "$250",
    priceNote: "for a fix. New sites and redesigns are split into fixed milestones.",
    seoTitle: "Nonprofit Website Design and Development",
    seoDescription:
      "Nonprofit website design and development: donation pages, monthly giving, volunteer sign-up and event pages, on a site your team can update.",
    audience: [
      { title: "Charities", text: "Who need donations to go through and land in the right inbox." },
      { title: "Foundations", text: "Who want their causes and results told clearly, with a way to give on every page." },
      { title: "Community groups", text: "Who run on volunteers and need sign-ups that reach the team." },
      { title: "Event-led nonprofits", text: "Who raise money through concerts, galas and yearly events." },
    ],
    builds: [
      {
        name: "Donation pages",
        text: "Preset and custom amounts, clear thank you and failed payment pages, so no donor is left guessing.",
      },
      { name: "Monthly giving", text: "Recurring donations set up so supporters can give every month without signing up again." },
      {
        name: "Volunteer sign-up",
        text: "Forms that check each sign-up is real and send it straight to the person who handles volunteers.",
      },
      { name: "Event pages with tickets", text: "Pages for your fundraisers that sell tickets and bring in sponsors." },
      {
        name: "Redesigns",
        text: "An old or hard to use site rebuilt around what you need people to do: give, volunteer or get in touch.",
      },
      {
        name: "Monthly care",
        text: "Updates, backups, security and email checks, so donation alerts keep arriving and the site stays safe.",
      },
    ],
    result: {
      figure: "4 to 34",
      label: "Google clicks from volunteer searches, 28 days before and after",
      text: "For Ronald McDonald House Norfolk, I moved the charity's old domain into its new site and rewrote the page titles around what volunteers search for. Clicks from volunteer searches went from 4 to 34, comparing the 28 days before the work with the latest 28 days, and \"volunteer opportunities norfolk\" moved from position 12 to the top 3 on Google.",
      slug: "rmhc-norfolk",
    },
    proof: [
      { slug: "smg-relief-network", note: "Full build: online donations with preset amounts and volunteer sign-up with a code check." },
      { slug: "rmhc-norfolk", note: "Monthly care for three charity sites: donation emails fixed and logins put back in the right hands." },
      { slug: "chanukah-in-frisco", note: "A community concert site with ticket checkout and sponsors, updated each year without code." },
    ],
    faq: [
      {
        q: "How much does a nonprofit website cost?",
        a: "Fixes start at $250. A new site or a redesign is split into fixed milestones, so you know the price of each step before it starts.",
      },
      {
        q: "Can the site take donations?",
        a: "Yes. One-off and monthly donations with preset and custom amounts, plus thank you and failed payment pages. I can also connect the donation platform you already use.",
      },
      {
        q: "Can our team update the site ourselves?",
        a: "Yes. Every build ends with a handover and a written guide, so staff and volunteers can change pages, news and event details without a developer.",
      },
      {
        q: "Can you redesign our current site?",
        a: "Yes. I look at what you have first, keep what works and rebuild the rest around donations, volunteers and getting in touch.",
      },
      {
        q: "Do you look after the site after launch?",
        a: "Yes. I offer monthly care: updates, backups, security checks and making sure donation emails keep arriving.",
      },
      {
        q: "Can you help people find us on Google?",
        a: "Yes. Page titles written around what supporters search for, and old domains moved over without losing visitors. For one charity, clicks from volunteer searches went from 4 to 34 over 28 days.",
      },
    ],
  },
];

export function getTopic(slug: string): TopicContent {
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) throw new Error(`Unknown topic ${slug}`);
  return topic;
}

export function topicsForLane(lane: Lane): TopicContent[] {
  return topics.filter((t) => t.lane === lane);
}

export function topicsForStudy(slug: string): TopicContent[] {
  return topics.filter((t) => t.proof.some((p) => p.slug === slug));
}
