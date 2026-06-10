"use client";

import { motion } from "framer-motion";
import { Github, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { techTagColor } from "@/lib/tech-stack";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex h-full w-72 shrink-0 snap-start flex-col rounded-lg border bg-card p-5 transition-colors duration-200 hover:border-ink/30"
    >
      <h3 className="font-geist text-lg font-bold leading-snug tracking-tight text-ink">
        {project.name}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech_stack.map((tag) => (
          <Badge key={tag} className={techTagColor(tag)}>
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-4 border-t pt-4">
        {project.type === "personal" && project.github_url ? (
          <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent"
          >
            <Github className="h-4 w-4" />
            Ver no GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5" />
            Profissional · Sem repo público
          </span>
        )}
      </div>
    </motion.article>
  );
}
