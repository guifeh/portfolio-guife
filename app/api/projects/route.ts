import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getProjects, createProject } from "@/lib/db";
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

// GET /api/projects — público
export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

// POST /api/projects — protegido
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const input = validateInput(body);
  if (!input) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const project = await createProject(input);
  return NextResponse.json(project, { status: 201 });
}
