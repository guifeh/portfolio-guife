import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { updateBook, deleteBook } from "@/lib/db";
import { validateBookInput } from "@/lib/validate-book";

export const dynamic = "force-dynamic";

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// PUT /api/books/[id] — protegido
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const id = parseId(params.id);
  if (!id) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const input = validateBookInput(body);
  if (!input) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const book = await updateBook(id, input);
  if (!book) {
    return NextResponse.json(
      { error: "Livro não encontrado" },
      { status: 404 }
    );
  }
  return NextResponse.json(book);
}

// DELETE /api/books/[id] — protegido
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const id = parseId(params.id);
  if (!id) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const deleted = await deleteBook(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Livro não encontrado" },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
