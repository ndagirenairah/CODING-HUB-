import { HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { GameProvider } from "./context/GameContext";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { Worlds } from "./pages/Worlds";
import { WorldDetail } from "./pages/WorldDetail";
import { Mission } from "./pages/Mission";
import { Arena } from "./pages/Arena";
import { Leaderboard } from "./pages/Leaderboard";
import { Profile } from "./pages/Profile";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <GameProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/worlds" element={<Worlds />} />
            <Route path="/world/:worldId" element={<WorldDetail />} />
            <Route path="/mission/:missionId" element={<Mission />} />
            <Route path="/arena" element={<Arena />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </GameProvider>
  );
}
