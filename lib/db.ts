import { createClient, type Client } from "@libsql/client";
import fs from "fs";
import path from "path";
import type { Project, ProjectInput, Book, BookInput } from "./types";

// Camada de dados via libSQL:
// - Produção (Vercel): aponte TURSO_DATABASE_URL / TURSO_AUTH_TOKEN para um banco Turso.
// - Dev local: sem essas variáveis, usa um arquivo SQLite em data/portfolio.db.

const url = process.env.TURSO_DATABASE_URL ?? "file:data/portfolio.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

interface ProjectRow {
  id: number;
  name: string;
  description: string;
  type: "personal" | "professional";
  github_url: string | null;
  tech_stack: string;
  display_order: number;
  created_at: string;
}

declare global {
  // eslint-disable-next-line no-var
  var __libsql: Client | undefined;
  // eslint-disable-next-line no-var
  var __libsqlReady: Promise<void> | undefined;
}

function getClient(): Client {
  if (!global.__libsql) {
    if (url.startsWith("file:")) {
      fs.mkdirSync(path.join(process.cwd(), "data"), { recursive: true });
    }
    global.__libsql = createClient({ url, authToken });
  }
  return global.__libsql;
}

// Cria o schema e popula os projetos iniciais uma única vez por processo
function ready(): Promise<void> {
  if (!global.__libsqlReady) {
    global.__libsqlReady = (async () => {
      const db = getClient();

      await db.execute(`
        CREATE TABLE IF NOT EXISTS projects (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          type TEXT NOT NULL CHECK (type IN ('personal', 'professional')),
          github_url TEXT,
          tech_stack TEXT NOT NULL,
          display_order INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await db.execute(`
        CREATE TABLE IF NOT EXISTS books (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          cover_url TEXT NOT NULL,
          amazon_url TEXT NOT NULL,
          status TEXT NOT NULL CHECK (status IN ('read', 'wishlist')),
          display_order INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      const count = await db.execute(
        "SELECT COUNT(*) AS count FROM projects"
      );
      if (Number(count.rows[0].count) > 0) return;

      const insertSql = `
        INSERT INTO projects (name, description, type, github_url, tech_stack, display_order)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      await db.execute({
        sql: insertSql,
        args: [
          "Sophi — Agente de Vendas IA",
          "Agente de WhatsApp com IA para automação de vendas B2B. Reduziu 35% no tempo de resposta da API e 90% do trabalho manual de CRM. Arquitetura com RAG (pgvector), MCP server, Azure OpenAI e deploy em AKS.",
          "professional",
          null,
          JSON.stringify([
            "Python",
            "Node.js",
            "PostgreSQL",
            "Azure OpenAI",
            "RAG",
            "MCP",
            "Kubernetes",
            "TypeScript",
          ]),
          0,
        ],
      });

      await db.execute({
        sql: insertSql,
        args: [
          "noSPAM — Chrome Extension",
          "Extensão Chrome que classifica e-mails do Gmail automaticamente usando Gemini AI. Publicada na Chrome Web Store.",
          "personal",
          "https://github.com/guifeh/noSPAM",
          JSON.stringify([
            "TypeScript",
            "React",
            "Gemini AI",
            "Chrome Extension API",
          ]),
          1,
        ],
      });
    })();
  }
  return global.__libsqlReady;
}

async function db(): Promise<Client> {
  await ready();
  return getClient();
}

function rowToProject(row: ProjectRow): Project {
  return {
    id: Number(row.id),
    name: row.name,
    description: row.description,
    type: row.type,
    github_url: row.github_url,
    tech_stack: JSON.parse(row.tech_stack) as string[],
    display_order: Number(row.display_order),
    created_at: row.created_at,
  };
}

function rowToBook(row: Record<string, unknown>): Book {
  return {
    id: Number(row.id),
    title: String(row.title),
    cover_url: String(row.cover_url),
    amazon_url: String(row.amazon_url),
    status: row.status as Book["status"],
    display_order: Number(row.display_order),
    created_at: String(row.created_at),
  };
}

// ---------- projects ----------

export async function getProjects(): Promise<Project[]> {
  const result = await (
    await db()
  ).execute("SELECT * FROM projects ORDER BY display_order ASC, created_at ASC");
  return result.rows.map((row) => rowToProject(row as unknown as ProjectRow));
}

export async function getProject(id: number): Promise<Project | null> {
  const result = await (
    await db()
  ).execute({ sql: "SELECT * FROM projects WHERE id = ?", args: [id] });
  const row = result.rows[0];
  return row ? rowToProject(row as unknown as ProjectRow) : null;
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const result = await (
    await db()
  ).execute({
    sql: `INSERT INTO projects (name, description, type, github_url, tech_stack, display_order)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [
      input.name,
      input.description,
      input.type,
      input.type === "professional" ? null : input.github_url ?? null,
      JSON.stringify(input.tech_stack),
      input.display_order ?? 0,
    ],
  });
  return (await getProject(Number(result.lastInsertRowid)))!;
}

export async function updateProject(
  id: number,
  input: ProjectInput
): Promise<Project | null> {
  const result = await (
    await db()
  ).execute({
    sql: `UPDATE projects
          SET name = ?, description = ?, type = ?, github_url = ?, tech_stack = ?, display_order = ?
          WHERE id = ?`,
    args: [
      input.name,
      input.description,
      input.type,
      input.type === "professional" ? null : input.github_url ?? null,
      JSON.stringify(input.tech_stack),
      input.display_order ?? 0,
      id,
    ],
  });
  if (result.rowsAffected === 0) return null;
  return getProject(id);
}

export async function deleteProject(id: number): Promise<boolean> {
  const result = await (
    await db()
  ).execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
  return result.rowsAffected > 0;
}

// ---------- books ----------

export async function getBooks(): Promise<Book[]> {
  const result = await (
    await db()
  ).execute("SELECT * FROM books ORDER BY display_order ASC, created_at ASC");
  return result.rows.map((row) =>
    rowToBook(row as unknown as Record<string, unknown>)
  );
}

export async function getBook(id: number): Promise<Book | null> {
  const result = await (
    await db()
  ).execute({ sql: "SELECT * FROM books WHERE id = ?", args: [id] });
  const row = result.rows[0];
  return row ? rowToBook(row as unknown as Record<string, unknown>) : null;
}

export async function createBook(input: BookInput): Promise<Book> {
  const result = await (
    await db()
  ).execute({
    sql: `INSERT INTO books (title, cover_url, amazon_url, status, display_order)
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      input.title,
      input.cover_url,
      input.amazon_url,
      input.status,
      input.display_order ?? 0,
    ],
  });
  return (await getBook(Number(result.lastInsertRowid)))!;
}

export async function updateBook(
  id: number,
  input: BookInput
): Promise<Book | null> {
  const result = await (
    await db()
  ).execute({
    sql: `UPDATE books
          SET title = ?, cover_url = ?, amazon_url = ?, status = ?, display_order = ?
          WHERE id = ?`,
    args: [
      input.title,
      input.cover_url,
      input.amazon_url,
      input.status,
      input.display_order ?? 0,
      id,
    ],
  });
  if (result.rowsAffected === 0) return null;
  return getBook(id);
}

export async function deleteBook(id: number): Promise<boolean> {
  const result = await (
    await db()
  ).execute({ sql: "DELETE FROM books WHERE id = ?", args: [id] });
  return result.rowsAffected > 0;
}
