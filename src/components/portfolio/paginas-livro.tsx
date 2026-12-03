import { forwardRef, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  chapters,
  contactEmail,
  contactPhone,
  emailLink,
  githubUrl,
  instagramUrl,
  professionalName,
  professionalTitle,
  profileSummary,
  projects,
} from "@/lib/dados-portfolio";
import timeImage from "@/assets/projects/livro-tempo.png";
import hairImage from "@/assets/projects/produto-cabelos.jpg";
import scarinImage from "@/assets/projects/veiculo-scarin.jpg";

type PageProps = { number: number; title: string; children: ReactNode; cover?: boolean };

export const BookPage = forwardRef<HTMLDivElement, PageProps>(
  ({ number, title, children, cover }, ref) => (
    <div
      ref={ref}
      className={`book-page${cover ? " cover-page" : ""}`}
      data-density={cover ? "hard" : "soft"}
    >
      <div className="page-inner">
        {!cover && (
          <div className="page-top">
            <span>Entre páginas</span>
            <span>{title}</span>
          </div>
        )}
        {cover ? children : <div className="page-body">{children}</div>}
        {!cover && (
          <div className="page-bottom">
            <span>Portfólio · Desenvolvimento web</span>
            <span>{String(number).padStart(2, "0")}</span>
          </div>
        )}
      </div>
    </div>
  ),
);
BookPage.displayName = "BookPage";

function Quote({ children }: { children: ReactNode }) {
  return <blockquote className="page-quote">{children}</blockquote>;
}
function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="detail-item">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
function CaseProof({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="case-proof" aria-label={`Resumo profissional de ${project.name}`}>
      <div>
        <span>Contexto</span>
        <strong>{project.case.context}</strong>
      </div>
      <div>
        <span>Desafio</span>
        <strong>{project.case.challenge}</strong>
      </div>
      <div>
        <span>Meu papel</span>
        <strong>{project.case.role}</strong>
      </div>
      <div>
        <span>Escopo</span>
        <strong>{project.case.scope}</strong>
      </div>
    </div>
  );
}
function EmailCTA({ label = "Solicitar uma proposta" }: { label?: string }) {
  return (
    <Button variant="editorial" size="sm" className="page-action" asChild>
      <a href={emailLink}>
        {label}
        <ArrowUpRight />
      </a>
    </Button>
  );
}

