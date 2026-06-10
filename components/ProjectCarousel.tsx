"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/types";

const CARD_SCROLL_AMOUNT = 304; // largura do card (288px) + gap (16px)

export function ProjectCarousel() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar projetos");
        return res.json();
      })
      .then((data: Project[]) => setProjects(data))
      .catch(() => setError(true));
  }, []);

  function updateArrows() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [projects]);

  function scroll(direction: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -CARD_SCROLL_AMOUNT : CARD_SCROLL_AMOUNT,
      behavior: "smooth",
    });
  }

  if (error) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        Não foi possível carregar os projetos. Tente novamente mais tarde.
      </p>
    );
  }

  // skeleton enquanto carrega
  if (projects === null) {
    return (
      <div className="flex justify-center gap-4 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex w-72 shrink-0 flex-col gap-3 rounded-lg border bg-card p-5"
          >
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <div className="mt-2 flex gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <Skeleton className="mt-2 h-8 w-32" />
          </div>
        ))}
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        Nenhum projeto por aqui ainda. ✏️
      </p>
    );
  }

  return (
    <div className="relative">
      {/* o wrapper centraliza os cards quando todos cabem na tela;
          quando não cabem, o max-w-full mantém o scroll horizontal */}
      <div className="flex justify-center">
        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="no-scrollbar flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {(canScrollLeft || canScrollRight) && (
        <div className="mt-4 flex justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Projetos anteriores"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Próximos projetos"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
