import Link from "next/link";
import { GlowCard } from "@/components/motion/glow-card";
import { Reveal } from "@/components/motion/reveal";
import { WorkCard } from "@/components/work/work-card";
import { Button } from "@/components/ui/button";
import { getLane } from "@/content/lanes";
import { reviewsFor } from "@/content/reviews";
import { getTopic } from "@/content/topics";
import { getCaseStudy } from "@/lib/content";
import { CtaBlock } from "./cta-block";
import { FaqBlock } from "./faq-block";
import { ReviewBlock } from "./review-block";
import { SectionHeading } from "./section-heading";

/** A specialist page for one kind of buyer, built from src/content/topics.ts. */
export function TopicPage({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const topic = getTopic(slug);
  const lane = getLane(topic.lane);
  const proof = topic.proof.flatMap((p) => {
    const study = getCaseStudy(p.slug);
    return study ? [{ study, note: p.note }] : [];
  });

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-20%] left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(closest-side,--alpha(var(--color-glow)/14%),transparent)]"
        />
        <div className="mx-auto max-w-[900px] px-5 pt-40 pb-20 text-center">
          <SectionHeading
            as="h1"
            eyebrow={topic.eyebrow}
            title={topic.headline}
            accent={topic.headlineAccent}
            intro={topic.intro}
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={topic.primaryCta?.href ?? "/contact"}>{topic.primaryCta?.label ?? "Get a quote"} &rarr;</Button>
            <Button href="/contact#book" variant="ghost">
              Book a 30 min call
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted">
            Starts at <b className="font-semibold text-text">{topic.priceFrom}</b> {topic.priceNote}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-site px-5 pb-28">
        <Reveal>
          <SectionHeading
            eyebrow="Who it is for"
            title={topic.audienceHeading?.[0] ?? "Built for"}
            accent={topic.audienceHeading?.[1] ?? "people doing good work"}
          />
        </Reveal>
        <ul className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {topic.audience.map((a, i) => (
            <Reveal as="li" key={a.title} delay={(i % 4) * 80}>
              <div className="h-full rounded-2xl border border-glass-line bg-tint/3 px-6 py-5">
                <h3 className="text-lg font-semibold tracking-[-0.01em]">{a.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-site px-5 pb-28">
        <Reveal>
          <SectionHeading
            eyebrow="What I build"
            title={topic.buildsHeading?.[0] ?? "Everything the site"}
            accent={topic.buildsHeading?.[1] ?? "has to do"}
          />
        </Reveal>
        <ul className="mt-12 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {topic.builds.map((b, i) => (
            <Reveal as="li" key={b.name} delay={(i % 3) * 80}>
              <GlowCard className="h-full p-7">
                <span className="font-serif text-xl text-mint-ink italic">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{b.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.text}</p>
              </GlowCard>
            </Reveal>
          ))}
        </ul>
      </section>

      {children}

      {topic.result && (
        <section className="mx-auto max-w-site px-5 pb-28">
          <Reveal className="rounded-[32px] border border-mint-ink/22 bg-[radial-gradient(900px_500px_at_20%_0%,--alpha(var(--color-glow)/16%),transparent_60%),var(--color-spotlight)] px-7 py-14 lg:px-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
              <div>
                <p className="bg-gradient-to-b from-tint to-headline-end bg-clip-text text-[clamp(56px,9vw,112px)] leading-[0.9] font-semibold tracking-[-0.06em] text-transparent">
                  {topic.result.figure}
                </p>
                <p className="mt-3 text-lg text-muted">{topic.result.label}</p>
              </div>
              <div>
                <p className="text-lg leading-relaxed">{topic.result.text}</p>
                {topic.result.slug && (
                  <Link
                    href={`/work/${topic.result.slug}`}
                    className="mt-5 inline-block text-sm text-mint-ink underline decoration-mint-ink/40 underline-offset-4 hover:decoration-mint-ink"
                  >
                    Read the project &rarr;
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {proof.length > 0 && (
        <section className="mx-auto max-w-site px-5 pb-28">
          <Reveal>
            <SectionHeading eyebrow="Work" title="Projects" accent="live online" />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {proof.map(({ study, note }) => (
              <li key={study.slug}>
                <WorkCard study={study} />
                <p className="mt-3 px-1 text-[15px] leading-relaxed text-muted">{note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ReviewBlock reviews={reviewsFor(topic.lane)} />

      <FaqBlock items={topic.faq} />

      <p className="mx-auto -mt-16 max-w-[820px] px-5 pb-20 text-center text-sm text-muted">
        <Link href={lane.href} className="underline decoration-glass-line underline-offset-4 hover:text-text">
          See all {lane.title} work and prices &rarr;
        </Link>
      </p>

      <CtaBlock />
    </>
  );
}

/** A row of links to the specialist pages, used on the home page, lane pages and case studies. */
export function TopicLinks({ items, label }: { items: { href: string; linkLabel: string }[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <p className="text-sm text-muted">
      {label}{" "}
      {items.map((t, i) => (
        <span key={t.href}>
          {i > 0 && " · "}
          <Link href={t.href} className="text-text underline decoration-glass-line underline-offset-4 hover:decoration-mint-ink">
            {t.linkLabel} &rarr;
          </Link>
        </span>
      ))}
    </p>
  );
}
