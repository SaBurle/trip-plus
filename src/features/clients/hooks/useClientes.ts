import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { invalidateAll, queryKeys } from "@/features/shared/lib/queryKeys";
import type { Cliente } from "@/features/shared/types";
import {
  deleteClienteRecord,
  fetchClientes,
  insertCliente,
  updateClienteRecord,
} from "../services/clientesService";

export function useClientes(): Cliente[] {
  const { data } = useQuery({ queryKey: queryKeys.clientes, queryFn: fetchClientes });
  return data ?? [];
}

export function useCliente(id: string) {
  return useClientes().find((c) => c.id === id);
}

export function useAddCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { nome: string; telefone: string }) => {
      await insertCliente(input);
    },
    onSuccess: () => invalidateAll(qc),
  });
}

export function useUpdateCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; nome: string; telefone: string }) =>
      updateClienteRecord(input),
    onSuccess: () => invalidateAll(qc),
  });
}

export function useDeleteCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteClienteRecord(id),
    onSuccess: () => invalidateAll(qc),
  });
}
