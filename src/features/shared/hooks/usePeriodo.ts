import { useCallback, useSyncExternalStore } from "react";
import { periodoAtual, type Periodo } from "@/features/shared/lib/periodo";

// Período compartilhado entre Painel e Despesas.
// Fica só na memória: persiste ao trocar de aba e volta ao mês atual ao fechar o app.
let atual: Periodo | null = null;
const inicial = periodoAtual();
const ouvintes = new Set<() => void>();

function subscribe(fn: () => void) {
  ouvintes.add(fn);
  return () => {
    ouvintes.delete(fn);
  };
}

const getSnapshot = () => atual ?? inicial;
const getServerSnapshot = () => inicial;

export function usePeriodo(): [Periodo, (p: Periodo) => void] {
  const periodo = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setPeriodo = useCallback((p: Periodo) => {
    atual = p;
    ouvintes.forEach((fn) => fn());
  }, []);
  return [periodo, setPeriodo];
}
