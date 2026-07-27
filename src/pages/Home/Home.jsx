import "./Home.css";

import Header from "./components/Header/Header";
import QuickActions from "./components/QuickActions/QuickActions";
import DailyQuote from "./components/DailyQuote/DailyQuote";
import QuickSummary from "./components/QuickSummary/QuickSummary";
import Widgets from "./components/Widgets/Widgets";

function Home() {
  return (
    <main className="home">
      {/* 1. Cabeçalho */}
      <Header />

      {/* 2. Atalhos Rápidos (Acesso imediato aos 4 pilares) */}
      <QuickActions />

      {/* 3. Frase Inspiradora (Divisor visual) */}
      <DailyQuote />

      {/* 4. Resumo Rápido dos Módulos */}
      <QuickSummary />

      {/* 5. Widgets Interativos */}
      <Widgets />
    </main>
  );
}

export default Home;