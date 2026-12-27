import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage/HomePage";
import TeachersPage from "./pages/TeachersPage/TeacherPage";

function App() {

  return (
      <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/teachers" element={<TeachersPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

    );  
}

export default App;
