import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Car, Pencil, Plus, Trash2, Wallet } from "lucide-react";
import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { CreditoModal } from "@/features/clients/components/CreditoModal";
import { EditarClienteModal } from "@/features/clients/components/EditarClienteModal";
import { EditarViagemModal } from "@/features/rides/components/EditarViagemModal";
import { EditarCreditoModal } from "@/features/clients/components/EditarCreditoModal";
import { LinhaLista, ListaPorData, linhaClasse } from "@/features/shared/components/LinhaLista";
import { formatBRL } from "@/features/shared/lib/format";
import type { Viagem, Transacao } from "@/features/shared/types";
import { useCliente, useDeleteCliente } from "@/features/clients/hooks/useClientes";
import { useTransacoesCliente, useDeleteCredito } from "@/features/clients/hooks/useTransacoes";
import { useViagensCliente, useDeleteViagem } from "@/features/rides/hooks/useViagens";

export const Route = createFileRoute("/_app/cliente/$id")({
  head: () => ({
    meta: [
      { title: "Cliente — Trip+" },
      { name: "description", content: "Histórico de viagens e transações do cliente." },
      { property: "og:title", content: "Cliente — Trip+" },
      { property: "og:description", content: "Histórico de viagens e transações do cliente." },
    ],
  }),
  component: ClienteDetalhe,
});

