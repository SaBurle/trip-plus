import type { ReactNode } from "react";
import { agruparPorData } from "@/features/shared/lib/agruparData";

/** Visual único das linhas de lista do app (padrão da lista de Faturamento). */
export const linhaClasse = "flex items-center gap-3 rounded-2xl border border-border bg-card p-3";

type LinhaProps = {
  avatar: ReactNode;
  avatarClassName?: string;
  titulo: string;
  subtitulo?: string;
  valor: string;
  valorClassName?: string;
  detalhe?: ReactNode;
  acoes?: ReactNode;
};

export function LinhaLista({
  avatar,
  avatarClassName = "bg-primary/15 text-primary",
  titulo,
  subtitulo,
  valor,
  valorClassName = "",
  detalhe,
  acoes,
}: LinhaProps) {
  return (
    <>
      <div
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-semibold ${avatarClassName}`}
      >
        {avatar}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{titulo}</p>
        {subtitulo && <p className="truncate text-xs text-muted-foreground">{subtitulo}</p>}
      </div>
      <div className="text-right">
        <p className={`text-sm font-semibold ${valorClassName}`}>{valor}</p>
        {detalhe}
      </div>
      {acoes}
    </>
  );
}

type ListaProps<T extends { data: string }> = {
  itens: T[];
  renderItem: (item: T) => ReactNode;
};

/** Itens agrupados por data (Hoje, Ontem, dd/mm/aaaa), mais recentes primeiro. */
export function ListaPorData<T extends { data: string }>({ itens, renderItem }: ListaProps<T>) {
  return (
    <div className="space-y-5">
      {Object.entries(agruparPorData(itens)).map(([cabecalho, grupo]) => (
        <div key={cabecalho}>
          <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {cabecalho}
          </h3>
          <ul className="space-y-2">{grupo.map(renderItem)}</ul>
        </div>
      ))}
    </div>
  );
}
