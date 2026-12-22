import type { ReactNode } from "react";

const TONS = {
  primary: "bg-primary/15 text-primary",
  warning: "bg-warning/15 text-warning",
  success: "bg-success/15 text-success",
} as const;

type Props = {
  icone: ReactNode;
  tom?: keyof typeof TONS;
  rotulo: string;
  valor: string;
  valorClassName?: string;
};

/** Cartão de resumo do topo das telas Faturamento, Despesas e Lucro líquido. */
export function CartaoResumo({
  icone,
  tom = "primary",
  rotulo,
  valor,
  valorClassName = "",
}: Props) {
  return (
    <div className="mt-3 flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${TONS[tom]}`}>{icone}</div>
      <div>
        <p className="text-xs text-muted-foreground">{rotulo}</p>
        <p className={`text-lg font-semibold ${valorClassName}`}>{valor}</p>
      </div>
    </div>
  );
}

/** Título de seção, com ação opcional à direita (ex.: botão Registrar). */
export function TituloSecao({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-semibold">{children}</h2>
      {acao}
    </div>
  );
}
