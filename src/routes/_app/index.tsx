import { createFileRoute, Link } from "@tanstack/react-router";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { formatBRL } from "@/features/shared/lib/format";
import { useViagens } from "@/features/rides/hooks/useViagens";
import { useDespesas } from "@/features/expenses/hooks/useDespesas";
import { SeletorPeriodo } from "@/features/shared/components/SeletorPeriodo";
import { matchPeriodo } from "@/features/shared/lib/periodo";
import { usePeriodo } from "@/features/shared/hooks/usePeriodo";
import { PizzaPeriodo, type CategoriaFatia } from "@/features/dashboard/components/PizzaPeriodo";

export const Route = createFileRoute("/_app/")({
  head: () => ({
    meta: [
      { title: "Trip+ — Painel do motorista" },
      {
        name: "description",
        content: "Gerencie viagens, créditos e pagamentos dos seus clientes conhecidos.",
      },
      { property: "og:title", content: "Trip+ — Painel do motorista" },
      {
        property: "og:description",
        content: "Gerencie viagens, créditos e pagamentos dos seus clientes conhecidos.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const viagens = useViagens();
  const despesas = useDespesas();
  const [periodo, setPeriodo] = usePeriodo();
  const viagensPeriodo = viagens.filter((v) => matchPeriodo(v.data, periodo));
  const despesasPeriodo = despesas.filter((d) => matchPeriodo(d.data, periodo));
  const faturamentoPeriodo = viagensPeriodo.reduce((a, v) => a + v.valor, 0);
  const totalDespesasPeriodo = despesasPeriodo.reduce((a, d) => a + d.valor, 0);
  const lucroLiquido = faturamentoPeriodo - totalDespesasPeriodo;
  // Estrutura preparada para receber novas categorias no futuro.
  // Para subdividir "Faturamento" (ex: "Uber", "Outras fontes"), basta montar
  // novas fatias aqui — a lógica do gráfico permanece inalterada.
  const fatias: CategoriaFatia[] = [
    { nome: "Faturamento", valor: faturamentoPeriodo, cor: "var(--primary)" },
    { nome: "Despesas", valor: totalDespesasPeriodo, cor: "var(--foreground)" },
  ];

  return (
    <PageShell>
      <AppHeader titulo="Painel" />

      <SeletorPeriodo periodo={periodo} onChange={setPeriodo} />

      <div className="mt-3">
        <PizzaPeriodo
          fatias={fatias}
          lucroLiquido={lucroLiquido}
          faturamento={faturamentoPeriodo}
          despesas={totalDespesasPeriodo}
        />
      </div>

      <Link
        to="/faturamento"
        className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card p-4 active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
            <TrendingUp size={18} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {periodo.modo === "ano" ? "Faturamento do ano" : "Faturamento do mês"}
            </p>
            <p className="text-lg font-semibold">{formatBRL(faturamentoPeriodo)}</p>
          </div>
        </div>
        <span className="text-xs font-medium text-primary">Ver viagens</span>
      </Link>

      <Link
        to="/despesas"
        className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card p-4 active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-warning/15 text-warning">
            <TrendingDown size={18} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {periodo.modo === "ano" ? "Despesas do ano" : "Despesas do mês"}
            </p>
            <p className="text-lg font-semibold">{formatBRL(totalDespesasPeriodo)}</p>
          </div>
        </div>
        <span className="text-xs font-medium text-primary">Registrar</span>
      </Link>

      <Link
        to="/lucro-liquido"
        className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card p-4 active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center gap-3">
          <div
            className={`grid h-10 w-10 place-items-center rounded-xl ${
              lucroLiquido < 0 ? "bg-warning/15 text-warning" : "bg-success/15 text-success"
            }`}
          >
            <Wallet size={18} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Lucro líquido</p>
            <p className={`text-lg font-semibold ${lucroLiquido < 0 ? "text-warning" : ""}`}>
              {formatBRL(lucroLiquido)}
            </p>
          </div>
        </div>
        <span className="text-xs font-medium text-primary">Ver detalhes</span>
      </Link>
    </PageShell>
  );
}
