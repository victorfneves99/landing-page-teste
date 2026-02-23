import { NextResponse } from "next/server";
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

  return NextResponse.json(
    {
      ok: true,
      message: "Lead recebido com sucesso",
      lead: parsed.data,
    },
    { status: 201 }
  );
}
