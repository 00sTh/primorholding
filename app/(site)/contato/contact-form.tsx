"use client";

import { useActionState } from "react";
import Link from "next/link";
import { submitLead } from "@/actions/leads";
import type { ActionResult } from "@/types";
import { Send, CheckCircle } from "lucide-react";

const initialState: ActionResult = { success: false, message: "" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitLead, initialState);

  if (state.success) {
    return (
      <div className="card-dark p-12 text-center" role="status">
        <CheckCircle className="w-10 h-10 text-[#C9A96E] mx-auto mb-6" />
        <h2 className="font-serif text-2xl font-semibold text-[#1C1510] mb-3">
          Mensagem enviada
        </h2>
        <p className="text-[#6B6057]">{state.message}</p>
      </div>
    );
  }

  return (
    <div className="card-dark p-6 sm:p-8">
      {state.message && (
        <div role="alert" className="bg-red-50 border border-red-300 rounded-lg px-4 py-3 mb-6 text-red-800 text-sm">
          {state.message}
        </div>
      )}
      <form action={action} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="label-dark" htmlFor="name">
              Nome *
            </label>
            <input
              id="name"
              name="name"
              defaultValue={state.values?.name}
              minLength={2}
              type="text"
              placeholder="Seu nome completo"
              className="input-dark"
              required
            />
            {state.errors?.name && (
              <p className="text-red-700 text-xs mt-1">{state.errors.name[0]}</p>
            )}
          </div>
          <div>
            <label className="label-dark" htmlFor="email">
              E-mail *
            </label>
            <input
              id="email"
              name="email"
              defaultValue={state.values?.email}
              type="email"
              placeholder="seu@email.com"
              className="input-dark"
              required
            />
            {state.errors?.email && (
              <p className="text-red-700 text-xs mt-1">{state.errors.email[0]}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="label-dark" htmlFor="phone">
              Telefone
            </label>
            <input
              id="phone"
              name="phone"
              defaultValue={state.values?.phone}
              type="tel"
              placeholder="DDD e número"
              className="input-dark"
            />
          </div>
          <div>
            <label className="label-dark" htmlFor="company">
              Empresa
            </label>
            <input
              id="company"
              name="company"
              defaultValue={state.values?.company}
              type="text"
              placeholder="Nome da empresa"
              className="input-dark"
            />
          </div>
        </div>

        <div>
          <label className="label-dark" htmlFor="message">
            Mensagem *
          </label>
          <textarea
            id="message"
            name="message"
            defaultValue={state.values?.message}
            minLength={10}
            rows={5}
            placeholder="Sua mensagem"
            className="input-dark resize-none"
            required
          />
          {state.errors?.message && (
            <p className="text-red-700 text-xs mt-1">{state.errors.message[0]}</p>
          )}
        </div>
        <p className="text-xs text-[#6B6057]">
          Usamos esses dados para responder. Veja a{" "}
          <Link href="/privacidade" className="underline">
            Política de Privacidade
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
        >
          {pending ? (
            "Enviando..."
          ) : (
            <>
              Enviar mensagem
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
