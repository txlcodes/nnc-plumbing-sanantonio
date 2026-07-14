import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, ShieldCheck, Store, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, reasons } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.about.title,
  description: site.pageMeta.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="New construction plumbing & repairs — one crew."
        desc="NNC Plumbing LLC proudly serves San Antonio, TX and surrounding areas — builders trust us for rough-in on schedule, homeowners trust us for honest repairs."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Who we are</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              A crew that understands deadlines.
            </h2>
            <p className="mt-5 leading-relaxed text-bark">
              New construction plumbing runs on a schedule other trades depend on. We show up
              when we say we will, do the trenching and rough-in to code, and keep your project
              moving.
            </p>
            <p className="mt-4 leading-relaxed text-bark">
              Need a repair instead? Same standard applies — an honest diagnosis, a fair price,
              and the work done right the first time. Residential and commercial — one crew that
              stands behind what it does.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                { icon: ShieldCheck, text: "New construction rough-in, on schedule" },
                { icon: Store, text: "Upfront pricing, no surprises" },
                { icon: Boxes, text: "Water line installs & trenching" },
                { icon: MapPin, text: site.address },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-char">
                  <span className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-5">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <Image
                  src="/images/new-construction-rough-in.jpg"
                  alt="New construction lot with rough plumbing"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/trenching-excavator.jpg"
                    alt="Trenching for a new water line"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/interior-rough-in.jpg"
                    alt="Interior plumbing rough-in"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Our promise</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              What every customer can count on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90}>
                <div className="h-full rounded-lg border border-sand bg-linen p-6">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
