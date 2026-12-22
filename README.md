# Trip+ (demo)

App de gestão financeira para motoristas particulares: viagens, créditos adiantados, despesas e lucro líquido, com saldo por cliente.

**[Abrir a demo ao vivo](https://trip-plus.pages.dev)**

**Este repositório é uma demonstração.** Os dados são fictícios e ficam só na memória da aba: recarregar a página volta tudo ao início. O Trip+ real está no ar, em repositório privado, com login e banco Supabase.

| Painel | Faturamento | Cliente | Financeiro |
| --- | --- | --- | --- |
| ![Painel](docs/painel.png) | ![Faturamento](docs/faturamento.png) | ![Cliente](docs/cliente.png) | ![Financeiro](docs/financeiro.png) |

## O que dá para testar

- Cadastrar, editar e excluir clientes, viagens, créditos e despesas
- Ver o saldo de cada cliente mudar a cada viagem ou crédito
- Trocar o período (mês ou ano) e manter a escolha entre as telas
- Voltar aos dados iniciais em **Menu → Reiniciar demo**

## Regras de cálculo

- **Saldo do cliente:** créditos menos viagens. Negativo é pendente; positivo é crédito ativo.
- **Faturamento:** soma das viagens do período, pagas ou não.
- **Lucro líquido:** faturamento menos despesas do período.

## Demo e app real

| | Demo | App real |
| --- | --- | --- |
| Dados | Memória da aba | Supabase (Postgres) |
| Acesso | Sem login | Login por convite, com RLS em todas as tabelas |
| Entrega | Site estático | TanStack Start no Cloudflare Workers |

As telas e as regras são as mesmas. Muda a camada `services` de cada domínio, que aqui usa [`src/demo/banco.ts`](src/demo/banco.ts) no lugar do Supabase.

## Tecnologias

React 19, TypeScript, Vite, TanStack Router e Query, Tailwind CSS 4, Recharts.

## Estrutura

```text
src/
├── components/   cabeçalho, navegação e modais
├── demo/         banco em memória e dados fictícios
├── features/     um módulo por domínio (components, hooks, services)
│   ├── clients/
│   ├── dashboard/
│   ├── expenses/
│   ├── rides/
│   └── shared/
└── routes/       telas
```

## Como rodar

```bash
npm install
npm run dev
```

## Licença

Código aberto para leitura. Todos os direitos reservados © 2026 Samara Burle: uso, cópia ou distribuição dependem de autorização.
