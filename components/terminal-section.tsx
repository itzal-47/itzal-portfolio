"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

type Line = {
  id: number
  type: "input" | "output" | "error" | "intro"
  content: React.ReactNode
}

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="text-primary">{children}</span>
)

const PROMPT = "itzal@itzal-web:~$"

// Command registry. Each returns React content for the output line.
const commands: Record<string, () => React.ReactNode> = {
  help: () => (
    <span>
      Comandos disponíveis: <Accent>sobre</Accent>, <Accent>skills</Accent>, <Accent>projetos</Accent>,{" "}
      <Accent>contacto</Accent>, <Accent>social</Accent>, <Accent>whoami</Accent>, <Accent>neofetch</Accent>,{" "}
      <Accent>clear</Accent>
    </span>
  ),
  sobre: () => (
    <span>
      José Eduardo Numa Canjo (Itzal) — Desenvolvedor de software baseado em Huambo, Angola. Entusiasta do
      ecossistema Linux, automação, bots e interfaces modernas.
    </span>
  ),
  whoami: () => <span>itzal — full-stack developer, automation enthusiast, Linux power user.</span>,
  skills: () => (
    <span className="whitespace-pre-line">
      {`Tecnologias & Ferramentas:
• Linguagens: Dart, Python, SQL, HTML5, CSS3, JavaScript
• Frameworks & APIs: Flutter, Meta Graph API
• Sistema/Bases de dados: Deepin OS, Git, SQLite, DB Browser`}
    </span>
  ),
  projetos: () => (
    <span className="whitespace-pre-line">
      {`Projetos ativos no Hub:

• EiVORAK [Live] — Bot inteligente integrado com a Meta API para Facebook.
  https://web.facebook.com/EivorakTech/

• EiVORAK Academy [Live] — Plataforma web educativa do ecossistema EiVORAK.
  https://eivorak-academy.netlify.app/

• OTAKU KAMBA [Em Desenvolvimento] — Site para a comunidade otaku em Angola.

• KazaKama [Em Desenvolvimento] — App mobile multiplataforma (Flutter).`}
    </span>
  ),
  contacto: () => (
    <span className="whitespace-pre-line">
      {`Vamos conversar:
• Email: `}
      <Accent>itzal.dev@gmail.com</Accent>
      {`
• GitHub: `}
      <Accent>github.com/itzal-47</Accent>
    </span>
  ),
  social: () => (
    <span className="whitespace-pre-line">
      {`Redes:
• GitHub:   github.com/itzal-47
• Facebook: web.facebook.com/EivorakTech`}
    </span>
  ),
  neofetch: () => (
    <span className="whitespace-pre-line font-mono">
      {`itzal@portfolio
-----------------
OS:      Deepin / Linux
Shell:   bash
Editor:  VS Code / nvim
Stack:   Python · Dart · SQL · JS
Focus:   Automação · Bots · Web · Mobile
Uptime:  always coding`}
    </span>
  ),
}

const COMMAND_NAMES = [...Object.keys(commands), "clear"]

let lineId = 0

export function TerminalSection() {
  const [lines, setLines] = useState<Line[]>([
    {
      id: lineId++,
      type: "intro",
      content: (
        <span>
          Bem-vindo ao terminal interativo. Digita <Accent>help</Accent> para ver os comandos disponíveis.
        </span>
      ),
    },
  ])
  const [value, setValue] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  function runCommand(raw: string) {
    const command = raw.trim().toLowerCase()

    // Echo the typed command into history
    const echo: Line = {
      id: lineId++,
      type: "input",
      content: raw,
    }

    if (command === "clear") {
      setLines([])
      return
    }

    let output: Line
    if (command === "") {
      setLines((prev) => [...prev, echo])
      return
    } else if (commands[command]) {
      output = { id: lineId++, type: "output", content: commands[command]() }
    } else {
      output = {
        id: lineId++,
        type: "error",
        content: (
          <span>
            bash: comando não encontrado: <span className="text-destructive">{command}</span>. Tenta{" "}
            <Accent>help</Accent>.
          </span>
        ),
      }
    }

    setLines((prev) => [...prev, echo, output])
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      runCommand(value)
      if (value.trim() !== "") {
        setHistory((prev) => [...prev, value])
      }
      setHistoryIndex(-1)
      setValue("")
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (history.length === 0) return
      const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(newIndex)
      setValue(history[newIndex])
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex === -1) return
      const newIndex = historyIndex + 1
      if (newIndex >= history.length) {
        setHistoryIndex(-1)
        setValue("")
      } else {
        setHistoryIndex(newIndex)
        setValue(history[newIndex])
      }
    } else if (e.key === "Tab") {
      e.preventDefault()
      const partial = value.trim().toLowerCase()
      if (!partial) return
      const match = COMMAND_NAMES.find((c) => c.startsWith(partial))
      if (match) setValue(match)
    }
  }

  return (
    <section id="terminal" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h3 className="mb-8 font-mono text-2xl font-semibold sm:text-3xl">
          <span className="text-primary">01.</span> Executar Comandos
        </h3>

        <div
          className="overflow-hidden rounded-lg border border-input bg-[var(--terminal)] shadow-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div className="relative flex items-center bg-muted px-4 py-3">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-destructive" />
              <span className="h-3 w-3 rounded-full bg-[var(--warning)]" />
              <span className="h-3 w-3 rounded-full bg-primary" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 text-center font-mono text-xs text-muted-foreground sm:text-sm">
              itzal@itzal-portfolio:~
            </div>
          </div>

          {/* Body */}
          <div
            ref={bodyRef}
            className="h-[340px] overflow-y-auto p-4 font-mono text-sm leading-relaxed sm:p-5"
          >
            {lines.map((line) => {
              if (line.type === "input") {
                return (
                  <div key={line.id} className="flex gap-2 break-all">
                    <span className="shrink-0 text-[var(--link)]">{PROMPT}</span>
                    <span className="text-foreground">{line.content}</span>
                  </div>
                )
              }
              return (
                <p
                  key={line.id}
                  className={`my-2 ${line.type === "error" ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {line.content}
                </p>
              )
            })}

            {/* Active input line */}
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-[var(--link)]">{PROMPT}</span>
              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck={false}
                aria-label="Campo de comando do terminal"
                className="flex-1 border-none bg-transparent font-mono text-sm text-foreground outline-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Dica: usa <span className="text-primary">↑</span> / <span className="text-primary">↓</span> para o
          histórico e <span className="text-primary">Tab</span> para autocompletar.
        </p>
      </div>
    </section>
  )
}
