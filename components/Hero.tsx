import Image from "next/image";
import { Github, Linkedin, Youtube, MapPin } from "lucide-react";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/guilherme-fernandesgn/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/guifeh",
    icon: Github,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@guifedev",
    icon: Youtube,
  },
];

export function Hero() {
  return (
    <header className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_minmax(280px,340px)] lg:py-20">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          São Paulo, Brasil 🇧🇷
        </span>

        <p className="mt-6 font-geist-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Desenvolvedor Fullstack
        </p>

        <h1 className="mt-3 font-geist text-5xl font-bold tracking-tight text-ink lg:text-7xl">
          Guilherme Fernandes
        </h1>

        <p className="mt-5 max-w-xl font-geist-mono text-sm leading-relaxed text-muted-foreground">
          Junior Software Engineer | MCP | RAG | TypeScript | Node.js | Python
          | PostgreSQL | .NET | C#
        </p>

        <div className="mt-7 flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-md border bg-card p-2.5 text-muted-foreground transition-colors duration-200 hover:border-ink/30 hover:text-ink"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl border bg-card lg:max-w-none">
        <Image
          src="/profile.png"
          alt="Guilherme Fernandes"
          width={900}
          height={1600}
          className="h-full w-full object-cover"
          priority
        />
      </div>
    </header>
  );
}
