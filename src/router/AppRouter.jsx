import { Routes, Route } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";

import Home from "../pages/Home/Home";
import Financeiro from "../pages/Financeiro/Financeiro";
import Memorias from "../pages/Memorias/Memorias";
import Planejamento from "../pages/Planejamento/Planejamento";
import Perfil from "../pages/Perfil/Perfil";

function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppLayout>
            <Home />
          </AppLayout>
        }
      />

      <Route
        path="/financeiro"
        element={
          <AppLayout>
            <Financeiro />
          </AppLayout>
        }
      />

      <Route
        path="/memorias"
        element={
          <AppLayout>
            <Memorias />
          </AppLayout>
        }
      />

      <Route
        path="/planejamento"
        element={
          <AppLayout>
            <Planejamento />
          </AppLayout>
        }
      />

      <Route
        path="/perfil"
        element={
          <AppLayout>
            <Perfil />
          </AppLayout>
        }
      />
    </Routes>
  );
}

export default AppRouter;