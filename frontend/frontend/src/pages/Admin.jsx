import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  ShieldCheck,
  Clock,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./AdminDashboard.css";

function Admin() {
  const navigate = useNavigate();

  // Get created exams from localStorage
  const storedExams =
    JSON.parse(localStorage.getItem("exams")) || [];

  // Default exams
  const defaultExams = [
    {
      id: "dsa-2026",
      title: "Data Structures & Algorithms",
      code: "DSA-2026",
      students: 85,
      duration: 60,
      status: "Active",
    },
    {
      id: "os-2026",
      title: "Operating Systems",
      code: "OS-2026",
      students: 72,
      duration: 45,
      status: "Upcoming",
    },
    {
      id: "cn-2026",
      title: "Computer Networks",
      code: "CN-2026",
      students: 91,
      duration: 60,
      status: "Completed",
    },
  ];

  // Show default exams + newly created exams
  const exams = [...defaultExams, ...storedExams];

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Create new examination
  const handleCreateExam = () => {
    navigate("/admin/create-exam");
  };

  // Open exam management
  const handleManageExam = (exam) => {
    navigate(`/admin/exam/${exam.id}`);
  };

  // Count active exams
  const activeExams = exams.filter(
    (exam) => exam.status === "Active"
  ).length;

  return (
    <div className="admin-page">

      {/* ================= SIDEBAR ================= */}

      <aside className="admin-sidebar">

        <div className="admin-logo">

          <div className="admin-logo-icon">
            <ShieldCheck size={26} />
          </div>

          <div>
            <h2>ExamEngine</h2>
            <span>Admin Portal</span>
          </div>

        </div>


        <nav className="admin-nav">

          {/* Dashboard */}

          <button
            className="nav-item active"
            onClick={() => navigate("/admin")}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>


          {/* Examinations */}

          <button
            className="nav-item"
            onClick={() => navigate("/admin")}
          >
            <FileText size={20} />
            Examinations
          </button>


          {/* Questions */}

          <button
            className="nav-item"
            onClick={() => navigate("/admin/questions")}
          >
            <FileText size={20} />
            Questions
          </button>


          {/* Students */}

          <button className="nav-item">
            <Users size={20} />
            Students
          </button>


          {/* Results */}

          <button className="nav-item">
            <BarChart3 size={20} />
            Results
          </button>


          {/* Settings */}

          <button className="nav-item">
            <Settings size={20} />
            Settings
          </button>

        </nav>


        {/* Logout */}

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>


      {/* ================= MAIN CONTENT ================= */}

      <main className="admin-main">

        {/* ================= HEADER ================= */}

        <header className="admin-header">

          <div>

            <h1>
              Admin Dashboard
            </h1>

            <p>
              Manage examinations, students and evaluation.
            </p>

          </div>


          <div className="admin-profile">

            <div className="profile-icon">
              A
            </div>

            <div>

              <strong>
                Administrator
              </strong>

              <span>
                admin@example.com
              </span>

            </div>

          </div>

        </header>


        {/* ================= STATISTICS ================= */}

        <section className="stats-grid">

          {/* Total Exams */}

          <div className="stat-card">

            <div className="stat-icon blue">
              <FileText size={24} />
            </div>

            <div>

              <span>
                Total Exams
              </span>

              <h2>
                {exams.length}
              </h2>

            </div>

          </div>


          {/* Registered Students */}

          <div className="stat-card">

            <div className="stat-icon green">
              <Users size={24} />
            </div>

            <div>

              <span>
                Registered Students
              </span>

              <h2>
                248
              </h2>

            </div>

          </div>


          {/* Completed Exams */}

          <div className="stat-card">

            <div className="stat-icon purple">
              <BarChart3 size={24} />
            </div>

            <div>

              <span>
                Completed Exams
              </span>

              <h2>
                186
              </h2>

            </div>

          </div>


          {/* Active Exams */}

          <div className="stat-card">

            <div className="stat-icon orange">
              <Clock size={24} />
            </div>

            <div>

              <span>
                Active Exams
              </span>

              <h2>
                {activeExams}
              </h2>

            </div>

          </div>

        </section>


        {/* ================= EXAMINATIONS ================= */}

        <section className="exam-section">

          {/* Section Header */}

          <div className="section-header">

            <div>

              <h2>
                Examinations
              </h2>

              <p>
                Create and manage online examinations.
              </p>

            </div>


            <button
              className="create-exam-button"
              onClick={handleCreateExam}
            >

              <Plus size={19} />

              Create Examination

            </button>

          </div>


          {/* ================= EXAM TABLE ================= */}

          <div className="exam-table">

            {/* Table Header */}

            <div className="table-header">

              <span>
                Examination
              </span>

              <span>
                Students
              </span>

              <span>
                Duration
              </span>

              <span>
                Status
              </span>

              <span>
                Action
              </span>

            </div>


            {/* Exam Rows */}

            {exams.map((exam) => (

              <div
                className="table-row"
                key={exam.id}
              >

                {/* Exam Name */}

                <div>

                  <strong>
                    {exam.title}
                  </strong>

                  <small>
                    {exam.code}
                  </small>

                </div>


                {/* Students */}

                <span>
                  {exam.students ?? 0}
                </span>


                {/* Duration */}

                <span>
                  {exam.duration} min
                </span>


                {/* Status */}

                <span
                  className={`status ${
                    exam.status === "Active"
                      ? "active-status"
                      : exam.status === "Completed"
                      ? "completed-status"
                      : "upcoming-status"
                  }`}
                >
                  {exam.status || "Upcoming"}
                </span>


                {/* ================= MANAGE BUTTON ================= */}

                <button
                  className="view-button"
                  onClick={() => handleManageExam(exam)}
                >

                  {exam.status === "Completed"
                    ? "Results"
                    : "Manage"}

                </button>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Admin;