import type { Img } from "@/lib/types";

export type TeamMember = {
  name: string;
  role: string;
  email?: string;
  phone?: string;
  /** A real portrait. Without one the card shows the person's initials. */
  image?: Img;
};

// docs/scrape/om-oss.json blocks 28-64 ("Vårt team"), first-seen order —
// the live markup repeats every card once for desktop and once for mobile
// and this is the order the first occurrence of each name appears in. All
// nine members shared one black silhouette on the live site; it is no longer
// used (VALA #36), and components/om-oss/TeamGrid.tsx draws initials instead.
// Since then Lukas Sundby Baklid
// has been removed and Mantas Jokubaitis and Simen Kvernstad (junior
// montører) added (no email yet), so the list now differs from the scrape.
export const team: TeamMember[] = [
  { name: "Ronny Thoresen", role: "Daglig leder", email: "ronny@elba.no" },
  { name: "Haavard Gaathaug", role: "Salgsingeniør", email: "haavard@elba.no" },
  { name: "Hege Hersæther", role: "Driftsleder", email: "hege@elba.no" },
  { name: "Adrian Myrvold", role: "Logistikk og salg", email: "adrian@elba.no" },
  { name: "H. Isak Vilmundarson", role: "Prosjektleder", email: "isak@elba.no" },
  { name: "Christoffer Iversen", role: "Senior montør", email: "christoffer@elba.no" },
  { name: "Sondre Hovde Bamrud", role: "Senior montør", email: "sondre@elba.no" },
  { name: "Mantas Jokubaitis", role: "Junior montør" },
  { name: "Simen Kvernstad", role: "Junior montør" },
  { name: "Eva Hansen", role: "Regnskap", email: "eva@elba.no" },
];
