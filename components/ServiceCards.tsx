import Link from "next/link";
import { FeatureCard } from "@/components/FeatureCard";
import type { Img } from "@/lib/types";

export type ServiceCard = { href: string; heading: string; text: string; image: Img };

// docs/scrape/home.json blocks 50-57 / docs/scrape/tjenester.json blocks
// 4-11 — the same cards, in the same order, on both routes. Live has a third
// card, "Produkter"; products are not a service, so that one is now its own
// nav item and home section instead (approved deviation —
// docs/superpowers/specs/2026-09-18-produkter-catalog-search-design.md).
export const SERVICE_CARDS: ServiceCard[] = [
  {
    href: "/anlegg",
    heading: "Anlegg",
    text: "Sentralsmøring for anleggsmaskiner",
    image: { src: "/images/home/03-01289078.jpeg", alt: "", width: 386, height: 515 },
  },
  {
    href: "/industri",
    heading: "Industri",
    text: "Skreddersydde løsninger for norsk industri",
    image: { src: "/images/home/04-41b11055.jpg", alt: "Industri", width: 512, height: 683 },
  },
  // New service (Protega Solutions), not on live.
  {
    href: "/brannslukking",
    heading: "Brannslukking",
    text: "Automatisk brannslukking fra Protega Solutions",
    image: { src: "/images/brannslukking/motorrom-ror.webp", alt: "", width: 1200, height: 1600 },
  },
  // New service page (Kytola Instruments), not on live.
  {
    href: "/flowmetere",
    heading: "Flowmetere",
    text: "Flowmetere for vann, olje og andre væsker",
    image: { src: "/images/flowmetere/montor.webp", alt: "", width: 1200, height: 1600 },
  },
];

type ServiceCardsGridProps = { className?: string };

/**
 * The whole-card-is-a-link service grid — shared by the home
 * page's "Våre tjenester" section and /tjenester (which reuses the identical
 * cards with no extra heading around them, per
 * docs/reference/tjenester.desktop.jpg). Four cards: one row on desktop, two
 * by two on tablets.
 */
export function ServiceCardsGrid({ className }: ServiceCardsGridProps) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-4${className ? ` ${className}` : ""}`}>
      {SERVICE_CARDS.map((service) => (
        <Link key={service.href} href={service.href} className="group block h-full">
          <FeatureCard heading={service.heading} text={service.text} image={service.image} headingTag="h5" />
        </Link>
      ))}
    </div>
  );
}
