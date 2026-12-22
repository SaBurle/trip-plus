import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  periodoLabel,
  periodoNext,
  periodoPrev,
  periodoToggle,
  type Periodo,
} from "@/features/shared/lib/periodo";

type Props = {
  periodo: Periodo;
  onChange: (p: Periodo) => void;
};

export function SeletorPeriodo({ periodo, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-card p-2">
      <button
        type="button"
        onClick={() => onChange(periodoPrev(periodo))}
        className="grid h-9 w-9 place-items-center rounded-xl bg-muted text-muted-foreground active:scale-95 transition-transform"
        aria-label="Período anterior"
      >
        <ChevronLeft size={18} />
      </button>
      <div className="flex-1 text-center">
        <p className="text-sm font-semibold">{periodoLabel(periodo)}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(periodoNext(periodo))}
        className="grid h-9 w-9 place-items-center rounded-xl bg-muted text-muted-foreground active:scale-95 transition-transform"
        aria-label="Próximo período"
      >
        <ChevronRight size={18} />
      </button>
      <button
        type="button"
        onClick={() => onChange(periodoToggle(periodo))}
        className="ml-1 rounded-xl bg-primary/15 px-3 py-2 text-xs font-semibold text-primary active:scale-95 transition-transform"
      >
        {periodo.modo === "ano" ? "Mês" : "Ano"}
      </button>
    </div>
  );
}