export function createBookPages(goTo: (page: number) => void) {
  return [
    <BookPage key="cover" number={0} title="Capa" cover>
      <div className="cover-top">
        <span>Apresentação profissional</span>
        <span>2025 — 2026</span>
      </div>
      <div className="cover-center">
        <BookOpen size={30} strokeWidth={1} />
        <h1 className="cover-title">
          João Lucas
          <br />
          <em>na web.</em>
        </h1>
        <div className="cover-rule" />
        <p className="cover-copy">
          Desenvolvedor Front-end Júnior.
          <br />
          Interfaces responsivas, visuais
          <br />e feitas para pessoas.
        </p>
        <Button
          variant="chapter"
          className="justify-start px-0 mt-5 text-xs"
          onClick={() => goTo(1)}
        >
          Abrir o livro <ArrowRight size={16} />
        </Button>
      </div>
      <div className="cover-footer">
        <span>Uma apresentação entre páginas</span>
        <span>Vol. 01</span>
      </div>
    </BookPage>,
    <BookPage key="vision" number={1} title="Minha visão">
      <span className="page-kicker">Prazer, eu sou João Lucas</span>
      <h2 className="page-title intro-title">
        Código,
        <br />
        criação e
        <br />
        <em>curiosidade.</em>
      </h2>
      <p className="page-copy">{profileSummary}</p>
      <Button variant="chapter" className="px-0 page-action" onClick={() => goTo(9)}>
        Ver minhas habilidades <ArrowUpRight />
      </Button>
      <div>
        <span className="intro-stamp">
          <MapPin size={12} /> José Bonifácio · São Paulo
        </span>
      </div>
    </BookPage>,
    <BookPage key="index" number={2} title="Índice">
      <span className="page-kicker">O que você encontra por aqui</span>
      <h2 className="page-title">
        Cada página,
        <br />
        <em>uma descoberta.</em>
      </h2>
      <p className="page-copy">
        Uma apresentação breve da minha trajetória, do que sei fazer e do que quero construir.
      </p>
      {chapters.map((c) => (
        <Button key={c.page} variant="chapter" className="chapter-row" onClick={() => goTo(c.page)}>
          <span className="chapter-label">
            <span className="chapter-number">{c.number}</span>
            {c.title}
          </span>
          <span className="chapter-page">{String(c.page).padStart(2, "0")} ↗</span>
        </Button>
      ))}
      <p className="small-note">Projetos autorais · 2025 — 2026</p>
    </BookPage>,
    <BookPage key="approach" number={3} title="Além da aparência">
      <span className="page-kicker">Capítulo 01 · Meu perfil</span>
      <h2 className="page-title">
        Interfaces que
        <br />
        <em>comunicam.</em>
      </h2>
      <p className="page-copy">
        Gosto de transformar ideias em experiências digitais claras, responsivas e com identidade
        visual.
      </p>
      <Quote>Aprender fazendo é o meu jeito de evoluir.</Quote>
      <Detail title="Base técnica">HTML5, CSS3, JavaScript, TypeScript, React e Git.</Detail>
      <Detail title="Olhar criativo">
        Design, edição audiovisual e atenção à experiência de quem usa.
      </Detail>
    </BookPage>,
    <BookPage key="process" number={4} title="Como trabalho">
      <span className="page-kicker">Capítulo 02 · Como trabalho</span>
      <h2 className="page-title">
        Aprender,
        <br />
        criar e
        <br />
        <em>entregar.</em>
      </h2>
      {[
        ["Explorar", "Entendo o desafio, pesquiso referências e organizo a ideia."],
        ["Projetar", "Penso na hierarquia, na interface e na experiência do usuário."],
        ["Desenvolver", "Transformo o design em uma interface funcional e responsiva."],
        ["Evoluir", "Testo, recebo feedback e continuo aprendendo com cada projeto."],
      ].map(([title, copy], i) => (
        <div className="step-row" key={title}>
          <span className="step-number">0{i + 1}</span>
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </div>
      ))}
    </BookPage>,
    <BookPage key="time" number={5} title="Time’s Book">
      <span className="page-kicker">01 / 03 · Projeto autoral</span>
      <div className="project-heading">
        <h2>Time’s Book</h2>
        <span className="project-year">2025</span>
      </div>
      <Button variant="chapter" className="project-visit" asChild>
        <a href={projects[0].url} target="_blank" rel="noopener noreferrer">
          Visitar projeto <ArrowUpRight />
        </a>
      </Button>
      <div className="project-tags">
        <span>Leitura</span>
        <span>Comunidade</span>
      </div>
      <img
        className="project-image"
        src={timeImage}
        width={1080}
        height={1600}
        alt="Capa ilustrada de um livro do projeto Time’s Book"
        loading="lazy"
      />
      <CaseProof project={projects[0]} />
      <p className="page-copy">Uma comunidade para reunir leituras, avaliações e descobertas.</p>
    </BookPage>,
    <BookPage key="hair" number={6} title="Hair Plus">
      <span className="page-kicker">02 / 03 · Projeto autoral</span>
      <div className="project-heading">
        <h2>Hair Plus</h2>
        <span className="project-year">2025</span>
      </div>
      <Button variant="chapter" className="project-visit" asChild>
        <a href={projects[1].url} target="_blank" rel="noopener noreferrer">
          Visitar projeto <ArrowUpRight />
        </a>
      </Button>
      <div className="project-tags">
        <span>Catálogo</span>
        <span>Beleza</span>
      </div>
      <img
        className="project-image"
        src={hairImage}
        width={900}
        height={900}
        alt="Produto de cuidados para cabelos em fundo claro"
        loading="lazy"
      />
      <CaseProof project={projects[1]} />
      <p className="page-copy">
        Catálogo de produtos para cuidado com os cabelos, organizado para descoberta.
      </p>
    </BookPage>,
    <BookPage key="scarin" number={7} title="Scarin">
      <span className="page-kicker">03 / 03 · Projeto autoral</span>
      <div className="project-heading">
        <h2>Scarin</h2>
        <span className="project-year">2026</span>
      </div>
      <Button variant="chapter" className="project-visit" asChild>
        <a href={projects[2].url} target="_blank" rel="noopener noreferrer">
          Visitar projeto <ArrowUpRight />
        </a>
      </Button>
      <div className="project-tags">
        <span>Veículos</span>
        <span>Catálogo</span>
      </div>
      <img
        className="project-image"
        src={scarinImage}
        width={1200}
        height={675}
        alt="Veículo apresentado em uma composição escura"
        loading="lazy"
      />
      <CaseProof project={projects[2]} />
      <p className="page-copy">
        Experiência digital para explorar veículos e encontrar o próximo carro.
      </p>
    </BookPage>,
    <BookPage key="trajectory" number={8} title="Minha trajetória">
      <span className="page-kicker">Capítulo 03 · Projetos em destaque</span>
      <h2 className="page-title">
        Cada projeto
        <br />
        <em>me ensinou algo.</em>
      </h2>
      <p className="page-copy">
        Nos meus projetos autorais, pratiquei desenvolvimento, design, organização de conteúdo e
        experiência do usuário.
      </p>
      {projects.map((p, i) => (
        <div className="step-row" key={p.name}>
          <span className="step-number">0{i + 1}</span>
          <div>
            <h3>{p.name}</h3>
            <p>{p.period}</p>
          </div>
        </div>
      ))}
      <Quote>Evoluir é olhar para o feito com novas perguntas.</Quote>
    </BookPage>,
    <BookPage key="skills" number={9} title="Habilidades">
      <span className="page-kicker">Capítulo 04 · Habilidades</span>
      <h2 className="page-title">
        Técnica com
        <br />
        <em>sensibilidade.</em>
      </h2>
      <div className="service-row">
        <div className="service-title">
          <h3>UX & UI</h3>
        </div>
        <p>
          Figma, Photoshop, Illustrator, Canva e identidade visual para organizar ideias e
          interfaces.
        </p>
      </div>
      <div className="service-row">
        <div className="service-title">
          <h3>Front-end</h3>
        </div>
        <p>HTML5, CSS3, JavaScript e TypeScript para criar sites e landing pages responsivos.</p>
      </div>
      <div className="service-row">
        <div className="service-title">
          <h3>Direção visual</h3>
        </div>
        <p>Git, GitHub e Visual Studio Code para versionar, desenvolver e cuidar dos projetos.</p>
      </div>
      <p className="small-note">
        Também estudo edição audiovisual com Premiere Pro e CapCut, ampliando meu olhar para
        conteúdo digital.
      </p>
    </BookPage>,
    <BookPage key="possibilities" number={10} title="Projetos & possibilidades">
      <span className="page-kicker">Capítulo 05 · Formação & cursos</span>
      <h2 className="page-title">
        Uma base para
        <br />
        <em>continuar crescendo.</em>
      </h2>
      {[
        ["Multimídia — SENAI", "Curso concluído em dezembro de 2026."],
        ["Ensino Médio — SESI", "Formação concluída em 2026."],
        [
          "Cursos complementares",
          "Fundamentos de IA, ética e segurança cibernética, Excel e gestão de projetos.",
        ],
        ["Interesses", "Tecnologia, indústria 4.0, ESG, descarbonização e cidadania digital."],
      ].map(([title, copy], i) => (
        <div className="step-row" key={title}>
          <span className="step-number">0{i + 1}</span>
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </div>
      ))}
    </BookPage>,
    <BookPage key="method" number={11} title="Meu jeito de trabalhar">
      <span className="page-kicker">Capítulo 06 · Presença digital</span>
      <h2 className="page-title">
        Onde você pode
        <br />
        <em>me encontrar.</em>
      </h2>
      <Quote>
        Estou em busca da minha primeira oportunidade profissional em desenvolvimento web.
      </Quote>
      <Detail title="GitHub">Projetos e código em github.com/JL7490.</Detail>
      <Detail title="Instagram">@joao_lucas7490</Detail>
      <Detail title="Idiomas">Português nativo · Inglês avançado (C2).</Detail>
    </BookPage>,
    <BookPage key="contact" number={12} title="Vamos conversar">
      <span className="page-kicker">Capítulo 07 · O próximo passo</span>
      <h2 className="page-title intro-title">
        Vamos conversar
        <br />
        <em>
          sobre o
          <br />
          próximo projeto.
        </em>
      </h2>
      <p className="page-copy">
        Estou aberto a oportunidades, projetos e conversas sobre desenvolvimento web.
      </p>
      <a className="contact-address" href={emailLink}>
        {contactEmail}
      </a>
      <EmailCTA label="Entrar em contato" />
      <p className="small-note">
        {contactPhone} · José Bonifácio, São Paulo · {professionalTitle}
      </p>
      <div className="small-note">
        <a href={githubUrl}>github.com/JL7490</a> · <a href={instagramUrl}>@joao_lucas7490</a>
      </div>
    </BookPage>,
    <BookPage key="backcover" number={13} title="Contracapa" cover>
      <div className="cover-top">
        <span>{professionalName}</span>
        <span>Vol. 01</span>
      </div>
      <div className="cover-center">
        <h2 className="cover-title">
          Código,
          <br />
          design e
          <br />
          <em>evolução.</em>
        </h2>
        <div className="cover-rule" />
        <p className="cover-copy">
          Uma apresentação do que faço, do que aprendi e do que ainda quero construir na web.
        </p>
        <EmailCTA label="Entre em contato" />
      </div>
      <div className="cover-footer">
        <span>2025 — 2026</span>
        <Button variant="chapter" size="sm" onClick={() => goTo(0)}>
          Voltar à capa <ArrowRight />
        </Button>
      </div>
    </BookPage>,
  ];
}
