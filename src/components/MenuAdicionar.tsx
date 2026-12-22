import { Car, TrendingDown, UserPlus, Wallet } from "lucide-react";
import { ModalShell } from "./ModalShell";

export type OpcaoAdicionar = "viagem" | "credito" | "cliente" | "despesa";

type Props = {
  open: boolean;
  onClose: () => void;
  onSelecionar: (opcao: OpcaoAdicionar) => void;
};

const OPCOES: { id: OpcaoAdicionar; icon: React.ReactNode; titulo: string; desc: string }[] = [
  { id: "viagem", icon: <Car size={20} />, titulo: "Nova viagem", desc: "Registrar uma corrida" },
  { id: "credito", icon: <Wallet size={20} />, titulo: "Crédito / Pix", desc: "Receber pagamento" },
  {
    id: "cliente",
    icon: <UserPlus size={20} />,
    titulo: "Novo cliente",
    desc: "Cadastrar cliente",
  },
  {
    id: "despesa",
    icon: <TrendingDown size={20} />,
    titulo: "Nova despesa",
    desc: "Registrar gasto",
  },
];

export function MenuAdicionar({ open, onClose, onSelecionar }: Props) {
  function escolher(op: OpcaoAdicionar) {
    onSelecionar(op);
  }

  return (
    <ModalShell open={open} onClose={onClose} titulo="Adicionar">
      <ul className="space-y-1.5">
        {OPCOES.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              onClick={() => escolher(o.id)}
              className="flex w-full items-center gap-3 rounded-2xl border border-border bg-background p-3.5 text-left transition-colors active:bg-secondary"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                {o.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{o.titulo}</span>
                <span className="block text-xs text-muted-foreground">{o.desc}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </ModalShell>
  );
}
