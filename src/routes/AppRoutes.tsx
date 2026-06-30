import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from '../pages/Home';
import ProgramDetail from '../pages/ProgramDetail';
import SuccessPage from '../pages/SuccessPage';
import Jadwal from '../pages/Jadwal';

// Helper component to scroll to top on route change
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/program/:id" element={<ProgramDetail />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/jadwal" element={<Jadwal />} />
        <Route path="*" element={<Home />} /> {/* Fallback route */}
      </Routes>
    </>
  );
}
