export function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^|\s|['-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}

export function formatTelefoneBR(input: string): string {
  const d = input.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length < 3) return `(${d}`;
  const ddd = d.slice(0, 2);
  const rest = d.slice(2);
  if (rest.length === 0) return `(${ddd}) `;
  // 9 dígitos: XXXXX-XXXX; 8 dígitos: XXXX-XXXX
  if (d.length <= 10) {
    const p1 = rest.slice(0, 4);
    const p2 = rest.slice(4, 8);
    return p2 ? `(${ddd}) ${p1}-${p2}` : `(${ddd}) ${p1}`;
  }
  const p1 = rest.slice(0, 5);
  const p2 = rest.slice(5, 9);
  return p2 ? `(${ddd}) ${p1}-${p2}` : `(${ddd}) ${p1}`;
}

/** Data local (YYYY-MM-DD) sem conversão UTC. */
export function todayLocalISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Formata "YYYY-MM-DD" como dd/mm/aaaa sem sofrer shift de timezone. */
export function formatDateBR(dateStr: string): string {
  const [y, m, d] = dateStr.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}

/** Converte "YYYY-MM-DD" em Date local (00:00 no fuso local). */
export function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.slice(0, 10).split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export const formatBRL = (v: number) =>
  Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function iniciais(nome: string) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}
