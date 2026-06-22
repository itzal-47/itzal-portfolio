import { ArrowUpRight } from "lucide-react"

type Project = {
  title: string
  description: string
  tech: string
  status: { label: string; tone: "live" | "dev" }
  href?: string
  cta?: string
}

const projects: Project[] = [
  {
    title: "EiVORAK",
    description: "Bot inteligente integrado com a API da Meta para automação e gestão de páginas do Facebook.",
    tech: "Meta API • Python",
    status: { label: "Live", tone: "live" },
    href: "https://web.facebook.com/EivorakTech/?locale=pt_BR",
    cta: "Ver Página",
  },
  {
    title: "EiVORAK Academy",
    description: "Plataforma web educativa e base de conhecimento dedicada ao ecossistema EiVORAK.",
    tech: "Web • Netlify",
    status: { label: "Live", tone: "live" },
    href: "https://eivorak-academy.netlify.app/",
    cta: "Visitar Academia",
  },
  {
    title: "OTAKU KAMBA",
    description: "Um espaço otimizado pensado para a comunidade otaku em Angola. Algo especial está a caminho.",
    tech: "Web Design",
    status: { label: "Brevemente", tone: "dev" },
  },
  {
    title: "KazaKama",
    description: "Aplicação móvel multiplataforma em desenvolvimento. Compilação do ficheiro APK em progresso.",
    tech: "Flutter • Dart",
    status: { label: "Android", tone: "dev" },
  },
]

function StatusBadge({ status }: { status: Project["status"] }) {
  const styles =
    status.tone === "live"
      ? "border-primary/30 bg-primary/10 text-primary"
      : "border-[var(--warning)]/30 bg-[var(--warning)]/10 text-[var(--warning)]"
  return (
    <span className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold ${styles}`}>{status.label}</span>
  )
}

export function ProjectsSection() {
  return (
    <section id="projetos" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h3 className="mb-8 font-mono text-2xl font-semibold sm:text-3xl">
          <span className="text-primary">02.</span> Hub de Projetos
        </h3>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_8px_24px_rgba(0,255,102,0.06)]"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <StatusBadge status={project.status} />
                <span className="text-muted-foreground">{project.tech}</span>
              </div>

              <h4 className="mt-4 text-xl font-bold text-foreground">{project.title}</h4>
              <p className="mt-2 flex-grow text-sm leading-relaxed text-muted-foreground">{project.description}</p>

              <div className="mt-6">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-sm text-primary transition-colors hover:text-foreground"
                  >
                    {project.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="font-mono text-sm text-muted-foreground">Em desenvolvimento...</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
