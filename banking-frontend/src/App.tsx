
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Beneficiaries from "./pages/Beneficiaries";
import Transfers from "./pages/Transfers";
import Chatbot from "./pages/Chatbot";

function App() {
  return (
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar />

          <main className="main-area">
            <Navbar />

            <div className="page-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/beneficiaries" element={<Beneficiaries />} />
                <Route path="/transfers" element={<Transfers />} />
                <Route path="/chatbot" element={<Chatbot />} />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
  );
}

export default App;
