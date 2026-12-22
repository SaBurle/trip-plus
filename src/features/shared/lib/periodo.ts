export const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export type Periodo = { modo: "mes"; year: number; month: number } | { modo: "ano"; year: number };

export function periodoAtual(): Periodo {
  const d = new Date();
  return { modo: "mes", year: d.getFullYear(), month: d.getMonth() + 1 };
}

export function periodoLabel(p: Periodo): string {
  return p.modo === "ano" ? `Ano ${p.year}` : `${MESES[p.month - 1]} ${p.year}`;
}

export function periodoPrev(p: Periodo): Periodo {
  if (p.modo === "ano") return { modo: "ano", year: p.year - 1 };
  if (p.month === 1) return { modo: "mes", year: p.year - 1, month: 12 };
  return { modo: "mes", year: p.year, month: p.month - 1 };
}

export function periodoNext(p: Periodo): Periodo {
  if (p.modo === "ano") return { modo: "ano", year: p.year + 1 };
  if (p.month === 12) return { modo: "mes", year: p.year + 1, month: 1 };
  return { modo: "mes", year: p.year, month: p.month + 1 };
}

export function periodoToggle(p: Periodo): Periodo {
  if (p.modo === "ano") {
    const hoje = new Date();
    const month = p.year === hoje.getFullYear() ? hoje.getMonth() + 1 : 1;
    return { modo: "mes", year: p.year, month };
  }
  return { modo: "ano", year: p.year };
}

export function matchPeriodo(data: string, p: Periodo): boolean {
  if (p.modo === "ano") return data.slice(0, 4) === String(p.year);
  return data.slice(0, 7) === `${p.year}-${String(p.month).padStart(2, "0")}`;
}
