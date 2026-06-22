"use client"

import { useEffect, useState } from "react"
import { Code2, ArrowDown } from "lucide-react"

const FULL_TEXT = "Desenvolvedor de Software & Entusiasta Linux."

export function HeroSection() {
  const [typed, setTyped] = useState("")

  useEffect(() => {
    let i = 0
    let timeout: ReturnType<typeof setTimeout>

    const start = setTimeout(function type() {
      if (i <= FULL_TEXT.length) {
        setTyped(FULL_TEXT.slice(0, i))
        i++
        timeout = setTimeout(type, 70)
      }
    }, 400)

    return () => {
      clearTimeout(start)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <section id="sobre" className="flex min-h-screen items-center px-5 pt-24 pb-16 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm text-primary sm:text-base">{"// Olá, o meu nome é"}</p>
          <h1 className="text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            José Eduardo Numa Canjo
          </h1>
          <h2 className="typing-cursor mt-3 min-h-[2.5rem] font-mono text-xl text-muted-foreground sm:text-2xl lg:text-3xl">
            {typed}
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Construo soluções eficientes — de bots e automação a aplicações web e multiplataforma. Apaixonado por
            bases de dados, código limpo e pelo ecossistema Linux. Bem-vindo ao meu hub de projetos.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-md border border-primary bg-transparent px-6 py-3 font-mono text-sm font-semibold text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_18px_rgba(0,255,102,0.25)]"
            >
              Ver Projetos
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/itzal-47/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-input bg-secondary px-6 py-3 font-mono text-sm font-semibold text-secondary-foreground transition-colors hover:bg-muted"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
