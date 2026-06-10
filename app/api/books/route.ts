import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getBooks, createBook } from "@/lib/db";
import { validateBookInput } from "@/lib/validate-book";

export const dynamic = "force-dynamic";

// GET /api/books — público
export async function GET() {
  const books = await getBooks();
  return NextResponse.json(books);
}

// POST /api/books — protegido
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const input = validateBookInput(body);
  if (!input) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const book = await createBook(input);
  return NextResponse.json(book, { status: 201 });
}
