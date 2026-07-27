# DEVLOG.md — Histórico de Evolução do Projeto Órbita

## Resumo das Fases Concluídas

### Fase 1 — Fundação & Interface Base (Missões 001 a 012)
* Configuração do ambiente com Vite, React e ESLint.
* Criação do sistema global de design tokens, cores e tipografia (`index.css`).
* Implementação do layout principal (`AppLayout`), da barra de navegação inferior reutilizável (`Navbar`) e do sistema de rotas com React Router (`AppRouter`).
* Criação da biblioteca global de componentes visuais (`Card`, `Button`, `Badge`, `Avatar`, `Progress`, `Section`, `Icon`).

### Fase 2 — Dashboard / Home (Missões 013 a 020)
* Desenvolvimento do Header dinâmico e reorganização da Home em duas grandes áreas: `home-dashboard` e `home-modules`.
* Criação dos widgets de interação pessoal e visão geral: `TodayMood`, `QuickSummary`, `DailyQuote`, `QuickActions` e `Widgets`.
* Remodelação dos cards principais de acesso aos módulos no componente `Modules`.

### Fase 3 — Sistema Financeiro (Missões 021 a 034)
* Implementação do cadastro completo de entradas e saídas com cálculo automático de saldo e receitas/despesas mensais.
* Criação de histórico dinâmico de movimentações com suporte a edição e exclusão seguras via `Modal` reutilizável.
* Desenvolvimento de filtros avançados por tipo (Entradas/Saídas) e por chips de categoria.
* Construção de painel de estatísticas, gráfico de gastos (`GastosChart`) e orçamento por categoria (`CategoryBudget`).

### Fase 4 — Memórias / Experiências (Missões 035 a 045)
* Criação da biblioteca pessoal de registros dividida em tipos (Momento, Lugar, Comida, Música).
* Implementação de formulário de cadastro com suporte a fotos locais, sentimentos e sistema de notas detalhadas por estrelas.
* Adição de filtros inteligentes, busca textual em tempo real, marcação de favoritos e modais de detalhes e edição.

---

## Próximo Passo — Fase 5: Planejamento (Missões 046 a 053)
* **Objetivo:** Iniciar a construção estrutural do módulo de Planejamento da aplicação.
* **Foco imediato:** Desenvolver a lógica de objetivos, agenda, hábitos e foco diário dentro da pasta `src/pages/Planejamento/`.