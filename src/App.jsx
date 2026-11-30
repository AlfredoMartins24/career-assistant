import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";

import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import AnalyzeResumePage from "./Pages/AnalyzeResumePage";
import HistoryPage from "./Pages/HistoryPage";
import HistoryDetailsPage from "./Pages/HistoryDetailsPage";

import ProtectedRoute from "./Routes/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/analyze" element={<ProtectedRoute><AnalyzeResumePage /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
          <Route path="/history/:id" element={<ProtectedRoute><HistoryDetailsPage /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}

export default App;