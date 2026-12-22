export function cabecalhoData(dateStr: string) {
  const data = new Date(dateStr + "T00:00:00");
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const ontem = new Date(hoje);
  ontem.setDate(ontem.getDate() - 1);
  if (data.getTime() === hoje.getTime()) return "Hoje";
  if (data.getTime() === ontem.getTime()) return "Ontem";
  return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function agruparPorData<T extends { data: string }>(itens: T[]) {
  const ordenados = [...itens].sort((a, b) => b.data.localeCompare(a.data));
  const grupos: Record<string, T[]> = {};
  for (const item of ordenados) {
    const chave = cabecalhoData(item.data);
    (grupos[chave] ??= []).push(item);
  }
  return grupos;
}
