"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Book } from "@/lib/types";

function BookCard({ book }: { book: Book }) {
  return (
    <a
      href={book.amazon_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- capas vêm de URLs externas variadas */}
      <img
        src={book.cover_url}
        alt={`Capa do livro ${book.title}`}
        loading="lazy"
        className="aspect-[2/3] w-full rounded-lg border object-cover transition-all duration-200 group-hover:-translate-y-1 group-hover:border-ink/30"
      />
      <p className="mt-2 text-center text-sm font-medium leading-snug text-ink">
        {book.title}
      </p>
    </a>
  );
}

function BookGrid({ books }: { books: Book[] }) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export function BookShelf() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/books")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar livros");
        return res.json();
      })
      .then((data: Book[]) => setBooks(data))
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <p className="mt-8 text-sm text-muted-foreground">
        Não foi possível carregar os livros. Tente novamente mais tarde.
      </p>
    );
  }

  if (books === null) {
    return (
      <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i}>
            <Skeleton className="aspect-[2/3] w-full" />
            <Skeleton className="mx-auto mt-2 h-4 w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  const read = books.filter((b) => b.status === "read");
  const wishlist = books.filter((b) => b.status === "wishlist");

  if (books.length === 0) {
    return (
      <p className="mt-8 text-sm text-muted-foreground">
        A estante ainda está vazia. 📚
      </p>
    );
  }

  return (
    <div className="mt-8 space-y-10">
      {read.length > 0 && (
        <div>
          <h2 className="mb-4 font-geist text-xl font-bold tracking-tight text-ink">
            já li 📚
          </h2>
          <BookGrid books={read} />
        </div>
      )}

      {wishlist.length > 0 && (
        <div>
          <h2 className="mb-4 font-geist text-xl font-bold tracking-tight text-ink">
            quero ler 🔖
          </h2>
          <BookGrid books={wishlist} />
        </div>
      )}
    </div>
  );
}
