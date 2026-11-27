import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";

import HomePage from "./Pages/HomePage";
import RegisterPage from "./Pages/RegisterPage";
import LoginPage from "./Pages/LoginPage";
import AnalyzeResumePage from "./Pages/AnalyzeResumePage";
import HistoryPage from "./Pages/HistoryPage";
import HistoryDetailsPage from "./Pages/HistoryDetailsPage";

function App() {
  return (
    <>
      <Navbar />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/analyze" element={<AnalyzeResumePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/history/:id" element={<HistoryDetailsPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;