import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/features/shared/lib/queryKeys";
import type { Despesa } from "@/features/shared/types";
import {
  deleteDespesaRecord,
  fetchDespesas,
  insertDespesa,
  updateDespesaRecord,
} from "../services/despesasService";

export function useDespesas(): Despesa[] {
  const { data } = useQuery({ queryKey: queryKeys.despesas, queryFn: fetchDespesas });
  return data ?? [];
}

export function useAddDespesa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { descricao: string; valor: number; data: string }) => {
      await insertDespesa(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.despesas }),
  });
}

export function useUpdateDespesa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; descricao: string; valor: number; data: string }) =>
      updateDespesaRecord(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.despesas }),
  });
}

export function useDeleteDespesa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDespesaRecord(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.despesas }),
  });
}
