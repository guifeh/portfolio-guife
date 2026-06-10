"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TECH_GROUPS } from "@/lib/tech-stack";
import type { Project, ProjectType } from "@/lib/types";

interface ProjectFormProps {
  project?: Project;
  onSuccess: () => void;
}

export function ProjectForm({ project, onSuccess }: ProjectFormProps) {
  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [type, setType] = useState<ProjectType>(project?.type ?? "personal");
  const [githubUrl, setGithubUrl] = useState(project?.github_url ?? "");
  const [techStack, setTechStack] = useState<string[]>(
    project?.tech_stack ?? []
  );
  const [displayOrder, setDisplayOrder] = useState<string>(
    project ? String(project.display_order) : "0"
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleTech(tag: string) {
    setTechStack((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (techStack.length === 0) {
      setError("Selecione pelo menos uma tecnologia.");
      return;
    }

    setSaving(true);

    const payload = {
      name,
      description,
      type,
      github_url: type === "personal" ? githubUrl : null,
      tech_stack: techStack,
      display_order: Number(displayOrder) || 0,
    };

    const res = await fetch(
      project ? `/api/projects/${project.id}` : "/api/projects",
      {
        method: project ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Erro ao salvar o projeto.");
      return;
    }

    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name">Nome</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome do projeto"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Descrição curta</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="O que esse projeto faz?"
          rows={3}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label>Tipo</Label>
        <div className="flex gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="type"
              value="personal"
              checked={type === "personal"}
              onChange={() => setType("personal")}
              className="accent-ink"
            />
            Pessoal
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="type"
              value="professional"
              checked={type === "professional"}
              onChange={() => setType("professional")}
              className="accent-ink"
            />
            Profissional
          </label>
        </div>
      </div>

      {type === "personal" && (
        <div className="space-y-1.5">
          <Label htmlFor="github_url">URL do GitHub</Label>
          <Input
            id="github_url"
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/guifeh/..."
          />
        </div>
      )}

      <div className="space-y-1.5">
        <Label>Tech stack</Label>
        <div className="space-y-3 rounded-md border p-3">
          {Object.entries(TECH_GROUPS).map(([group, tags]) => (
            <div key={group}>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {group}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {tags.map((tag) => (
                  <label
                    key={tag}
                    className="flex cursor-pointer items-center gap-1.5 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={techStack.includes(tag)}
                      onChange={() => toggleTech(tag)}
                      className="accent-ink"
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="display_order">Ordem de exibição</Label>
        <Input
          id="display_order"
          type="number"
          value={displayOrder}
          onChange={(e) => setDisplayOrder(e.target.value)}
          className="w-28"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" className="w-full" disabled={saving}>
        {saving
          ? "Salvando..."
          : project
            ? "Salvar alterações"
            : "Criar projeto"}
      </Button>
    </form>
  );
}
