import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { ClienteModal } from "@/features/clients/components/ClienteModal";
import { useClientes } from "@/features/clients/hooks/useClientes";
import { formatBRL } from "@/features/shared/lib/format";

export const Route = createFileRoute("/_app/clientes")({
  head: () => ({
    meta: [
      { title: "Clientes — Trip+" },
      {
        name: "description",
        content: "Veja saldos, créditos e histórico de todos os seus clientes.",
      },
      { property: "og:title", content: "Clientes — Trip+" },
      {
        property: "og:description",
        content: "Veja saldos, créditos e histórico de todos os seus clientes.",
      },
    ],
  }),
  component: ClientesPage,
});

function ClientesPage() {
  const clientes = useClientes();
  const [q, setQ] = useState("");
  const [novoOpen, setNovoOpen] = useState(false);
  const filtered = useMemo(
    () => clientes.filter((c) => c.nome.toLowerCase().includes(q.toLowerCase())),
    [q, clientes],
  );

  return (
    <PageShell>
      <AppHeader titulo="Clientes" voltar />

      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{clientes.length} clientes ativos</p>
        <button
          type="button"
          onClick={() => setNovoOpen(true)}
          className="flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Plus size={16} /> Novo
        </button>
      </div>

      <div className="relative mb-4">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por nome..."
          className="h-12 w-full rounded-2xl border border-border bg-card pl-11 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <ul className="space-y-2">
        {filtered.map((c) => {
          const positivo = c.saldo > 0;
          const negativo = c.saldo < 0;
          return (
            <li key={c.id}>
              <Link
                to="/cliente/$id"
                params={{ id: c.id }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-transform active:scale-[0.98]"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                  {c.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.nome}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.telefone}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-semibold ${
                      positivo
                        ? "text-success"
                        : negativo
                          ? "text-warning"
                          : "text-muted-foreground"
                    }`}
                  >
                    {positivo && "+"}
                    {formatBRL(c.saldo)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {positivo ? "crédito" : negativo ? "pendente" : "em dia"}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            {clientes.length === 0 ? "Cadastre seu primeiro cliente" : "Nenhum cliente encontrado"}
          </li>
        )}
      </ul>

      <ClienteModal open={novoOpen} onClose={() => setNovoOpen(false)} />
    </PageShell>
  );
}
