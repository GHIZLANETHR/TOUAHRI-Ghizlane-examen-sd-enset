
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Beneficiaries from "./pages/Beneficiaries";
import Transfers from "./pages/Transfers";
import Chatbot from "./pages/Chatbot";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function Layout() {
  return (
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <div className="min-w-0 flex-1">
          <Navbar />

          <main className="p-6">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/beneficiaries" element={<Beneficiaries />} />
              <Route path="/transfers" element={<Transfers />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </main>
        </div>
      </div>
  );
}

export default function App() {
  return (
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
  );
}
