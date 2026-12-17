import type { Metadata } from "next";
import Link from "next/link";
import { CtaBlock } from "@/components/sections/cta-block";
import { FaqBlock } from "@/components/sections/faq-block";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { siteUrl } from "@/lib/site-url";

const href = "/event-tech/eventbrite-alternative";
const title = "Eventbrite Alternatives: When to Own Your Ticketing";
const description =
  "An honest guide to Eventbrite alternatives: when a ticketing platform is the right call, and when selling tickets from your own website pays off.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: href },
  openGraph: { type: "article", title, description },
};

const faq = [
  {
    q: "Is there a free alternative to Eventbrite?",
    a: "Free events can run on most platforms without a ticket fee. For paid tickets, every platform takes a cut or a monthly fee. Selling from your own site means you pay the card fee and the cost of the build, nothing per ticket on top.",
  },
  {
    q: "Can I keep Eventbrite but make it look like my own site?",
    a: "Yes. Eventbrite checkout can open on your own website, so buyers never leave your page. It is a good middle step if you are not ready to move.",
  },
  {
    q: "What do I need to sell tickets from my own website?",
    a: "A website, a payment account such as Stripe or PayPal, and a ticketing setup that sends each buyer a ticket with a QR code and gives your team a way to scan them at the door.",
  },
  {
    q: "How long does it take to set up my own ticketing?",
    a: "Smaller setups are ready within 4 to 7 working days. Bigger systems with tables, sponsors and vendor portals are split into milestones of 7 working days or less.",
  },
  {
    q: "What event sizes is owning your ticketing worth it for?",
    a: "I build for events from 100 to 5,000 attendees. The more tickets you sell each year, the more the per-ticket fees add up.",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.03em]">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>;
}
function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative pl-6 text-lg leading-relaxed text-muted before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-3 before:bg-mint"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-text underline decoration-mint-ink/40 underline-offset-4 hover:decoration-mint-ink">
      {children}
    </Link>
  );
}

export default function Page() {
  const origin = siteUrl().origin;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${origin}${href}`,
    author: { "@type": "Person", name: "Dada Daniels", url: origin },
    publisher: { "@type": "Person", name: "Dada Daniels", url: origin },
    datePublished: "2026-12-17",
  };

  return (
    <>
      <JsonLd data={article} />
      <article className="mx-auto max-w-[760px] px-5 pt-36 pb-28">
        <header>
          <Pill>Event tech guide</Pill>
          <h1 className="mt-5 text-[clamp(38px,5.6vw,68px)] leading-[1.02] font-semibold tracking-[-0.045em]">
            Eventbrite alternatives: <span className="accent">when to own your ticketing</span>
          </h1>
          <P>
            Most lists of Eventbrite alternatives swap one platform for another. That can be the right move. But for
            organizers who run the same events every year, there is another option: selling tickets from your own website.
            This guide is about choosing between the two honestly.
          </P>
        </header>

        <H2>When a platform is the right call</H2>
        <P>A ticketing platform is often the best choice, and I tell people so. It makes sense when:</P>
        <List
          items={[
            "You run one or two small events a year, so the fees stay small.",
            "You need to sell tickets next week, with no time for a build.",
            "You want people to find your event by browsing the platform itself.",
            "Nobody on your team wants to look after a website.",
          ]}
        />
        <P>
          Even then, you can make it feel like your own. For{" "}
          <A href="/work/chanukah-in-frisco">Chanukah at The Star</A>, a yearly community concert, Eventbrite was the right
          fit, so I built their site with Eventbrite checkout opening on their own pages.
        </P>

        <H2>When owning your ticketing pays off</H2>
        <List
          items={[
            <>
              <b className="font-semibold text-text">The fees add up.</b> Platforms charge per ticket, and often pass part
              of it to the buyer. Across thousands of tickets a year, that is money your event never sees.
            </>,
            <>
              <b className="font-semibold text-text">You want your buyer list.</b> On your own site, every buyer&apos;s name
              and email is yours to invite back next year.
            </>,
            <>
              <b className="font-semibold text-text">You want your brand at checkout.</b> Buyers stay on your site from the
              event page to the ticket, with no jump to someone else&apos;s.
            </>,
            <>
              <b className="font-semibold text-text">Your event has its own rules.</b> Tables, sponsor packages, donations at
              checkout, member prices or vendor sign-up, built the way your event works.
            </>,
            <>
              <b className="font-semibold text-text">You want check-in your way.</b> QR tickets scanned on any phone, with a
              live count of who has arrived.
            </>,
          ]}
        />

        <H2>Work out what the fees cost you</H2>
        <P>
          Take your average ticket price and the number of tickets you sell in a year. Look up the platform&apos;s current
          fee for that price on its pricing page, and multiply. Then compare that yearly figure with a one-off build and the
          card fee you would pay anyway. If your events repeat every year, the build is paid once and the saving repeats.
        </P>

        <H2>Your three options</H2>
        <List
          items={[
            <>
              <b className="font-semibold text-text">Another platform.</b> Quick to start, with lower fees on some. You
              still rent the checkout and share the buyer list.
            </>,
            <>
              <b className="font-semibold text-text">A ticketing plugin on your WordPress site.</b> Tickets sold from your
              own pages, QR check-in included, for a one-off setup cost. A good fit for most organizers.
            </>,
            <>
              <b className="font-semibold text-text">A custom system.</b> For events with tables, sponsors, vendors or
              rules no plugin covers. Costs more up front and fits exactly.
            </>,
          ]}
        />

        <H2>What I build</H2>
        <P>
          I build ticketing, registration and QR check-in that organizers own, for events from 100 to 5,000 attendees. One
          QR check-in system I worked on handled more than 10,000 people through 15 scanners at the door. Some of the
          work: <A href="/work/ticketmonsterz">TicketMonsterz</A>, where organizers list events and sell tickets direct,
          and <A href="/work/cphnights">CPHnights</A>, selling Night Passes and VIP tickets from their own site. Running a
          gala or a benefit concert? See <A href="/event-tech/fundraising-events">charity event ticketing</A>.
        </P>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact">Ask if owning your ticketing pays off &rarr;</Button>
          <Button href="/event-tech" variant="ghost">
            See event tech prices
          </Button>
        </div>
      </article>

      <FaqBlock items={faq} />
      <CtaBlock />
    </>
  );
}
