import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import Toast from "@/components/Toast";
import MysteryBoxModal from "@/components/MysteryBoxModal";
import SettingsModal from "@/components/SettingsModal";
import TodayPage from "@/pages/TodayPage";
import MallPage from "@/pages/MallPage";
import LedgerPage from "@/pages/LedgerPage";
import StatsPage from "@/pages/StatsPage";
import { usePiggyStore } from "@/store/usePiggyStore";

export default function App() {
  const init = usePiggyStore((s) => s.init);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <Router>
      <Layout onOpenSettings={() => setSettingsOpen(true)}>
        <Routes>
          <Route path="/" element={<TodayPage />} />
          <Route path="/mall" element={<MallPage />} />
          <Route path="/ledger" element={<LedgerPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>

      <Toast />
      <MysteryBoxModal />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </Router>
  );
}
