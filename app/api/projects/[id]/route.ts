import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { updateProject, deleteProject } from "@/lib/db";
import type { ProjectInput } from "@/lib/types";

export const dynamic = "force-dynamic";

function validateInput(body: unknown): ProjectInput | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;

  if (typeof b.name !== "string" || b.name.trim().length === 0) return null;
  if (typeof b.description !== "string" || b.description.trim().length === 0)
    return null;
  if (b.type !== "personal" && b.type !== "professional") return null;
  if (
    !Array.isArray(b.tech_stack) ||
    b.tech_stack.length === 0 ||
    !b.tech_stack.every((t) => typeof t === "string")
  )
    return null;

  return {
    name: b.name.trim(),
    description: b.description.trim(),
    type: b.type,
    github_url:
      typeof b.github_url === "string" && b.github_url.trim().length > 0
        ? b.github_url.trim()
        : null,
    tech_stack: b.tech_stack as string[],
    display_order:
      typeof b.display_order === "number" && Number.isFinite(b.display_order)
        ? b.display_order
        : 0,
  };
}

function parseId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// PUT /api/projects/[id] — protegido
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
  const input = validateInput(body);
  if (!input) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const project = await updateProject(id, input);
  if (!project) {
    return NextResponse.json(
      { error: "Projeto não encontrado" },
      { status: 404 }
    );
  }
  return NextResponse.json(project);
}

// DELETE /api/projects/[id] — protegido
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

  const deleted = await deleteProject(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Projeto não encontrado" },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
