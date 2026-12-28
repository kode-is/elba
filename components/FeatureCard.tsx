import Image from "next/image";
import type { ReactNode } from "react";
import type { Img } from "@/lib/types";

type FeatureCardProps = {
  heading: string;
  text: string;
  image?: Img;
  /** Glyph for the site's red 55px badge above the heading (/brannslukking's agent cards). */
  icon?: ReactNode;
  /**
   * Heading level for `heading`, so callers can match their own scrape's
   * level (the home page's and /tjenester's service cards are H5 —
   * docs/scrape/home.json blocks 52/56). Defaults to "h3".
   */
  headingTag?: "h2" | "h3" | "h4" | "h5";
};

/**
 * White, shadowed card behind the "Anlegg / Industri" service
 * grid on the home page and /tjenester (components/ServiceCards.tsx): an
 * optional top image plus a heading and a line of body copy.
 *
 * Inside a `group` link (the service grid) the card shows it is clickable on
 * hover: it lifts, its shadow deepens, the photo zooms a little and the
 * heading turns red. The same three cues mark every linked card on the site
 * (ArticleCard, ProductLinkList). Standing alone, as on /brannslukking's
 * agent cards, nothing happens on hover.
 */
export function FeatureCard({ heading, text, image, icon, headingTag = "h3" }: FeatureCardProps) {
  const Heading = headingTag;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
      {/* Live crops every service-card photo to the same 387x300 box
          (measured Task 11), not to the source image's own aspect. We keep
          that crop, but cap its height: the cards are no longer pinned to
          live's 387px width (components/ServiceCards.tsx), and a bare
          aspect ratio scales the photo with the card — a 608px-wide card
          would give a 471px-tall image. Narrow cards (up to ~413px, which
          covers mobile and the md two-column band) are unaffected and still
          match live exactly; wider ones crop to 320px instead of growing. */}
      {image ? (
        <div className="relative aspect-[387/300] max-h-[320px] w-full overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="p-6">
        {icon ? (
          <span aria-hidden="true" className="mb-5 flex h-[55px] w-[55px] items-center justify-center rounded-[10px] bg-brand text-white">
            {icon}
          </span>
        ) : null}
        <Heading className="font-ui text-sub font-semibold text-black transition-colors md:text-sub-lg group-hover:text-brand">{heading}</Heading>
        <p className="mt-2 font-ui text-body text-ink-muted md:text-body-lg">{text}</p>
      </div>
    </div>
  );
}
