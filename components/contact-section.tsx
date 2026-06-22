import { Mail, Code2, ExternalLink } from "lucide-react"

const socials = [
  { label: "GitHub", href: "https://github.com/itzal-47/", icon: Code2 },
  { label: "Facebook (EiVORAK)", href: "https://web.facebook.com/EivorakTech/?locale=pt_BR", icon: ExternalLink },
]

export function ContactSection() {
  return (
    <section id="contacto" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-sm text-primary">{"// E agora?"}</p>
        <h3 className="mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">Vamos construir algo</h3>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Estou aberto a colaborações, projetos freelance e boas ideias. Se tens algo em mente — automação, um bot,
          uma app ou um site — manda-me uma mensagem.
        </p>

        <a
          href="mailto:itzal.dev@gmail.com"
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-primary bg-transparent px-7 py-3 font-mono text-sm font-semibold text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_18px_rgba(0,255,102,0.25)]"
        >
          <Mail className="h-4 w-4" />
          Diz olá
        </a>

        <div className="mt-10 flex items-center justify-center gap-6">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Icon className="h-6 w-6" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
