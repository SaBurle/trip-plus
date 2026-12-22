export type Cliente = {
  id: string;
  nome: string;
  telefone: string;
  saldo: number;
  avatar: string;
};

export type Viagem = {
  id: string;
  cliente_id: string;
  cidade: string;
  valor: number;
  data: string;
  observacao: string | null;
  status: "paga" | "pendente" | "credito";
};

export type Transacao = {
  id: string;
  cliente_id: string;
  tipo: "credito" | "viagem" | "pagamento";
  valor: number;
  data: string;
  descricao: string;
  viagem_id: string | null;
};

export type Despesa = {
  id: string;
  descricao: string;
  valor: number;
  data: string;
};
