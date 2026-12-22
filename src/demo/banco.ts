import { criarBanco } from "./dadosFicticios";

/**
 * "Banco" da demo: só existe na memória da aba. Recarregar a página apaga tudo.
 * No app real, os services de cada domínio conversam com o Supabase.
 */
export const banco = criarBanco();

export function reiniciarBanco() {
  Object.assign(banco, criarBanco());
}

export const novoId = () => crypto.randomUUID();

/** Mais recentes primeiro; na mesma data, o último cadastrado vem antes. */
export function maisRecentes<T extends { data: string }>(itens: T[]): T[] {
  return [...itens].reverse().sort((a, b) => b.data.localeCompare(a.data));
}

/** Altera o item no lugar; falha como o banco real se o id não existir. */
export function alterar<T extends { id: string }>(
  itens: T[],
  id: string,
  mudanca: Partial<T>,
): T[] {
  if (!itens.some((i) => i.id === id)) throw new Error("Registro não encontrado");
  return itens.map((i) => (i.id === id ? { ...i, ...mudanca } : i));
}
