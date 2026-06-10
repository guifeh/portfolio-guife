"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, PenLine, Monitor, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Início", icon: Home },
  { href: "/livros", label: "Livros", icon: BookOpen },
  { href: "/blog", label: "Blog", icon: PenLine },
  { href: "/setup", label: "Setup", icon: Monitor },
  { href: "/contato", label: "Contato", icon: Mail },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-paper/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-center gap-1 px-4 py-2.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                active
                  ? "border bg-card text-ink"
                  : "text-muted-foreground hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
