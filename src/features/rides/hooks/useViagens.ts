import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { invalidateAll, queryKeys } from "@/features/shared/lib/queryKeys";
import type { Viagem } from "@/features/shared/types";
import {
  fetchClienteSaldo,
  recalcSaldo,
  updateClienteSaldo,
} from "@/features/clients/services/clientesService";
import {
  insertViagemTransacao,
  updateTransacaoByViagem,
} from "@/features/clients/services/transacoesService";
import {
  deleteViagemRecord,
  fetchViagens,
  insertViagem,
  updateViagemRecord,
} from "../services/viagensService";

export function useViagens(): Viagem[] {
  const { data } = useQuery({ queryKey: queryKeys.viagens, queryFn: fetchViagens });
  return data ?? [];
}

export function useViagensCliente(id: string) {
  return useViagens().filter((v) => v.cliente_id === id);
}

export function useAddViagem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      clienteId: string;
      cidade: string;
      valor: number;
      data: string;
      observacao?: string;
    }) => {
      const saldoAtual = await fetchClienteSaldo(input.clienteId);
      const novoSaldo = saldoAtual - input.valor;
      const status: Viagem["status"] = saldoAtual >= input.valor ? "credito" : "pendente";

      const viagem = await insertViagem({
        clienteId: input.clienteId,
        cidade: input.cidade,
        valor: input.valor,
        data: input.data,
        observacao: input.observacao ?? null,
        status,
      });

      await insertViagemTransacao({
        clienteId: input.clienteId,
        valor: input.valor,
        data: input.data,
        descricao: input.cidade || "Viagem",
        viagemId: viagem.id,
      });

      await updateClienteSaldo(input.clienteId, novoSaldo);
    },
    onSuccess: () => invalidateAll(qc),
  });
}

export function useUpdateViagem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      id: string;
      clienteId: string;
      cidade: string;
      valor: number;
      data: string;
      observacao?: string;
    }) => {
      await updateViagemRecord({
        id: input.id,
        cidade: input.cidade,
        valor: input.valor,
        data: input.data,
        observacao: input.observacao ?? null,
      });
      await updateTransacaoByViagem({
        viagemId: input.id,
        valor: input.valor,
        data: input.data,
        descricao: input.cidade || "Viagem",
      });
      await recalcSaldo(input.clienteId);
    },
    onSuccess: () => invalidateAll(qc),
  });
}

export function useDeleteViagem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string; clienteId: string }) => {
      await deleteViagemRecord(input.id);
      await recalcSaldo(input.clienteId);
    },
    onSuccess: () => invalidateAll(qc),
  });
}
