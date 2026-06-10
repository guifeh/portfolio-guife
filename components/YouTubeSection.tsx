import { Youtube, Bell, ExternalLink } from "lucide-react";

const CHANNEL_URL = "https://www.youtube.com/@guifedev";

// Atualize com os números reais do canal
const STATS = [
  { value: "Crescendo", label: "Inscritos" },
  { value: "Novo", label: "Vídeos" },
];

const TOPICS = [
  { label: "IA Aplicada", color: "bg-rose-50 text-rose-700 border-rose-200" },
  { label: "RAG & Agentes", color: "bg-purple-50 text-purple-700 border-purple-200" },
  { label: "TypeScript", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "Carreira", color: "bg-green-50 text-green-700 border-green-200" },
];

export function YouTubeSection() {
  return (
    <section id="youtube" className="mb-10">
      <div className="rounded-2xl border bg-card p-6 shadow-sm lg:p-10">
        {/* cabeçalho centralizado */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-paper px-3 py-1 text-xs font-medium text-muted-foreground">
            <Youtube className="h-3.5 w-3.5" />
            YouTube
          </span>
          <h2 className="mt-4 font-geist text-3xl font-bold tracking-tight text-ink">
            compartilhando o que aprendo
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Conteúdo sobre IA aplicada, agentes, backend e a jornada de um dev
            júnior que quer entender as coisas de verdade — por baixo dos
            panos.
          </p>
        </div>

        {/* card do canal */}
        <div className="mx-auto max-w-md rounded-xl border-2 border-ink/15 bg-card p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-paper">
              <Youtube className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-geist text-lg font-bold tracking-tight text-ink">
                  @guifedev
                </h3>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  Em Crescimento
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Canal com foco em IA aplicada, RAG, agentes e desenvolvimento
                backend na prática.
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-geist text-xl font-bold tracking-tight text-ink">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium text-muted-foreground">
              Tópicos principais:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => (
                <span
                  key={topic.label}
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${topic.color}`}
                >
                  {topic.label}
                </span>
              ))}
            </div>
          </div>

          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
          >
            <Bell className="h-4 w-4" />
            Inscrever-se
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
