# Portfólio — Guilherme Fernandes (Guife)

Portfólio pessoal com tema claro e estética de "caderno de desenvolvedor", construído com Next.js (App Router), TypeScript, Tailwind CSS, SQLite e next-auth.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + componentes no estilo shadcn/ui
- **libSQL / Turso** via `@libsql/client` (SQLite local em dev, Turso em produção)
- **next-auth** com credentials provider (auth do admin)
- **Framer Motion** (animações de fade-in e hover)
- Fontes: **Geist Sans** (títulos e corpo) + **Geist Mono** (subtítulos)

## Setup local

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo de variáveis de ambiente:

   ```bash
   cp .env.local.example .env.local
   ```

   Ajuste `ADMIN_EMAIL`, `ADMIN_PASSWORD` e gere um `NEXTAUTH_SECRET` próprio:

   ```bash
   openssl rand -base64 32
   ```

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   Abra [http://localhost:3000](http://localhost:3000).

O banco SQLite é criado e populado automaticamente em `data/portfolio.db` na primeira requisição (seed com os projetos Sophi e noSPAM).

## Rotas

| Rota                 | Descrição                                            |
| -------------------- | ---------------------------------------------------- |
| `/`                  | Home pública (hero, sobre mim, projetos, YouTube)    |
| `/livros`            | Estante de livros (já li / quero ler, links Amazon)  |
| `/blog` `/setup` `/contato` | Páginas em desenvolvimento 🚧                 |
| `/admin`             | Dashboard protegido (CRUD de projetos e livros)      |
| `/admin/login`       | Login do admin                                       |
| `GET /api/projects` `GET /api/books` | Listagens (público)                  |
| `POST /api/projects` `POST /api/books` | Criação (protegido)                |
| `PUT/DELETE /api/projects/[id]` `/api/books/[id]` | Atualiza/exclui (protegido) |

Credenciais padrão de dev: `admin@guife.dev` / `changeme123` (definidas em `.env.local`).

## Deploy na Vercel + Turso

A camada de dados usa `@libsql/client`:

- **Dev local**: sem variáveis do Turso, o banco é um arquivo SQLite em `data/portfolio.db` (não persiste na Vercel — filesystem serverless é efêmero).
- **Produção**: defina `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` apontando para um banco [Turso](https://turso.tech/).

Passos do deploy:

1. Crie o banco no Turso (CLI ou dashboard):

   ```bash
   turso db create guife-portfolio
   turso db show guife-portfolio --url      # TURSO_DATABASE_URL
   turso db tokens create guife-portfolio   # TURSO_AUTH_TOKEN
   ```

2. Na Vercel, configure as variáveis de ambiente do projeto:
   - `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN`
   - `ADMIN_EMAIL` e `ADMIN_PASSWORD` (use uma senha forte!)
   - `NEXTAUTH_SECRET` (gere com `openssl rand -base64 32`)
   - `NEXTAUTH_URL` = URL pública do site (ex.: `https://seusite.vercel.app`)

3. Faça o deploy (`vercel --prod` ou conectando o repositório GitHub).

O schema é criado e os projetos iniciais são populados automaticamente na primeira requisição.

---

feito por Guife ☕
