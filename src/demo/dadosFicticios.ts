import { iniciais } from "@/features/shared/lib/format";
import type { Cliente, Despesa, Transacao, Viagem } from "@/features/shared/types";

export type Banco = {
  clientes: Cliente[];
  viagens: Viagem[];
  transacoes: Transacao[];
  despesas: Despesa[];
};

/** Data local em aaaa-mm-dd, contada a partir de hoje. */
function diasAtras(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// Pessoas, telefones e valores inventados.
const CLIENTES = [
  { id: "c1", nome: "Marina Exemplo", telefone: "(00) 90000-0001" },
  { id: "c2", nome: "Otávio Modelo", telefone: "(00) 90000-0002" },
  { id: "c3", nome: "Lia Amostra", telefone: "(00) 90000-0003" },
  { id: "c4", nome: "Rui Fictício", telefone: "(00) 90000-0004" },
];

type Movimento =
  | { tipo: "credito"; cliente: string; dias: number; valor: number; descricao: string }
  | { tipo: "viagem"; cliente: string; dias: number; valor: number; cidade: string };

// Do mais antigo para o mais recente: o saldo é montado nesta ordem.
const MOVIMENTOS: Movimento[] = [
  { tipo: "credito", cliente: "c1", dias: 62, valor: 500, descricao: "Pix recebido" },
  { tipo: "viagem", cliente: "c1", dias: 58, valor: 180, cidade: "Aeroporto" },
  { tipo: "viagem", cliente: "c2", dias: 41, valor: 240, cidade: "Centro" },
  { tipo: "credito", cliente: "c2", dias: 38, valor: 240, descricao: "Pix recebido" },
  { tipo: "viagem", cliente: "c3", dias: 33, valor: 95, cidade: "Rodoviária" },
  { tipo: "credito", cliente: "c4", dias: 9, valor: 300, descricao: "Pacote adiantado" },
  { tipo: "viagem", cliente: "c4", dias: 6, valor: 120, cidade: "Shopping" },
  { tipo: "viagem", cliente: "c3", dias: 3, valor: 160, cidade: "Aeroporto" },
  { tipo: "viagem", cliente: "c1", dias: 1, valor: 130, cidade: "Hospital" },
  { tipo: "viagem", cliente: "c2", dias: 0, valor: 210, cidade: "Aeroporto" },
  { tipo: "credito", cliente: "c3", dias: 0, valor: 100, descricao: "Pix recebido" },
];

const DESPESAS = [
  { dias: 45, valor: 180, descricao: "Combustível" },
  { dias: 30, valor: 90, descricao: "Lavagem" },
  { dias: 4, valor: 150, descricao: "Combustível" },
  { dias: 0, valor: 32, descricao: "Pedágio" },
];

/** Monta o banco inicial com as mesmas regras de saldo e status usadas pelo app. */
export function criarBanco(): Banco {
  const clientes: Cliente[] = CLIENTES.map((c) => ({ ...c, saldo: 0, avatar: iniciais(c.nome) }));
  const viagens: Viagem[] = [];
  const transacoes: Transacao[] = [];

  MOVIMENTOS.forEach((m, i) => {
    const cliente = clientes.find((c) => c.id === m.cliente)!;
    const data = diasAtras(m.dias);
    if (m.tipo === "credito") {
      transacoes.push({
        id: `t${i}`,
        cliente_id: m.cliente,
        tipo: "credito",
        valor: m.valor,
        data,
        descricao: m.descricao,
        viagem_id: null,
      });
      cliente.saldo += m.valor;
      return;
    }
    viagens.push({
      id: `v${i}`,
      cliente_id: m.cliente,
      cidade: m.cidade,
      valor: m.valor,
      data,
      observacao: null,
      status: cliente.saldo >= m.valor ? "credito" : "pendente",
    });
    transacoes.push({
      id: `t${i}`,
      cliente_id: m.cliente,
      tipo: "viagem",
      valor: -m.valor,
      data,
      descricao: m.cidade,
      viagem_id: `v${i}`,
    });
    cliente.saldo -= m.valor;
  });

  const despesas = DESPESAS.map((d, i) => ({
    id: `d${i}`,
    descricao: d.descricao,
    valor: d.valor,
    data: diasAtras(d.dias),
  }));

  return { clientes, viagens, transacoes, despesas };
}
