import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useUpdateViagem } from "../hooks/useViagens";
import type { Viagem } from "@/features/shared/types";
import { ModalShell } from "@/components/ModalShell";

type Props = {
  open: boolean;
  onClose: () => void;
  viagem: Viagem | null;
};

export function EditarViagemModal({ open, onClose, viagem }: Props) {
  const update = useUpdateViagem();
  const [cidade, setCidade] = useState("");
  const [valor, setValor] = useState("");
  const [data, setData] = useState("");
  const [obs, setObs] = useState("");

  useEffect(() => {
    if (open && viagem) {
      setCidade(viagem.cidade);
      setValor(String(viagem.valor).replace(".", ","));
      setData(viagem.data);
      setObs(viagem.observacao ?? "");
    }
  }, [open, viagem]);

  if (!open || !viagem) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!viagem) return;
    const v = parseFloat(valor.replace(",", "."));
    if (!v || v <= 0) return;
    await update.mutateAsync({
      id: viagem.id,
      clienteId: viagem.cliente_id,
      cidade: cidade.trim(),
      valor: v,
      data,
      observacao: obs,
    });
    onClose();
  }

  return (
    <ModalShell open={open} onClose={onClose} titulo="Editar viagem">
      <form onSubmit={onSubmit} className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Cidade</span>
          <input
            value={cidade}
            maxLength={100}
            onChange={(e) => setCidade(e.target.value)}
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            autoFocus
          />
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
              className="h-12 w-full min-w-0 rounded-2xl border border-border bg-background px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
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
            maxLength={500}
            onChange={(e) => setObs(e.target.value)}
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <button
          type="submit"
          disabled={update.isPending}
          className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] active:scale-[0.98] transition-transform disabled:opacity-60"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Check size={18} /> {update.isPending ? "Salvando..." : "Salvar alterações"}
        </button>
      </form>
    </ModalShell>
  );
}
