import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, TrendingUp, Wallet } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { useClientes } from "@/features/clients/hooks/useClientes";
import { LinhaLista, linhaClasse } from "@/features/shared/components/LinhaLista";
import { formatBRL } from "@/features/shared/lib/format";
import type { Cliente } from "@/features/shared/types";

export const Route = createFileRoute("/_app/financeiro")({
  head: () => ({
    meta: [
      { title: "Financeiro — Trip+" },
      { name: "description", content: "Total pendente e créditos ativos dos clientes." },
    ],
  }),
  component: FinanceiroPage,
});

function ListaClientes({ itens, tipo }: { itens: Cliente[]; tipo: "deve" | "credito" }) {
  return (
    <ul className="space-y-2">
      {itens.map((c) => (
        <li key={c.id}>
          <Link
            to="/cliente/$id"
            params={{ id: c.id }}
            className={`${linhaClasse} transition-transform active:scale-[0.98]`}
          >
            <LinhaLista
              avatar={c.avatar}
              titulo={c.nome}
              subtitulo={c.telefone}
              valor={formatBRL(Math.abs(c.saldo))}
              valorClassName={tipo === "deve" ? "text-warning" : "text-success"}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FinanceiroPage() {
  const clientes = useClientes();
  const devendo = clientes.filter((c) => c.saldo < 0).sort((a, b) => a.saldo - b.saldo);
  const comCredito = clientes.filter((c) => c.saldo > 0).sort((a, b) => b.saldo - a.saldo);
  const totalReceber = devendo.reduce((a, c) => a + Math.abs(c.saldo), 0);
  const totalCreditos = comCredito.reduce((a, c) => a + c.saldo, 0);

  const atalho = `${linhaClasse} p-4 transition-transform active:scale-[0.98]`;

  return (
    <PageShell>
      <AppHeader titulo="Financeiro" voltar />

      <section
        className="rounded-3xl p-5 text-primary-foreground"
        style={{ background: "var(--gradient-primary)" }}
      >
        <p className="text-xs opacity-80">Total pendente</p>
        <p className="mt-1 text-3xl font-bold">{formatBRL(totalReceber)}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-black/15 p-3">
            <p className="opacity-80">Créditos ativos</p>
            <p className="mt-0.5 text-sm font-semibold">{formatBRL(totalCreditos)}</p>
          </div>
          <div className="rounded-2xl bg-black/15 p-3">
            <p className="opacity-80">Clientes pendentes</p>
            <p className="mt-0.5 text-sm font-semibold">{devendo.length}</p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Pendentes
        </h2>
        {devendo.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
            Nenhum cliente pendente
          </div>
        ) : (
          <ListaClientes itens={devendo} tipo="deve" />
        )}
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Créditos ativos
        </h2>
        {comCredito.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
            Nenhum crédito ativo
          </div>
        ) : (
          <ListaClientes itens={comCredito} tipo="credito" />
        )}
      </section>

      <section className="mt-6 space-y-2 pb-28">
        <Link to="/faturamento" className={atalho}>
          <TrendingUp size={18} className="text-primary" />
          <span className="flex-1 text-sm font-medium">Faturamento</span>
          <ChevronRight size={18} className="text-muted-foreground" />
        </Link>
        <Link to="/lucro-liquido" className={atalho}>
          <Wallet size={18} className="text-primary" />
          <span className="flex-1 text-sm font-medium">Lucro líquido</span>
          <ChevronRight size={18} className="text-muted-foreground" />
        </Link>
      </section>
    </PageShell>
  );
}
