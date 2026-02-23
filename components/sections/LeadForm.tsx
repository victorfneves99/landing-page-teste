"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadFormData } from "@/lib/schemas/lead";
import { useState } from "react";

export default function LeadForm() {
  const [submitMessage, setSubmitMessage] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nome: "",
      telefone: "",
      email: "",
    },
  });

  async function onSubmit(data: LeadFormData) {
    setSubmitMessage("");

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      setSubmitMessage("Não foi possível enviar agora. Tente novamente.");
      return;
    }

    setSubmitMessage("Solicitação enviada. Vamos entrar em contato em breve.");
    reset();
  }

  return (
    <section id="contato" className="py-24">
      <div className="container-max max-w-xl">
        <h2 className="text-3xl mb-6">Fale com um especialista</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="lead-nome" className="mb-2 block text-sm font-medium">
              Nome
            </label>
            <input
              id="lead-nome"
              {...register("nome")}
              placeholder="Seu nome completo"
              autoComplete="name"
              aria-invalid={Boolean(errors.nome)}
              className="w-full border px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            />
            {errors.nome ? (
              <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-telefone" className="mb-2 block text-sm font-medium">
              Telefone
            </label>
            <input
              id="lead-telefone"
              type="tel"
              {...register("telefone")}
              placeholder="(31) 99999-9999"
              autoComplete="tel"
              aria-invalid={Boolean(errors.telefone)}
              className="w-full border px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            />
            {errors.telefone ? (
              <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="lead-email" className="mb-2 block text-sm font-medium">
              E-mail
            </label>
            <input
              id="lead-email"
              type="email"
              {...register("email")}
              placeholder="voce@exemplo.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className="w-full border px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
            />
            {errors.email ? (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-black text-white px-6 py-3 rounded-xl w-full disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Enviando..." : "Quero atendimento"}
          </button>

          {submitMessage ? (
            <p className="text-sm text-neutral-700" role="status" aria-live="polite">
              {submitMessage}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
