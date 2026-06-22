export function SiteFooter() {
  return (
    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center font-mono text-xs text-muted-foreground sm:flex-row sm:text-left">
        <span>
          {"<itzal"}
          <span className="text-primary">.dev</span>
          {"/>"}
        </span>
        <span>Construído com Next.js &amp; vibes de Linux • {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
