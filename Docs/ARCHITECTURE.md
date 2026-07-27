# ARCHITECTURE.md — Projeto Órbita

## Visão Geral do Projeto
Órbita é um aplicativo de "segundo cérebro" pessoal desenvolvido para centralizar finanças, memórias, planejamento e perfil do usuário.

## Stack Tecnológica
* **Framework:** React (com Vite)
* **Linguagem:** JavaScript
* **Estilização:** CSS Global (`index.css`) + CSS Modules/Scoped por componente
* **Navegação:** React Router (`react-router-dom`)
* **Ícones:** `lucide-react` (centralizados no componente global `Icon`)

## Status Atual
* **Fase Atual:** Transição para a **Fase 5 — Planejamento**
* **Fases Concluídas:** 
  1. Fundação da Interface & Layout Base (Vite, React, AppLayout, Navbar, Router).
  2. Dashboard & Componentes da Home (`Header`, `TodayMood`, `QuickSummary`, `DailyQuote`, `QuickActions`, `Widgets`, `Modules`).
  3. Sistema Financeiro Completo (Movimentações, saldo automático, categorias, gráficos, filtros, edição/exclusão via modais e orçamento por categoria).
  4. Módulo Memórias / Experiências (Biblioteca pessoal, filtragem por tipo, notas com estrelas, favoritos, busca e CRUD completo via modais).

## Estrutura de Diretórios Atual
src/
├── assets/
├── components/          # Biblioteca visual global (Avatar, Badge, Button, Card, Icon, Modal, Navbar, Progress, Section)
├── layouts/             # AppLayout (Navbar fixa e container global)
├── pages/
│   ├── Home/            # Dashboard e componentes organizacionais
│   ├── Financeiro/      # Módulo financeiro e subcomponentes de estatísticas/gráficos
│   ├── Memorias/        # Biblioteca de experiências, formulários e cards
│   ├── Planejamento/    # Estrutura base da Fase 5
│   └── Perfil/          # Dados e preferências do usuário
├── router/              # AppRouter.jsx (Centralização de rotas)
├── App.jsx
├── index.css            # Design tokens e variáveis globais
└── main.jsx

## Estrutura completa

src/
├── assets/
├── components/
│   ├── Avatar/
│   ├── Badge/
│   ├── Button/
│   ├── Card/
│   ├── Icon/
│   ├── Modal/
│   ├── Navbar/
│   ├── Progress/
│   └── Section/
├── layouts/
│   └── AppLayout/
├── pages/
│   ├── Financeiro/
│   │   ├── components/
│   │   │   ├── CategoryBudget/
│   │   │   ├── EstatisticasFinanceiras/
│   │   │   └── GastosChart/
│   │   ├── Financeiro.jsx
│   │   └── Financeiro.css
│   ├── Home/
│   │   └── components/ ...
│   ├── Memorias/
│   │   ├── components/
│   │   │   ├── MemoryCard/
│   │   │   ├── MemoryForm/
│   │   │   └── MemoryDetails/
│   │   ├── Memorias.jsx
│   │   └── Memorias.css
│   ├── Perfil/
│   │   ├── Perfil.jsx
│   │   └── Perfil.css
│   └── Planejamento/
│       ├── Planejamento.jsx
│       └── Planejamento.css
├── router/
│   └── AppRouter.jsx
├── App.jsx
├── index.css
└── main.jsx