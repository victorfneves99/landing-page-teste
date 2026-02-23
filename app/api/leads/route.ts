import { NextResponse } from "next/server";
import { saveLead } from "@/lib/database";
import { leadSchema } from "@/lib/schemas/lead";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Dados inválidos",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const createdLead = saveLead(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        message: "Lead recebido com sucesso",
        lead: createdLead,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao salvar lead no banco de dados", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Não foi possível salvar o lead no banco de dados",
      },
      { status: 500 }
    );
  }
}
