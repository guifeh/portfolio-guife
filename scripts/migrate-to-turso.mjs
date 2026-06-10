// Copia os dados do SQLite local (data/portfolio.db) para o banco Turso.
// Uso único: TURSO_DATABASE_URL e TURSO_AUTH_TOKEN no ambiente, depois
//   node scripts/migrate-to-turso.mjs
// Não sobrescreve: aborta se o banco remoto já tiver dados.
import { createClient } from "@libsql/client";

const local = createClient({ url: "file:data/portfolio.db" });
const remote = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

await remote.execute(`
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

await remote.execute(`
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

const remoteProjects = await remote.execute(
  "SELECT COUNT(*) AS c FROM projects"
);
const remoteBooks = await remote.execute("SELECT COUNT(*) AS c FROM books");
if (Number(remoteProjects.rows[0].c) > 0 || Number(remoteBooks.rows[0].c) > 0) {
  console.log("banco remoto já tem dados — nada a fazer.");
  process.exit(0);
}

const projects = await local.execute("SELECT * FROM projects");
for (const r of projects.rows) {
  await remote.execute({
    sql: `INSERT INTO projects (id, name, description, type, github_url, tech_stack, display_order, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      r.id,
      r.name,
      r.description,
      r.type,
      r.github_url,
      r.tech_stack,
      r.display_order,
      r.created_at,
    ],
  });
}
console.log(`projetos migrados: ${projects.rows.length}`);

const books = await local.execute("SELECT * FROM books");
for (const r of books.rows) {
  await remote.execute({
    sql: `INSERT INTO books (id, title, cover_url, amazon_url, status, display_order, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      r.id,
      r.title,
      r.cover_url,
      r.amazon_url,
      r.status,
      r.display_order,
      r.created_at,
    ],
  });
}
console.log(`livros migrados: ${books.rows.length}`);

local.close();
remote.close();
