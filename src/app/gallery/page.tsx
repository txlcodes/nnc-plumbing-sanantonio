import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.gallery.title,
  description: site.pageMeta.gallery.description,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title="Recent jobs around San Antonio."
        desc="A look at new construction, trenching, water line and rough-in plumbing work completed by NNC Plumbing LLC."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.img} delay={(i % 3) * 80}>
              <figure className="group overflow-hidden rounded-lg border border-sand bg-cream shadow-sm">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={g.img}
                    alt={g.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 text-sm font-bold text-char">{g.title}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-bark/70">
          Have a job that needs a plumber? Call or text — we&apos;ll get you a free quote fast.
        </p>
      </section>

      <CTA />
    </>
  );
}
