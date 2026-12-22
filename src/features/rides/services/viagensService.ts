import { alterar, banco, maisRecentes, novoId } from "@/demo/banco";
import type { Viagem } from "@/features/shared/types";

export async function fetchViagens(): Promise<Viagem[]> {
  return maisRecentes(banco.viagens);
}

export async function insertViagem(input: {
  clienteId: string;
  cidade: string;
  valor: number;
  data: string;
  observacao: string | null;
  status: Viagem["status"];
}) {
  const { clienteId, ...dados } = input;
  const viagem: Viagem = { ...dados, id: novoId(), cliente_id: clienteId };
  banco.viagens = [...banco.viagens, viagem];
  return { id: viagem.id };
}

export async function updateViagemRecord(input: {
  id: string;
  cidade: string;
  valor: number;
  data: string;
  observacao: string | null;
}) {
  const { id, ...mudanca } = input;
  banco.viagens = alterar(banco.viagens, id, mudanca);
}

/** Remove a viagem e a transação ligada a ela (no banco real: ON DELETE CASCADE). */
export async function deleteViagemRecord(id: string) {
  banco.viagens = banco.viagens.filter((v) => v.id !== id);
  banco.transacoes = banco.transacoes.filter((t) => t.viagem_id !== id);
}
