import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import CheckerPage from './pages/CheckerPage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import BillDetailPage from './pages/BillDetailPage.jsx';
import ProtectedLayout from './components/ProtectedLayout.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route element={<ProtectedLayout />}>
        <Route index element={<CheckerPage />} />
        <Route path="bills" element={<HistoryPage />} />
        <Route path="bills/:id" element={<BillDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
