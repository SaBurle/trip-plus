import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useAddCliente } from "../hooks/useClientes";
import { toTitleCase, formatTelefoneBR } from "@/features/shared/lib/format";
import { ModalShell } from "@/components/ModalShell";

type Props = { open: boolean; onClose: () => void };

export function ClienteModal({ open, onClose }: Props) {
  const addCliente = useAddCliente();
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    if (open) {
      setNome("");
      setTelefone("");
    }
  }, [open]);

  if (!open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nomeFmt = toTitleCase(nome.trim());
    if (!nomeFmt) return;
    await addCliente.mutateAsync({ nome: nomeFmt, telefone });
    onClose();
  }

  return (
    <ModalShell open={open} onClose={onClose} titulo="Novo cliente">
      <form onSubmit={onSubmit} className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Nome</span>
          <input
            value={nome}
            maxLength={100}
            onChange={(e) => setNome(toTitleCase(e.target.value))}
            placeholder="Ex: Ana Ribeiro"
            autoFocus
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Telefone</span>
          <input
            value={telefone}
            onChange={(e) => setTelefone(formatTelefoneBR(e.target.value))}
            inputMode="numeric"
            maxLength={16}
            placeholder="(11) 99999-9999"
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>
        <button
          type="submit"
          disabled={addCliente.isPending}
          className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] active:scale-[0.98] transition-transform disabled:opacity-60"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Check size={18} /> {addCliente.isPending ? "Salvando..." : "Salvar cliente"}
        </button>
      </form>
    </ModalShell>
  );
}
