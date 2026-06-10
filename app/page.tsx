import Image from "next/image";
import { Hero } from "@/components/Hero";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { YouTubeSection } from "@/components/YouTubeSection";
import { FadeIn } from "@/components/FadeIn";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8">
      <Hero />

      <main>
        {/* Sobre mim */}
        <FadeIn>
          <section id="sobre" className="mb-10">
            <div className="rounded-2xl border bg-card p-6 shadow-sm lg:p-10">
              <h2 className="mb-5 font-geist text-3xl font-bold tracking-tight text-ink">
                sobre mim
              </h2>

              <div className="flow-root text-[15px] leading-relaxed text-muted-foreground">
                {/* foto estilo jornal — o texto contorna a imagem */}
                <Image
                  src="/about.png"
                  alt="Setup do Guilherme: dois monitores com código"
                  width={900}
                  height={1600}
                  className="float-right mb-3 ml-5 aspect-[3/4] w-32 rounded-lg border object-cover sm:w-44"
                />

                <p className="mb-4">
                  Sempre fui curioso sobre como as coisas funcionam por baixo
                  dos panos. Lembro quando era criança e vi uma página web
                  mudando enquanto eu digitava, e fiquei obcecado:{" "}
                  <em>&ldquo;quem fica alterando isso em tempo real?&rdquo;</em>{" "}
                  Foi aí que descobri o JavaScript, e nunca mais parei.
                </p>
                <p className="mb-4">
                  Antes mesmo de entrar no curso técnico, já tentava entender o
                  que era programação. Fiz meu primeiro HTML e me apaixonei.
                  Não pelo código em si, mas pelo que ele representa: a
                  capacidade de criar algo do nada, de entender o que a maioria
                  das pessoas usa sem questionar.
                </p>
                <p>
                  Hoje trabalho com IA aplicada, agentes, RAG e sistemas
                  backend, e o que me mantém aqui é exatamente isso: a
                  satisfação de resolver o problema difícil, o bug teimoso, o
                  sistema que ninguém sabe como consertar. Quero ser o tipo de
                  desenvolvedor que as pessoas assistem e pensam{" "}
                  <em>&ldquo;caramba, esse cara entende mesmo&rdquo;</em>. E
                  quero me aposentar ajudando o máximo de pessoas possível com
                  essa área que é tão desafiante, tão incrível, e que a
                  maioria nunca vai entender de verdade.
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Projetos */}
        <FadeIn delay={0.1}>
          <section id="projetos" className="mb-10">
            <div className="rounded-2xl border bg-card p-6 shadow-sm lg:p-10">
              <h2 className="mb-6 text-center font-geist text-3xl font-bold tracking-tight text-ink">
                projetos
              </h2>
              <ProjectCarousel />
            </div>
          </section>
        </FadeIn>

        {/* YouTube */}
        <FadeIn delay={0.15}>
          <YouTubeSection />
        </FadeIn>
      </main>
    </div>
  );
}