function ClienteDetalhe() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const cliente = useCliente(id);
  const viagens = useViagensCliente(id);
  const transacoes = useTransacoesCliente(id);
  const deleteCliente = useDeleteCliente();
  const deleteViagem = useDeleteViagem();
  const deleteCredito = useDeleteCredito();
  const [creditoOpen, setCreditoOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editViagem, setEditViagem] = useState<Viagem | null>(null);
  const [editCredito, setEditCredito] = useState<Transacao | null>(null);

  async function onDelete() {
    if (!cliente) return;
    const ok = window.confirm(
      `Tem certeza que deseja excluir ${cliente.nome}? Todas as viagens e transações associadas serão removidas.`,
    );
    if (!ok) return;
    await deleteCliente.mutateAsync(cliente.id);
    navigate({ to: "/clientes" });
  }

  async function onDeleteViagem(v: Viagem) {
    const ok = window.confirm(
      `Excluir a viagem de ${v.cidade || "—"} (${formatBRL(v.valor)})? Esta ação é irreversível e o saldo do cliente será recalculado.`,
    );
    if (!ok) return;
    await deleteViagem.mutateAsync({ id: v.id, clienteId: v.cliente_id });
  }

  async function onDeleteCredito(t: Transacao) {
    const ok = window.confirm(
      `Excluir o crédito de ${formatBRL(t.valor)}? Esta ação é irreversível e o saldo do cliente será recalculado.`,
    );
    if (!ok) return;
    await deleteCredito.mutateAsync({ id: t.id, clienteId: t.cliente_id });
  }

  if (!cliente) {
    return (
      <PageShell>
        <AppHeader titulo="Cliente" voltar />
        <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          Cliente não encontrado.
        </div>
      </PageShell>
    );
  }
  // Volta para a tela de onde o cliente foi aberto (Faturamento, Clientes...);
  // sem histórico (acesso direto), cai na lista de clientes.
  function voltar() {
    if (window.history.length > 1) window.history.back();
    else navigate({ to: "/clientes" });
  }
  const positivo = cliente.saldo > 0;
  const negativo = cliente.saldo < 0;
  // Faturamento total = tudo que o cliente consumiu em viagens.
  const faturamentoTotal = viagens.reduce((a, v) => a + v.valor, 0);
  // Já pago = tudo que o cliente pagou antecipadamente (créditos), esteja ele ainda
  // como saldo ou já consumido por viagens.
  const jaPago = transacoes.filter((t) => t.tipo === "credito").reduce((a, t) => a + t.valor, 0);

  return (
    <PageShell>
      <AppHeader titulo={cliente.nome} voltar aoVoltar={voltar} />

      <div className="flex flex-col items-center text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-primary/15 text-2xl font-bold text-primary">
          {cliente.avatar}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{cliente.telefone}</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            aria-label="Editar cliente"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleteCliente.isPending}
            aria-label="Excluir cliente"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-warning disabled:opacity-60"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div
        className={`mt-5 rounded-3xl p-5 text-center ${
          positivo
            ? "bg-success/15 text-success"
            : negativo
              ? "bg-warning/15 text-warning"
              : "bg-card border border-border"
        }`}
      >
        <p className="text-[11px] uppercase tracking-wide opacity-80">Saldo atual</p>
        <p className="mt-1 text-3xl font-bold">
          {positivo && "+"}
          {formatBRL(cliente.saldo)}
        </p>
        <p className="mt-1 text-xs opacity-80">
          {positivo ? "Crédito ativo" : negativo ? "Pendente" : "Em dia"}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Faturamento total</p>
          <p className="mt-1 text-lg font-semibold">{formatBRL(faturamentoTotal)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Já pago</p>
          <p className="mt-1 text-lg font-semibold text-success">{formatBRL(jaPago)}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link
          to="/nova-viagem"
          search={{ clienteId: cliente.id }}
          className="flex items-center gap-2 rounded-2xl bg-primary p-3 text-sm font-semibold text-primary-foreground"
        >
          <Plus size={16} /> Viagem
        </Link>
        <button
          type="button"
          onClick={() => setCreditoOpen(true)}
          className="flex items-center gap-2 rounded-2xl border border-border bg-card p-3 text-sm font-semibold"
        >
          <Wallet size={16} className="text-primary" /> Crédito
        </button>
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold">Transações</h2>
        {transacoes.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
            Sem transações registradas
          </div>
        ) : (
          <ListaPorData
            itens={transacoes}
            renderItem={(t) => {
              const isCredito = t.tipo === "credito";
              const viagemLinked =
                !isCredito && t.viagem_id
                  ? (viagens.find((v) => v.id === t.viagem_id) ?? null)
                  : null;
              return (
                <li key={t.id} className={linhaClasse}>
                  <LinhaLista
                    avatar={isCredito ? <Wallet size={16} /> : <Car size={16} />}
                    avatarClassName={
                      isCredito ? "bg-success/15 text-success" : "bg-primary/15 text-primary"
                    }
                    titulo={t.descricao}
                    valor={`${t.valor > 0 ? "+" : ""}${formatBRL(t.valor)}`}
                    valorClassName={t.valor > 0 ? "text-success" : "text-warning"}
                    acoes={
                      isCredito ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setEditCredito(t)}
                            aria-label="Editar crédito"
                            className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCredito(t)}
                            disabled={deleteCredito.isPending}
                            aria-label="Excluir crédito"
                            className="grid h-8 w-8 place-items-center rounded-full border border-border text-warning disabled:opacity-60"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : viagemLinked ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setEditViagem(viagemLinked)}
                            aria-label="Editar viagem"
                            className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteViagem(viagemLinked)}
                            disabled={deleteViagem.isPending}
                            aria-label="Excluir viagem"
                            className="grid h-8 w-8 place-items-center rounded-full border border-border text-warning disabled:opacity-60"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : null
                    }
                  />
                </li>
              );
            }}
          />
        )}
      </section>

      <CreditoModal
        open={creditoOpen}
        onClose={() => setCreditoOpen(false)}
        clienteId={cliente.id}
      />
      <EditarClienteModal open={editOpen} onClose={() => setEditOpen(false)} cliente={cliente} />
      <EditarViagemModal
        open={!!editViagem}
        onClose={() => setEditViagem(null)}
        viagem={editViagem}
      />
      <EditarCreditoModal
        open={!!editCredito}
        onClose={() => setEditCredito(null)}
        transacao={editCredito}
      />
    </PageShell>
  );
}
