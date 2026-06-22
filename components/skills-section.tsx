const categories = [
  {
    title: "Linguagens & Web",
    items: ["Dart", "Python", "SQL", "HTML5 / CSS3 / JavaScript"],
  },
  {
    title: "Frameworks & APIs",
    items: ["Flutter Framework", "Meta Graph API"],
  },
  {
    title: "Ambiente & Infraestrutura",
    items: ["Deepin OS / Linux CLI", "SQLite & DB Browser", "Git & GitHub", "Android SDK Toolchain"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h3 className="mb-8 font-mono text-2xl font-semibold sm:text-3xl">
          <span className="text-primary">03.</span> Tecnologias &amp; Ferramentas
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <div key={category.title} className="rounded-lg border border-border bg-card p-6">
              <h4 className="border-b border-border pb-3 font-mono text-base text-primary">{category.title}</h4>
              <ul className="mt-4 space-y-3">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary" aria-hidden="true">
                      ▹
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
