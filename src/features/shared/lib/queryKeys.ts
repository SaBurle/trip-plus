import type { useQueryClient } from "@tanstack/react-query";

export const queryKeys = {
  clientes: ["clientes"] as const,
  viagens: ["viagens"] as const,
  transacoes: ["transacoes"] as const,
  despesas: ["despesas"] as const,
};

export function invalidateAll(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: queryKeys.clientes });
  qc.invalidateQueries({ queryKey: queryKeys.viagens });
  qc.invalidateQueries({ queryKey: queryKeys.transacoes });
}
