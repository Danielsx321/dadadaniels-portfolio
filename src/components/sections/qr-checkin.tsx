import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { name: "Ticket sent", text: "Each guest gets their ticket by email with its own QR code." },
  { name: "Scanned at the door", text: "Staff or volunteers scan it on a phone. No special hardware." },
  { name: "Live count", text: "You see who has arrived as it happens, and a ticket cannot be used twice." },
];

/** QR check-in explainer. On /event-tech it links to the fundraising page, and back. */
export function QrCheckin({ link }: { link?: { href: string; label: string } }) {
  return (
    <section id="qr-check-in" className="mx-auto max-w-site scroll-mt-24 px-5 pb-28">
      <Reveal>
        <SectionHeading eyebrow="QR check-in" title="Fast lines" accent="at the door" />
      </Reveal>
      <ol className="mt-12 grid gap-3.5 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.name} delay={i * 80}>
            <div className="h-full rounded-2xl border border-glass-line bg-tint/3 px-6 py-5">
              <span className="font-serif text-xl text-mint-ink italic">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">{s.name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      {link && (
        <p className="mt-8 text-center text-sm text-muted">
          <Link href={link.href} className="text-text underline decoration-glass-line underline-offset-4 hover:decoration-mint-ink">
            {link.label} &rarr;
          </Link>
        </p>
      )}
    </section>
  );
}
