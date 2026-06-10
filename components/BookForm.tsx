"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Book, BookStatus } from "@/lib/types";

interface BookFormProps {
  book?: Book;
  onSuccess: () => void;
}

export function BookForm({ book, onSuccess }: BookFormProps) {
  const [title, setTitle] = useState(book?.title ?? "");
  const [coverUrl, setCoverUrl] = useState(book?.cover_url ?? "");
  const [amazonUrl, setAmazonUrl] = useState(book?.amazon_url ?? "");
  const [status, setStatus] = useState<BookStatus>(book?.status ?? "read");
  const [displayOrder, setDisplayOrder] = useState<string>(
    book ? String(book.display_order) : "0"
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      title,
      cover_url: coverUrl,
      amazon_url: amazonUrl,
      status,
      display_order: Number(displayOrder) || 0,
    };

    const res = await fetch(book ? `/api/books/${book.id}` : "/api/books", {
      method: book ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? "Erro ao salvar o livro.");
      return;
    }

    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="book-title">Nome do livro</Label>
        <Input
          id="book-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Clean Code"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="book-cover">URL da capa (imagem)</Label>
        <Input
          id="book-cover"
          type="url"
          value={coverUrl}
          onChange={(e) => setCoverUrl(e.target.value)}
          placeholder="https://m.media-amazon.com/images/..."
          required
        />
        {coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- preview de URL externa
          <img
            src={coverUrl}
            alt="Preview da capa"
            className="mt-2 h-32 rounded-md border object-cover"
          />
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="book-amazon">Link da Amazon</Label>
        <Input
          id="book-amazon"
          type="url"
          value={amazonUrl}
          onChange={(e) => setAmazonUrl(e.target.value)}
          placeholder="https://www.amazon.com.br/..."
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label>Status</Label>
        <div className="flex gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="book-status"
              value="read"
              checked={status === "read"}
              onChange={() => setStatus("read")}
              className="accent-ink"
            />
            Já li
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="book-status"
              value="wishlist"
              checked={status === "wishlist"}
              onChange={() => setStatus("wishlist")}
              className="accent-ink"
            />
            Quero ler
          </label>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="book-order">Ordem de exibição</Label>
        <Input
          id="book-order"
          type="number"
          value={displayOrder}
          onChange={(e) => setDisplayOrder(e.target.value)}
          className="w-28"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" className="w-full" disabled={saving}>
        {saving ? "Salvando..." : book ? "Salvar alterações" : "Adicionar livro"}
      </Button>
    </form>
  );
}
