import { createFileRoute, Link } from "@tanstack/react-router";
import { CartaoResumo, TituloSecao } from "@/features/shared/components/CartaoResumo";
import { ChevronRight, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { useDespesas } from "@/features/expenses/hooks/useDespesas";
import { useViagens } from "@/features/rides/hooks/useViagens";
import { SeletorPeriodo } from "@/features/shared/components/SeletorPeriodo";
import { usePeriodo } from "@/features/shared/hooks/usePeriodo";
import { formatBRL } from "@/features/shared/lib/format";
import { matchPeriodo } from "@/features/shared/lib/periodo";

export const Route = createFileRoute("/_app/lucro-liquido")({
  head: () => ({
    meta: [
      { title: "Lucro líquido — Trip+" },
      { name: "description", content: "Faturamento menos despesas do período." },
    ],
  }),
  component: LucroLiquidoPage,
});

function LucroLiquidoPage() {
  const viagens = useViagens();
  const despesas = useDespesas();
  const [periodo, setPeriodo] = usePeriodo();
  const faturamento = viagens
    .filter((v) => matchPeriodo(v.data, periodo))
    .reduce((a, v) => a + v.valor, 0);
  const totalDespesas = despesas
    .filter((d) => matchPeriodo(d.data, periodo))
    .reduce((a, d) => a + d.valor, 0);
  const lucro = faturamento - totalDespesas;
  const sufixo = periodo.modo === "ano" ? "do ano" : "do mês";

  return (
    <PageShell>
      <AppHeader titulo="Lucro líquido" voltar />

      <SeletorPeriodo periodo={periodo} onChange={setPeriodo} />

      <CartaoResumo
        icone={<Wallet size={18} />}
        tom={lucro < 0 ? "warning" : "success"}
        rotulo={`Lucro líquido ${sufixo}`}
        valor={formatBRL(lucro)}
        valorClassName={lucro < 0 ? "text-warning" : "text-success"}
      />

      <section className="mt-6">
        <TituloSecao>Detalhes</TituloSecao>
        <div className="space-y-2">
          <Link
            to="/faturamento"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-transform active:scale-[0.98]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
              <TrendingUp size={18} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Faturamento {sufixo}</p>
              <p className="text-lg font-semibold">{formatBRL(faturamento)}</p>
            </div>
            <ChevronRight size={18} className="ml-auto text-muted-foreground" />
          </Link>
          <Link
            to="/despesas"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-transform active:scale-[0.98]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-warning/15 text-warning">
              <TrendingDown size={18} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Despesas {sufixo}</p>
              <p className="text-lg font-semibold">− {formatBRL(totalDespesas)}</p>
            </div>
            <ChevronRight size={18} className="ml-auto text-muted-foreground" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
