import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Admin
import Admin from "./Admin";

// Student Portal
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ExamInstructions from "./pages/ExamInstructions";
import ExamPage from "./pages/ExamPage";

// Other pages
import Questions from "./pages/Questions";
import AddQuestion from "./pages/AddQuestion";
import QuestionManagement from "./pages/QuestionManagement";
import ExamManagement from "./pages/ExamManagement";
import CreateExam from "./pages/CreateExam";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================================
            STUDENT PORTAL
        ========================================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/exam-instructions"
          element={<ExamInstructions />}
        />

        <Route
          path="/exam"
          element={<ExamPage />}
        />


        {/* =========================================
            ADMIN PORTAL
        ========================================= */}

        <Route
          path="/admin/*"
          element={<Admin />}
        />


        {/* =========================================
            QUESTION MANAGEMENT
        ========================================= */}

        <Route
          path="/questions"
          element={<Questions />}
        />

        <Route
          path="/add-question"
          element={<AddQuestion />}
        />

        <Route
          path="/question-management"
          element={<QuestionManagement />}
        />


        {/* =========================================
            EXAM MANAGEMENT
        ========================================= */}

        <Route
          path="/exam-management"
          element={<ExamManagement />}
        />

        <Route
          path="/create-exam"
          element={<CreateExam />}
        />


        {/* =========================================
            DEFAULT ROUTE
        ========================================= */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;