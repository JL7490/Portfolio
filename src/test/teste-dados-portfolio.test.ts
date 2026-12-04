import { describe, expect, it } from "vitest";
import {
  boundedPage,
  contactEmail,
  contactPhone,
  pageLabels,
  professionalName,
  professionalTitle,
  projects,
} from "@/lib/dados-portfolio";

describe("Apresentação profissional", () => {
  it("mantém os dois projetos exibidos na ordem definida", () => {
    expect(projects.map((p) => [p.year, p.semester, p.url])).toEqual([
      [2025, 1, "https://time-s-book.vercel.app/inicial"],
      [2025, 2, "https://hair-plus-main.vercel.app"],
    ]);
  });

  it("usa os dados de contato e identificação do currículo", () => {
    expect(professionalName).toBe("João Lucas dos Santos Pereira");
    expect(professionalTitle).toBe("Desenvolvedor Front-end Júnior");
    expect(contactEmail).toBe("joao.pereira7490@gmail.com");
    expect(contactPhone).toBe("(17) 99782-7005");
  });

  it("organiza o livro como uma apresentação pessoal", () => {
    expect(pageLabels).toContain("Sobre mim");
    expect(pageLabels).toContain("Formação");
    expect(pageLabels).toContain("Cursos & interesses");
    expect(pageLabels).toContain("Presença digital");
    expect(pageLabels.slice(1, 6)).toEqual([
      "Sobre mim",
      "Índice",
      "Meu perfil",
      "Como trabalho",
      "Time’s Book",
    ]);
  });

  it("mantém a navegação dentro do livro", () => {
    expect(boundedPage(-5)).toBe(0);
    expect(boundedPage(25)).toBe(13);
    expect(boundedPage(NaN)).toBe(0);
  });
});
