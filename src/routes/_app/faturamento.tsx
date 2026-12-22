import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { useClientes } from "@/features/clients/hooks/useClientes";
import { useViagens } from "@/features/rides/hooks/useViagens";
import { CartaoResumo, TituloSecao } from "@/features/shared/components/CartaoResumo";
import { LinhaLista, ListaPorData, linhaClasse } from "@/features/shared/components/LinhaLista";
import { SeletorPeriodo } from "@/features/shared/components/SeletorPeriodo";
import { usePeriodo } from "@/features/shared/hooks/usePeriodo";
import { formatBRL } from "@/features/shared/lib/format";
import { matchPeriodo } from "@/features/shared/lib/periodo";

export const Route = createFileRoute("/_app/faturamento")({
  head: () => ({
    meta: [
      { title: "Faturamento — Trip+" },
      { name: "description", content: "Viagens e faturamento do período." },
    ],
  }),
  component: FaturamentoPage,
});

const STATUS = {
  paga: { label: "Paga", cls: "bg-success/15 text-success" },
  pendente: { label: "Pendente", cls: "bg-warning/15 text-warning" },
  credito: { label: "Débito do Saldo", cls: "bg-primary/15 text-primary" },
};

function FaturamentoPage() {
  const clientes = useClientes();
  const viagens = useViagens();
  const [periodo, setPeriodo] = usePeriodo();
  const viagensPeriodo = viagens.filter((v) => matchPeriodo(v.data, periodo));
  const total = viagensPeriodo.reduce((a, v) => a + v.valor, 0);
  const getCliente = (id: string) => clientes.find((c) => c.id === id);

  return (
    <PageShell>
      <AppHeader titulo="Faturamento" voltar />

      <SeletorPeriodo periodo={periodo} onChange={setPeriodo} />

      <CartaoResumo
        icone={<TrendingUp size={18} />}
        rotulo={periodo.modo === "ano" ? "Faturamento do ano" : "Faturamento do mês"}
        valor={formatBRL(total)}
      />

      <section className="mt-6">
        <TituloSecao>Viagens</TituloSecao>
        {viagensPeriodo.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
            Nenhuma viagem neste período
          </div>
        ) : (
          <ListaPorData
            itens={viagensPeriodo}
            renderItem={(v) => {
              const c = getCliente(v.cliente_id);
              const status: keyof typeof STATUS =
                v.status === "credito" ? "credito" : c && c.saldo >= 0 ? "paga" : "pendente";
              const s = STATUS[status];
              return (
                <li key={v.id}>
                  <Link
                    to="/cliente/$id"
                    params={{ id: v.cliente_id }}
                    className={`${linhaClasse} transition-transform active:scale-[0.98]`}
                  >
                    <LinhaLista
                      avatar={c?.avatar}
                      titulo={c?.nome ?? ""}
                      subtitulo={v.cidade}
                      valor={formatBRL(v.valor)}
                      detalhe={
                        <span
                          className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${s.cls}`}
                        >
                          {s.label}
                        </span>
                      }
                    />
                  </Link>
                </li>
              );
            }}
          />
        )}
      </section>
    </PageShell>
  );
}
