import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2, TrendingDown } from "lucide-react";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { DespesaModal } from "@/features/expenses/components/DespesaModal";
import { EditarDespesaModal } from "@/features/expenses/components/EditarDespesaModal";
import { useDespesas, useDeleteDespesa } from "@/features/expenses/hooks/useDespesas";
import { CartaoResumo, TituloSecao } from "@/features/shared/components/CartaoResumo";
import { LinhaLista, ListaPorData, linhaClasse } from "@/features/shared/components/LinhaLista";
import { SeletorPeriodo } from "@/features/shared/components/SeletorPeriodo";
import { matchPeriodo } from "@/features/shared/lib/periodo";
import { usePeriodo } from "@/features/shared/hooks/usePeriodo";
import { formatBRL } from "@/features/shared/lib/format";
import type { Despesa } from "@/features/shared/types";

export const Route = createFileRoute("/_app/despesas")({
  head: () => ({
    meta: [
      { title: "Despesas — Trip+" },
      { name: "description", content: "Registre e acompanhe suas despesas de trabalho." },
      { property: "og:title", content: "Despesas — Trip+" },
      { property: "og:description", content: "Registre e acompanhe suas despesas de trabalho." },
    ],
  }),
  component: DespesasPage,
});

function DespesasPage() {
  const despesas = useDespesas();
  const deleteDespesa = useDeleteDespesa();
  const [open, setOpen] = useState(false);
  const [editDespesa, setEditDespesa] = useState<Despesa | null>(null);
  const [periodo, setPeriodo] = usePeriodo();
  const despesasPeriodo = despesas.filter((d) => matchPeriodo(d.data, periodo));
  const total = despesasPeriodo.reduce((a, d) => a + d.valor, 0);

  async function onDelete(d: Despesa) {
    const ok = window.confirm(
      `Excluir a despesa "${d.descricao}" (${formatBRL(d.valor)})? Esta ação é irreversível.`,
    );
    if (!ok) return;
    await deleteDespesa.mutateAsync(d.id);
  }

  return (
    <PageShell>
      <AppHeader titulo="Despesas" voltar />

      <SeletorPeriodo periodo={periodo} onChange={setPeriodo} />

      <CartaoResumo
        icone={<TrendingDown size={18} />}
        tom="warning"
        rotulo={periodo.modo === "ano" ? "Despesas do ano" : "Despesas do mês"}
        valor={formatBRL(total)}
      />

      <section className="mt-6">
        <TituloSecao
          acao={
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Plus size={14} /> Registrar
            </button>
          }
        >
          Lançamentos
        </TituloSecao>
        {despesasPeriodo.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
            Nenhuma despesa neste período
          </div>
        ) : (
          <ListaPorData
            itens={despesasPeriodo}
            renderItem={(d) => (
              <li key={d.id} className={linhaClasse}>
                <LinhaLista
                  avatar={<TrendingDown size={16} />}
                  avatarClassName="bg-warning/15 text-warning"
                  titulo={d.descricao}
                  valor={formatBRL(d.valor)}
                  valorClassName="text-warning"
                  acoes={
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setEditDespesa(d)}
                        aria-label="Editar despesa"
                        className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(d)}
                        disabled={deleteDespesa.isPending}
                        aria-label="Excluir despesa"
                        className="grid h-8 w-8 place-items-center rounded-full border border-border text-warning disabled:opacity-60"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  }
                />
              </li>
            )}
          />
        )}
      </section>

      <DespesaModal open={open} onClose={() => setOpen(false)} />
      <EditarDespesaModal
        open={!!editDespesa}
        despesa={editDespesa}
        onClose={() => setEditDespesa(null)}
      />
    </PageShell>
  );
}
