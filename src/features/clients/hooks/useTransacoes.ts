import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { invalidateAll, queryKeys } from "@/features/shared/lib/queryKeys";
import type { Transacao } from "@/features/shared/types";
import {
  deleteTransacao,
  fetchTransacoes,
  insertCreditoTransacao,
  updateCreditoTransacao,
} from "../services/transacoesService";
import { fetchClienteSaldo, recalcSaldo, updateClienteSaldo } from "../services/clientesService";

export function useTransacoes(): Transacao[] {
  const { data } = useQuery({ queryKey: queryKeys.transacoes, queryFn: fetchTransacoes });
  return data ?? [];
}

export function useTransacoesCliente(id: string) {
  return useTransacoes().filter((t) => t.cliente_id === id);
}

export function useAddCredito() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      clienteId: string;
      valor: number;
      data: string;
      observacao?: string;
    }) => {
      const saldoAtual = await fetchClienteSaldo(input.clienteId);
      await insertCreditoTransacao({
        clienteId: input.clienteId,
        valor: input.valor,
        data: input.data,
        descricao: input.observacao?.trim() || "Pix recebido",
      });
      await updateClienteSaldo(input.clienteId, saldoAtual + input.valor);
    },
    onSuccess: () => invalidateAll(qc),
  });
}

export function useUpdateCredito() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      id: string;
      clienteId: string;
      valor: number;
      data: string;
      observacao?: string;
    }) => {
      await updateCreditoTransacao({
        id: input.id,
        valor: input.valor,
        data: input.data,
        ...(input.observacao !== undefined
          ? { descricao: input.observacao.trim() || "Pix recebido" }
          : {}),
      });
      await recalcSaldo(input.clienteId);
    },
    onSuccess: () => invalidateAll(qc),
  });
}

export function useDeleteCredito() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string; clienteId: string }) => {
      await deleteTransacao(input.id);
      await recalcSaldo(input.clienteId);
    },
    onSuccess: () => invalidateAll(qc),
  });
}
