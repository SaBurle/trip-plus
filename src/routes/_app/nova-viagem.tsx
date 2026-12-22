import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { useClientes } from "@/features/clients/hooks/useClientes";
import { useAddViagem } from "@/features/rides/hooks/useViagens";
import { todayLocalISO } from "@/features/shared/lib/format";

export const Route = createFileRoute("/_app/nova-viagem")({
  validateSearch: (s: Record<string, unknown>): { clienteId?: string } =>
    typeof s.clienteId === "string" ? { clienteId: s.clienteId } : {},
  head: () => ({
    meta: [
      { title: "Nova viagem — Trip+" },
      { name: "description", content: "Registre uma nova viagem ou transação do cliente." },
      { property: "og:title", content: "Nova viagem — Trip+" },
      { property: "og:description", content: "Registre uma nova viagem ou transação do cliente." },
    ],
  }),
  component: NovaViagem,
});

function NovaViagem() {
  const navigate = useNavigate();
  const clientes = useClientes();
  const addViagem = useAddViagem();
  const { clienteId: preId } = Route.useSearch();
  const [clienteId, setClienteId] = useState(preId ?? clientes[0]?.id ?? "");
  const [cidade, setCidade] = useState("");
  const [valor, setValor] = useState("");
  const [data, setData] = useState(() => todayLocalISO());
  const [obs, setObs] = useState("");

  function voltar() {
    if (window.history.length > 1) window.history.back();
    else navigate({ to: "/" });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = parseFloat(valor.replace(",", "."));
    const id = clienteId || clientes[0]?.id;
    if (!id || !v || v <= 0) return;
    await addViagem.mutateAsync({
      clienteId: id,
      cidade: cidade.trim() || "Viagem",
      valor: v,
      data,
      observacao: obs,
    });
    // Aberta pela tela do cliente: volta para ela sem deixar o formulário no histórico.
    if (preId) voltar();
    else navigate({ to: "/" });
  }

  return (
    <PageShell>
      <AppHeader titulo="Nova viagem" voltar aoVoltar={voltar} />

      {clientes.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Cadastre um cliente antes de registrar viagens.
          <div className="mt-4">
            <Link
              to="/clientes"
              className="inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              Ir para Clientes
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Cliente">
            <select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              className="h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Cidade / Região">
            <input
              value={cidade}
              maxLength={100}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Ex: Aeroporto GRU"
              className="h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Valor (R$)">
              <input
                inputMode="decimal"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                placeholder="0,00"
                className="h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </Field>
            <Field label="Data">
              <input
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                className="h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </Field>
          </div>

          <Field label="Observação (opcional)">
            <textarea
              value={obs}
              maxLength={500}
              onChange={(e) => setObs(e.target.value)}
              rows={3}
              placeholder="Alguma anotação sobre a viagem..."
              className="w-full rounded-2xl border border-border bg-card p-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </Field>

          <button
            type="submit"
            disabled={addViagem.isPending}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] active:scale-[0.98] transition-transform disabled:opacity-60"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Check size={18} /> {addViagem.isPending ? "Salvando..." : "Registrar viagem"}
          </button>
        </form>
      )}
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
