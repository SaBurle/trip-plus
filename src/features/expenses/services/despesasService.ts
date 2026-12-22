import { alterar, banco, maisRecentes, novoId } from "@/demo/banco";
import type { Despesa } from "@/features/shared/types";

export async function fetchDespesas(): Promise<Despesa[]> {
  return maisRecentes(banco.despesas);
}

export async function insertDespesa(input: { descricao: string; valor: number; data: string }) {
  banco.despesas = [...banco.despesas, { ...input, id: novoId() }];
}

export async function updateDespesaRecord(input: Despesa) {
  const { id, ...mudanca } = input;
  banco.despesas = alterar(banco.despesas, id, mudanca);
}

export async function deleteDespesaRecord(id: string) {
  banco.despesas = banco.despesas.filter((d) => d.id !== id);
}
