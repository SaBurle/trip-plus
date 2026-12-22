import { alterar, banco, novoId } from "@/demo/banco";
import { iniciais } from "@/features/shared/lib/format";
import type { Cliente } from "@/features/shared/types";

export async function fetchClientes(): Promise<Cliente[]> {
  return [...banco.clientes].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

export async function insertCliente(input: { nome: string; telefone: string }) {
  const nome = input.nome.trim();
  banco.clientes = [
    ...banco.clientes,
    { id: novoId(), nome, telefone: input.telefone.trim(), avatar: iniciais(nome), saldo: 0 },
  ];
}

export async function updateClienteRecord(input: { id: string; nome: string; telefone: string }) {
  const nome = input.nome.trim();
  banco.clientes = alterar(banco.clientes, input.id, {
    nome,
    telefone: input.telefone.trim(),
    avatar: iniciais(nome),
  });
}

/** Remove o cliente com as viagens e transações dele (no banco real: ON DELETE CASCADE). */
export async function deleteClienteRecord(id: string) {
  banco.clientes = banco.clientes.filter((c) => c.id !== id);
  banco.viagens = banco.viagens.filter((v) => v.cliente_id !== id);
  banco.transacoes = banco.transacoes.filter((t) => t.cliente_id !== id);
}

export async function fetchClienteSaldo(clienteId: string) {
  const cliente = banco.clientes.find((c) => c.id === clienteId);
  if (!cliente) throw new Error("Cliente não encontrado");
  return cliente.saldo;
}

export async function updateClienteSaldo(clienteId: string, saldo: number) {
  banco.clientes = alterar(banco.clientes, clienteId, { saldo });
}

export async function recalcSaldo(clienteId: string) {
  const saldo = banco.transacoes
    .filter((t) => t.cliente_id === clienteId)
    .reduce((a, t) => a + t.valor, 0);
  await updateClienteSaldo(clienteId, saldo);
}
