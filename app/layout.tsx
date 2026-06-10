import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guilherme Fernandes — Desenvolvedor Fullstack",
  description:
    "Junior Software Engineer | MCP | RAG | TypeScript | Node.js | Python | PostgreSQL | .NET | C# — São Paulo, Brasil",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <footer className="border-t py-6 text-center text-sm text-muted-foreground">
          feito por Guife ☕
        </footer>
      </body>
    </html>
  );
}
