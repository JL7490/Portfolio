import { describe, expect, it } from "vitest";
import { boundedPage, contactEmail, pageLabels, projects } from "@/lib/dados-portfolio";

describe("Portfolio requirements", () => {
  it("presents the three projects in the user-defined semester order", () => {
    expect(projects.map((p) => [p.year, p.semester, p.url])).toEqual([
      [2025, 1, "https://time-s-book.vercel.app/inicial"],
      [2025, 2, "https://hair-plus-main.vercel.app"],
      [2026, 1, "https://scarin-sage.vercel.app"],
    ]);
  });
  it("uses the exact contact email supplied by the user", () => {
    expect(contactEmail).toBe("joao.pereira7490@gmail.com");
  });
  it("uses editorial pages focused on profile and work", () => {
    expect(pageLabels).toContain("Habilidades");
    expect(pageLabels).toContain("Projetos & possibilidades");
    expect(pageLabels.slice(9, 12)).toEqual([
      "Habilidades",
      "Projetos & possibilidades",
      "Meu jeito de trabalhar",
    ]);
  });
  it("keeps navigation within the book", () => {
    expect(boundedPage(-5)).toBe(0);
    expect(boundedPage(25)).toBe(13);
    expect(boundedPage(NaN)).toBe(0);
  });
});
