import { alterar, banco, maisRecentes, novoId } from "@/demo/banco";
import type { Transacao } from "@/features/shared/types";

export async function fetchTransacoes(): Promise<Transacao[]> {
  return maisRecentes(banco.transacoes);
}

export async function insertCreditoTransacao(input: {
  clienteId: string;
  valor: number;
  data: string;
  descricao: string;
}) {
  const { clienteId, ...dados } = input;
  banco.transacoes = [
    ...banco.transacoes,
    { ...dados, id: novoId(), cliente_id: clienteId, tipo: "credito", viagem_id: null },
  ];
}

export async function insertViagemTransacao(input: {
  clienteId: string;
  valor: number;
  data: string;
  descricao: string;
  viagemId: string;
}) {
  banco.transacoes = [
    ...banco.transacoes,
    {
      id: novoId(),
      cliente_id: input.clienteId,
      tipo: "viagem",
      valor: -input.valor,
      data: input.data,
      descricao: input.descricao,
      viagem_id: input.viagemId,
    },
  ];
}

export async function updateTransacaoByViagem(input: {
  viagemId: string;
  valor: number;
  data: string;
  descricao: string;
}) {
  banco.transacoes = banco.transacoes.map((t) =>
    t.viagem_id === input.viagemId
      ? { ...t, valor: -input.valor, data: input.data, descricao: input.descricao }
      : t,
  );
}

export async function updateCreditoTransacao(input: {
  id: string;
  valor: number;
  data: string;
  descricao?: string;
}) {
  const { id, ...mudanca } = input;
  banco.transacoes = alterar(banco.transacoes, id, mudanca);
}

export async function deleteTransacao(id: string) {
  banco.transacoes = banco.transacoes.filter((t) => t.id !== id);
}
