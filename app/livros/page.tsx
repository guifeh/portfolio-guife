import type { Metadata } from "next";
import { BookShelf } from "@/components/BookShelf";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "livros — Guilherme Fernandes",
};

export default function LivrosPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
      <FadeIn>
        <section className="rounded-2xl border bg-card p-6 shadow-sm lg:p-10">
          <h1 className="font-geist text-3xl font-bold tracking-tight text-ink">
            livros
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Leituras que moldaram (e ainda vão moldar) como eu penso sobre
            código, carreira e vida. Clique na capa para ver o livro na Amazon.
          </p>

          <BookShelf />
        </section>
      </FadeIn>
    </div>
  );
}
