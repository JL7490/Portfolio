export const contactEmail = "joao.pereira7490@gmail.com";
export const contactPhone = "(17) 99782-7005";
export const githubUrl = "https://github.com/JL7490/Portfolio";
export const portfolioUrl = "https://portfolio7490.vercel.app";
export const instagramUrl = "https://instagram.com/joao_lucas7490";
export const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent("Vamos conversar sobre uma oportunidade?")}`;
export const professionalName = "João Lucas dos Santos Pereira";
export const professionalTitle = "Desenvolvedor Front-end Júnior";
export const profileSummary =
  "Desenvolvedor front-end em início de carreira, formado em Multimídia pelo SENAI e com foco em interfaces responsivas, experiência do usuário e desenvolvimento web.";
export const projects = [
  {
    name: "Time’s Book",
    period: "1º semestre · 2025",
    url: "https://time-s-book.vercel.app/inicial",
    semester: 1,
    year: 2025,
    case: {
      context: "Comunidade para leitores",
      challenge: "Tornar a descoberta de livros mais convidativa.",
      role: "UX, UI e desenvolvimento",
      scope: "Catálogo, perfis e navegação de descoberta",
    },
  },
  {
    name: "Hair Plus",
    period: "2º semestre · 2025",
    url: "https://hair-plus-main.vercel.app",
    semester: 2,
    year: 2025,
    case: {
      context: "Catálogo de beleza",
      challenge: "Organizar produtos sem transformar a experiência em vitrine genérica.",
      role: "Direção visual e desenvolvimento",
      scope: "Categorias, busca e apresentação de produtos",
    },
  },
] as const;
export const chapters = [
  { title: "Sobre mim", page: 1, number: "01" },
  { title: "Meu perfil", page: 4, number: "02" },
  { title: "Projetos em destaque", page: 5, number: "03" },
  { title: "Habilidades", page: 8, number: "04" },
  { title: "Formação", page: 9, number: "05" },
  { title: "Vamos conversar", page: 12, number: "06" },
];
export const pageLabels = [
  "Capa",
  "Sobre mim",
  "Índice",
  "Meu perfil",
  "Como trabalho",
  "Time’s Book",
  "Hair Plus",
  "Minha trajetória",
  "Habilidades",
  "Formação",
  "Cursos & interesses",
  "Presença digital",
  "Vamos conversar",
  "Contracapa",
];
export function boundedPage(page: number) {
  return Math.max(0, Math.min(pageLabels.length - 1, Math.floor(Number.isFinite(page) ? page : 0)));
}
