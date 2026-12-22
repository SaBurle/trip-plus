import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useClientes } from "../hooks/useClientes";
import { useAddCredito } from "../hooks/useTransacoes";
import { todayLocalISO } from "@/features/shared/lib/format";
import { ModalShell } from "@/components/ModalShell";

type Props = {
  open: boolean;
  onClose: () => void;
  clienteId?: string;
  /**
   * Quando true, o campo de cliente inicia vazio, obrigando seleção manual.
   * Usado apenas pela abertura via menu "+". Os pontos de entrada atuais
   * (Dashboard, perfil do cliente) não passam essa prop e mantêm o
   * comportamento de pré-seleção automática.
   */
  semPreSelecao?: boolean;
};

export function CreditoModal({ open, onClose, clienteId, semPreSelecao }: Props) {
  const clientes = useClientes();
  const addCredito = useAddCredito();
  const initialSelected = semPreSelecao ? "" : (clienteId ?? clientes[0]?.id ?? "");
  const [selectedId, setSelectedId] = useState(initialSelected);
  const [valor, setValor] = useState("");
  const [data, setData] = useState(() => todayLocalISO());
  const [obs, setObs] = useState("");

  useEffect(() => {
    if (open) {
      setSelectedId(semPreSelecao ? "" : (clienteId ?? clientes[0]?.id ?? ""));
      setValor("");
      setData(todayLocalISO());
      setObs("");
    }
  }, [open, clienteId, clientes, semPreSelecao]);

  if (!open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = parseFloat(valor.replace(",", "."));
    if (!selectedId || !v || v <= 0) return;
    await addCredito.mutateAsync({ clienteId: selectedId, valor: v, data, observacao: obs });
    onClose();
  }

  return (
    <ModalShell open={open} onClose={onClose} titulo="Adicionar Crédito / Pix">
      <form onSubmit={onSubmit} className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Cliente</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            disabled={!!clienteId}
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-70"
          >
            {semPreSelecao && (
              <option value="" disabled>
                Selecione um cliente
              </option>
            )}
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-[1fr_1.25fr] gap-3">
          <label className="block min-w-0">
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Valor (R$)
            </span>
            <input
              inputMode="decimal"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0,00"
              className="h-12 w-full min-w-0 rounded-2xl border border-border bg-background px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              autoFocus
            />
          </label>
          <label className="block min-w-0">
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Data</span>
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="h-12 w-full min-w-0 rounded-2xl border border-border bg-background px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Observação</span>
          <input
            value={obs}
            maxLength={200}
            onChange={(e) => setObs(e.target.value)}
            placeholder="Ex: Pix adiantado"
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <button
          type="submit"
          disabled={addCredito.isPending || clientes.length === 0}
          className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] active:scale-[0.98] transition-transform disabled:opacity-60"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Check size={18} /> {addCredito.isPending ? "Salvando..." : "Salvar crédito"}
        </button>
      </form>
    </ModalShell>
  );
}
