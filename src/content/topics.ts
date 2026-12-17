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
  /** Heading for the builds grid, as [title, accent]. */
  buildsHeading?: [string, string];
  /** Heading for the audience row, as [title, accent]. */
  audienceHeading?: [string, string];
  /** Main button in the hero. Defaults to "Get a quote". */
  primaryCta?: { label: string; href: string };
  /** A measured result, shown as a callout. Only numbers with a written source. */
  result?: { figure: string; label: string; text: string; slug?: string };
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
  {
    slug: "fundraising-events",
    href: "/event-tech/fundraising-events",
    lane: "event-tech",
    linkLabel: "Charity event ticketing",
    eyebrow: "Fundraising events",
    headline: "Charity event ticketing",
    headlineAccent: "you own",
    intro:
      "Ticketing and registration for galas, benefit concerts and fundraisers, sold from your own website. Ticket tiers, tables, donations at checkout and QR check-in at the door, with the fees staying with your cause instead of a platform.",
    priceFrom: "$800",
    priceNote: "per event system, scoped in fixed milestones.",
    seoTitle: "Charity and Fundraising Event Ticketing You Own",
    seoDescription:
      "Ticketing for galas, benefit concerts and fundraisers on your own site: ticket tiers, tables, donations at checkout and QR check-in, without platform fees.",
    audience: [
      { title: "Galas and dinners", text: "Seats, tables and sponsor packages sold in one checkout." },
      { title: "Benefit concerts", text: "General and VIP tickets for a show that raises money." },
      { title: "Community events", text: "Yearly events your team can update each year without a developer." },
      { title: "Raffles", text: "Raffle entries sold alongside tickets, all in one checkout." },
    ],
    builds: [
      { name: "Ticket tiers and tables", text: "General, VIP, early bird and full tables, each with its own price and limit." },
      { name: "Donations at checkout", text: "Guests add a gift while they buy, or give even if they cannot come." },
      { name: "Sponsor packages", text: "Sponsorship levels on the site, with logos shown on every page." },
      { name: "Guest lists", text: "Names, meal choices and table plans in one list your team can export." },
      {
        name: "QR check-in at the door",
        text: "Every ticket carries a QR code your volunteers scan on a phone, with a live count of who has arrived.",
      },
      {
        name: "Fees kept by your cause",
        text: "Tickets sold from your own website, so you pay only the card fee instead of a platform cut on every ticket.",
      },
    ],
    buildsHeading: ["Everything the night", "needs"],
    result: {
      figure: "10,000+",
      label: "people checked in through one QR system",
      text: "One event ran 15 scanners at the door on a WordPress QR check-in system. I found and fixed a 16 second database slowdown that would have stopped the queue. Fundraising events get the same kind of setup, sized for 100 to 5,000 guests.",
    },
    proof: [
      {
        slug: "chanukah-in-frisco",
        note: "A yearly community concert at The Star: ticket checkout on the site, sponsors, and updates done each year without code.",
      },
      { slug: "ticketmonsterz", note: "Organizers list events and sell tickets direct, without a ticketing platform taking a cut." },
      { slug: "cphnights", note: "Night Passes and VIP tickets sold from the organizer's own website." },
      { slug: "pptm-events", note: "Event submissions and listings for a Miami events publication." },
    ],
    faq: [
      {
        q: "Why not just use a ticketing platform?",
        a: "A platform takes a fee on every ticket, and often from the donor too. Selling from your own site keeps that money with your cause, and the guest list stays yours.",
      },
      {
        q: "Can guests donate when they buy a ticket?",
        a: "Yes. A donation can be added at checkout, and people who cannot attend can still give on the same page.",
      },
      {
        q: "Can we sell tables and sponsor packages?",
        a: "Yes. Full tables, single seats and sponsorship levels can all sit in one checkout, each with its own price and limit.",
      },
      {
        q: "How does check-in work on the night?",
        a: "Every ticket has a QR code. Volunteers scan it on a phone at the door, and you see a live count of who has arrived.",
      },
      {
        q: "What event sizes do you build for?",
        a: "Events from 100 to 5,000 guests.",
      },
      {
        q: "How much does it cost?",
        a: "Event systems start at $800 and are scoped per event, in fixed milestones, so you know each price before the work starts.",
      },
    ],
  },
  {
    slug: "speed-optimization",
    href: "/wordpress/speed-optimization",
    lane: "wordpress",
    linkLabel: "WordPress speed optimization",
    eyebrow: "WordPress speed",
    headline: "Slow WordPress site?",
    headlineAccent: "Made fast, not just cached",
    intro:
      "WordPress speed optimization for sites that lose visitors and sales while pages load. I find what is actually slowing each page down and fix it, with before and after PageSpeed scores you can check yourself.",
    priceFrom: "$250",
    priceNote: "for a speed fix, with a free first check of your site before you pay anything.",
    seoTitle: "WordPress Speed Optimization Service",
    seoDescription:
      "WordPress speed optimization: slow pages found and fixed, Core Web Vitals passed, before and after PageSpeed scores. Elementor and WooCommerce sites included.",
    primaryCta: { label: "Get a free speed check", href: "/contact" },
    audienceHeading: ["Sites that are", "losing visitors"],
    audience: [
      { title: "Online stores", text: "Product pages that take so long to show that shoppers leave before they buy." },
      { title: "Service businesses", text: "Phones that should ring, on a homepage that loads too slowly on a phone." },
      { title: "Blogs and publishers", text: "Posts weighed down by video players, ads and images nobody has seen yet." },
      { title: "Search Console warnings", text: "Pages Google has flagged as slow, failing Core Web Vitals." },
    ],
    builds: [
      { name: "A free first check", text: "I run PageSpeed on your key pages and tell you what is slowing them down, before any work starts." },
      { name: "Images done properly", text: "Oversized images resized and served in modern formats, and the first one loaded first." },
      { name: "Scripts on the click", text: "Video, podcast, chat and map widgets that load when someone uses them, not on every page view." },
      { name: "Elementor and themes", text: "Heavy page builder layouts, loading screens and fonts trimmed without changing how the site looks." },
      { name: "WooCommerce speed", text: "Product, cart and checkout pages made fast, with checkout tested so nothing breaks." },
      { name: "Before and after report", text: "PageSpeed scores before and after on the same pages, so you can check the result yourself." },
    ],
    buildsHeading: ["What I fix", "and how"],
    result: {
      figure: "19.3s to 3.9s",
      label: "for a product page to show on a phone",
      text: "Tempe Trophy's WooCommerce product pages took 19 seconds to show on a phone. After the fix they show in under 4, the mobile PageSpeed score went from 27 to 84, and checkout works exactly as before.",
      slug: "tempe-trophy",
    },
    proof: [
      { slug: "tempe-trophy", note: "WooCommerce store: mobile PageSpeed 27 to 84, product pages from 19.3 s to 3.9 s." },
      { slug: "saracens-solicitors", note: "London law firm with 237 slow pages in Search Console: homepage mobile score 36 to 53, blocking time 2,560 ms to 194 ms." },
      { slug: "spirit-nomad", note: "Blog with video and podcast players: mobile score 46 to 69, page weight cut in half, no new plugin." },
      { slug: "sparkora-cleaning", note: "Elementor site for a cleaning company: mobile score 49 to 85, desktop 67 to 98." },
    ],
    faq: [
      {
        q: "How much does WordPress speed optimization cost?",
        a: "Speed fixes start at $250. I check your site for free first and tell you what it needs, so you know the price before anything starts.",
      },
      {
        q: "Will you just install a caching plugin?",
        a: "No. Caching helps, but it hides problems rather than fixing them. I find what is actually slow on each page, like oversized images, heavy scripts or a slow theme, and fix that.",
      },
      {
        q: "Will my site look different afterwards?",
        a: "No. The design stays the same. The work is in how the pages load, not how they look.",
      },
      {
        q: "Can you speed up a WooCommerce store?",
        a: "Yes. Product, cart and checkout pages are tested before and after, so the store gets faster and checkout keeps working.",
      },
      {
        q: "What score will I get?",
        a: "It depends on the site and its host. I show you real before and after PageSpeed scores on the same pages. This site scores 100 on mobile.",
      },
      {
        q: "Do you fix Core Web Vitals warnings in Search Console?",
        a: "Yes. Pages flagged as slow are fixed, then I ask Google to check them again.",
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
