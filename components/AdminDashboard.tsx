"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  Pencil,
  Trash2,
  Plus,
  LogOut,
  ExternalLink,
  FolderKanban,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectForm } from "@/components/ProjectForm";
import { BookForm } from "@/components/BookForm";
import { techTagColor } from "@/lib/tech-stack";
import { cn } from "@/lib/utils";
import type { Project, Book } from "@/lib/types";

type Tab = "projects" | "books";

export function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("projects");

  const [projects, setProjects] = useState<Project[] | null>(null);
  const [books, setBooks] = useState<Book[] | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();
  const [editingBook, setEditingBook] = useState<Book | undefined>();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    const res = await fetch("/api/projects");
    if (res.ok) setProjects(await res.json());
  }, []);

  const loadBooks = useCallback(async () => {
    const res = await fetch("/api/books");
    if (res.ok) setBooks(await res.json());
  }, []);

  useEffect(() => {
    loadProjects();
    loadBooks();
  }, [loadProjects, loadBooks]);

  function openCreate() {
    setEditingProject(undefined);
    setEditingBook(undefined);
    setFormOpen(true);
  }

  function openEditProject(project: Project) {
    setEditingProject(project);
    setEditingBook(undefined);
    setFormOpen(true);
  }

  function openEditBook(book: Book) {
    setEditingBook(book);
    setEditingProject(undefined);
    setFormOpen(true);
  }

  async function handleDeleteProject(project: Project) {
    if (!window.confirm(`Excluir o projeto "${project.name}"?`)) return;
    setDeletingId(`project-${project.id}`);
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "DELETE",
    });
    setDeletingId(null);
    if (res.ok) loadProjects();
  }

  async function handleDeleteBook(book: Book) {
    if (!window.confirm(`Excluir o livro "${book.title}"?`)) return;
    setDeletingId(`book-${book.id}`);
    const res = await fetch(`/api/books/${book.id}`, { method: "DELETE" });
    setDeletingId(null);
    if (res.ok) loadBooks();
  }

  function handleFormSuccess() {
    setFormOpen(false);
    setEditingProject(undefined);
    setEditingBook(undefined);
    loadProjects();
    loadBooks();
  }

  const dialogTitle =
    tab === "projects"
      ? editingProject
        ? "Editar projeto"
        : "Novo projeto"
      : editingBook
        ? "Editar livro"
        : "Novo livro";

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-geist text-3xl font-bold tracking-tight">
            painel do guife
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gerencie o conteúdo exibido no{" "}
            <Link href="/" className="underline underline-offset-2">
              site
            </Link>
            .
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            {tab === "projects" ? "Novo Projeto" : "Novo Livro"}
          </Button>
          <Button
            variant="outline"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </header>

      {/* abas */}
      <div className="mb-6 flex w-fit gap-1 rounded-lg border bg-card p-1">
        <button
          onClick={() => setTab("projects")}
          className={cn(
            "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            tab === "projects"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-ink"
          )}
        >
          <FolderKanban className="h-4 w-4" />
          Projetos
        </button>
        <button
          onClick={() => setTab("books")}
          className={cn(
            "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            tab === "books"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-ink"
          )}
        >
          <BookOpen className="h-4 w-4" />
          Livros
        </button>
      </div>

      {tab === "projects" ? (
        projects === null ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            Nenhum projeto cadastrado. Clique em &ldquo;Novo Projeto&rdquo;
            para começar.
          </p>
        ) : (
          <ul className="space-y-3">
            {projects.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-3 rounded-lg border bg-card p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-medium">{project.name}</h2>
                    <Badge
                      className={
                        project.type === "professional"
                          ? "bg-secondary text-muted-foreground"
                          : "border-green-200 bg-green-50 text-green-700"
                      }
                    >
                      {project.type === "professional"
                        ? "Profissional"
                        : "Pessoal"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ordem: {project.display_order}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech_stack.map((tag) => (
                      <Badge key={tag} className={techTagColor(tag)}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-ink"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {project.github_url}
                    </a>
                  )}
                </div>

                <div className="flex shrink-0 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditProject(project)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteProject(project)}
                    disabled={deletingId === `project-${project.id}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {deletingId === `project-${project.id}`
                      ? "Excluindo..."
                      : "Excluir"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : books === null ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : books.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          Nenhum livro cadastrado. Clique em &ldquo;Novo Livro&rdquo; para
          começar a montar a estante. 📚
        </p>
      ) : (
        <ul className="space-y-3">
          {books.map((book) => (
            <li
              key={book.id}
              className="flex flex-col gap-3 rounded-lg border bg-card p-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex min-w-0 gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- capas vêm de URLs externas variadas */}
                <img
                  src={book.cover_url}
                  alt={`Capa de ${book.title}`}
                  className="h-16 w-11 shrink-0 rounded border object-cover"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-medium">{book.title}</h2>
                    <Badge
                      className={
                        book.status === "read"
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-amber-200 bg-amber-50 text-amber-700"
                      }
                    >
                      {book.status === "read" ? "Já li" : "Quero ler"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ordem: {book.display_order}
                    </span>
                  </div>
                  <a
                    href={book.amazon_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-ink"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Ver na Amazon
                  </a>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditBook(book)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteBook(book)}
                  disabled={deletingId === `book-${book.id}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {deletingId === `book-${book.id}`
                    ? "Excluindo..."
                    : "Excluir"}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
          </DialogHeader>
          {tab === "projects" ? (
            <ProjectForm
              key={editingProject?.id ?? "new-project"}
              project={editingProject}
              onSuccess={handleFormSuccess}
            />
          ) : (
            <BookForm
              key={editingBook?.id ?? "new-book"}
              book={editingBook}
              onSuccess={handleFormSuccess}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
