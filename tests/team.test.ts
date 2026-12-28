import { describe, it, expect } from "vitest";
import { team } from "@/lib/team";

describe("team", () => {
  it("has the ten members in order with role, and email where known", () => {
    expect(team.map((m) => m.name)).toEqual([
      "Ronny Thoresen", "Haavard Gaathaug", "Hege Hersæther", "Adrian Myrvold",
      "H. Isak Vilmundarson", "Christoffer Iversen", "Sondre Hovde Bamrud", "Mantas Jokubaitis", "Simen Kvernstad", "Eva Hansen",
    ]);
    for (const m of team) { expect(m.role).toBeTruthy(); if (m.email) expect(m.email).toMatch(/@elba\.no$/); if (m.image) expect(m.image.src).toMatch(/^\/images\/om-oss\//); }
    // Christoffer's phone (scraped "776 4836") was wrong and was removed; no card shows a phone now.
    expect(team.every((m) => !m.phone)).toBe(true);
  });
});
