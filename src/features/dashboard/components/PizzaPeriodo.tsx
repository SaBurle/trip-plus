import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Wallet, TrendingUp } from "lucide-react";
import { formatBRL } from "@/features/shared/lib/format";

/**
 * Fatia do gráfico de pizza.
 *
 * Para adicionar uma nova categoria no futuro (ex: subdividir "Faturamento"
 * em "Uber" e "Outras fontes"), basta incluir um novo item nesta lista de
 * origem dos dados — a lógica do gráfico permanece inalterada.
 */
export type CategoriaFatia = {
  nome: string;
  valor: number;
  /** Cor da fatia (CSS color). */
  cor: string;
};

type PizzaPeriodoProps = {
  fatias: CategoriaFatia[];
  /** Lucro líquido do período — exibido como resumo, não como fatia. */
  lucroLiquido: number;
  /** Faturamento total do período — usado na aba "Faturamento". */
  faturamento: number;
  /** Despesas totais do período — usado na aba "Faturamento". */
  despesas: number;
};

type LabelProps = {
  cx: number;
  cy: number;
  midAngle: number;
  outerRadius: number;
  index: number;
};

type Aba = "lucro" | "faturamento";

export function PizzaPeriodo({ fatias, lucroLiquido, faturamento, despesas }: PizzaPeriodoProps) {
  const [aba, setAba] = useState<Aba>("lucro");

  // Aba "Faturamento": Despesas + Lucro líquido somam o faturamento do período.
  const fatiasFaturamento: CategoriaFatia[] = [
    {
      nome: "Lucro líquido",
      valor: Math.max(lucroLiquido, 0),
      cor: "var(--success)",
    },
    { nome: "Despesas", valor: despesas, cor: "var(--foreground)" },
  ];

  const fatiasAtivas = aba === "lucro" ? fatias : fatiasFaturamento;
  const total = fatiasAtivas.reduce((a, f) => a + f.valor, 0);
  const dados = fatiasAtivas.filter((f) => f.valor > 0);

  function renderLabel({ cx, cy, midAngle, outerRadius, index }: LabelProps) {
    const fatia = dados[index];
    if (!fatia) return null;
    const RAD = Math.PI / 180;
    const r = outerRadius + 18;
    const x = cx + r * Math.cos(-midAngle * RAD);
    const y = cy + r * Math.sin(-midAngle * RAD);
    const anchor = x >= cx ? "start" : "end";
    const pct = total > 0 ? (fatia.valor / total) * 100 : 0;
    return (
      <g>
        <text
          x={x}
          y={y - 6}
          textAnchor={anchor}
          fill="var(--muted-foreground)"
          fontSize={10}
          fontWeight={500}
        >
          {fatia.nome}
        </text>
        <text x={x} y={y + 8} textAnchor={anchor} fill={fatia.cor} fontSize={12} fontWeight={700}>
          {pct.toFixed(0)}% · {formatBRL(fatia.valor)}
        </text>
      </g>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="text-base font-semibold">
        {aba === "lucro" ? "Faturamento x Despesas" : "Despesas x Lucro líquido"}
      </h2>
      <p className="text-xs text-muted-foreground">Distribuição do período</p>

      <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-muted/40 p-1">
        {(
          [
            { id: "lucro", label: "Faturamento" },
            { id: "faturamento", label: "Lucro" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setAba(t.id)}
            aria-pressed={aba === t.id}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              aba === t.id ? "bg-primary/15 text-primary" : "text-muted-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {total <= 0 || dados.length === 0 ? (
        <div className="py-10 text-center text-xs text-muted-foreground">
          Sem movimentação no período
        </div>
      ) : (
        <>
          <div className="mt-3 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 10, right: 60, bottom: 10, left: 60 }}>
                <Pie
                  data={dados}
                  dataKey="valor"
                  nameKey="nome"
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={62}
                  paddingAngle={2}
                  stroke="var(--border)"
                  strokeWidth={1}
                  labelLine={false}
                  label={renderLabel}
                  isAnimationActive={false}
                >
                  {dados.map((f) => (
                    <Cell key={f.nome} fill={f.cor} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2">
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              {aba === "lucro" ? <Wallet size={14} /> : <TrendingUp size={14} />}
              {aba === "lucro" ? "Lucro líquido" : "Faturamento"}
            </span>
            <span
              className={`text-sm font-semibold ${
                aba === "lucro"
                  ? lucroLiquido < 0
                    ? "text-warning"
                    : "text-success"
                  : "text-primary"
              }`}
            >
              {formatBRL(aba === "lucro" ? lucroLiquido : faturamento)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
