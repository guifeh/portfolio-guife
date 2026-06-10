import { Construction } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

interface UnderConstructionProps {
  title: string;
}

export function UnderConstruction({ title }: UnderConstructionProps) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
      <FadeIn>
        <section className="rounded-2xl border bg-card p-10 text-center shadow-sm lg:p-16">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
            <Construction className="h-7 w-7" />
          </span>
          <h1 className="mt-5 font-geist text-3xl font-bold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Esta página está em desenvolvimento. Volte em breve! 🚧
          </p>
        </section>
      </FadeIn>
    </div>
  );
}
