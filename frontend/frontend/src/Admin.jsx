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
  ArrowLeft,
  Search,
  ClipboardList,
  X
} from "lucide-react";

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Admin.css";

function Admin() {
  const navigate = useNavigate();
  const location = useLocation();

  /* =====================================================
     EXAMS
     ===================================================== */

  const defaultExams = [
    {
      id: "dsa-2026",
      title: "Data Structures & Algorithms",
      code: "DSA-2026",
      students: 85,
      duration: "60 min",
      status: "Active"
    },
    {
      id: "java-2026",
      title: "Java Programming",
      code: "JAVA-2026",
      students: 42,
      duration: "60 min",
      status: "Upcoming"
    },
    {
      id: "dbms-2026",
      title: "Database Management Systems",
      code: "DBMS-2026",
      students: 38,
      duration: "60 min",
      status: "Completed"
    }
  ];

  const getStoredExams = () => {
    try {
      const stored = localStorage.getItem("exams");

      if (!stored) {
        return defaultExams;
      }

      const parsed = JSON.parse(stored);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        return defaultExams;
      }

      return parsed.map((exam, index) => ({
        ...exam,

        id:
          exam.id ||
          String(
            exam.code ||
            exam.title ||
            `exam-${index}`
          )
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),

        title: exam.title || "Untitled Examination",
        code: exam.code || "EXAM",
        students: exam.students ?? 0,
        duration: exam.duration || "60 min",
        status: exam.status || "Upcoming"
      }));
    } catch (error) {
      console.error("Could not read exams:", error);
      return defaultExams;
    }
  };

  const [exams, setExams] = useState(getStoredExams);

  /* =====================================================
     UI STATE
     ===================================================== */

  const [activeSection, setActiveSection] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  /* =====================================================
     DETERMINE CURRENT EXAM
     ===================================================== */

const examPathMatch = location.pathname.match(
  /^\/admin\/exam\/([^/]+)$/
);

  const selectedExamId = examPathMatch
    ? decodeURIComponent(examPathMatch[1])
    : null;

  const selectedExam = selectedExamId
    ? exams.find(
        (exam) =>
          String(exam.id).toLowerCase() ===
          String(selectedExamId).toLowerCase()
      )
    : null;

  /* =====================================================
     SAVE EXAMS
     ===================================================== */

  useEffect(() => {
    localStorage.setItem("exams", JSON.stringify(exams));
  }, [exams]);

  /* =====================================================
     NAVIGATION
     ===================================================== */

  const handleSectionChange = (section) => {
    setActiveSection(section);

    if (section === "dashboard") {
      navigate("/admin");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      return;
    }

    if (section === "examinations") {
      navigate("/admin");

      setTimeout(() => {
        document
          .getElementById("examinations")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
      }, 100);

      return;
    }

    setTimeout(() => {
      document
        .getElementById(`${section}-section`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
    }, 100);
  };

  /* =====================================================
     EXAM HANDLERS
     ===================================================== */

  const handleManageExam = (exam) => {
    if (!exam || !exam.id) {
      console.error("Exam ID is missing:", exam);
      return;
    }

    navigate(
      `/admin/exam/${encodeURIComponent(exam.id)}`
    );
  };

  const handleBackToDashboard = () => {
    navigate("/admin");

    setActiveSection("dashboard");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleCreateExam = () => {
    const newExam = {
      id: `exam-${Date.now()}`,
      title: "New Examination",
      code: `EXAM-${Date.now()
        .toString()
        .slice(-4)}`,
      students: 0,
      duration: "60 min",
      status: "Upcoming"
    };

    const updated = [...exams, newExam];

    setExams(updated);

    localStorage.setItem(
      "exams",
      JSON.stringify(updated)
    );

    navigate(
      `/admin/exam/${newExam.id}`
    );
  };

  /* =====================================================
     LOGOUT
     ===================================================== */

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    setShowLogoutModal(false);

    /*
      If your Login page is /login, this will open it.
      If your login page is /, change "/login" to "/".
    */
    navigate("/login");
  };

  /* =====================================================
     FILTER EXAMS
     ===================================================== */

  const filteredExams = exams.filter((exam) => {
    const search = searchTerm.toLowerCase();

    return (
      exam.title.toLowerCase().includes(search) ||
      exam.code.toLowerCase().includes(search) ||
      exam.status.toLowerCase().includes(search)
    );
  });

  /* =====================================================
     STATISTICS
     ===================================================== */

  const totalExams = exams.length;

  const registeredStudents = exams.reduce(
    (total, exam) =>
      total + Number(exam.students || 0),
    0
  );

  const completedExams = exams.filter(
    (exam) =>
      String(exam.status).toLowerCase() ===
      "completed"
  ).length;

  const activeExams = exams.filter(
    (exam) =>
      String(exam.status).toLowerCase() ===
      "active"
  ).length;

  /* =====================================================
     EXAM MANAGEMENT PAGE
     ===================================================== */

  if (selectedExamId) {
    return (
      <div className="admin-exam-page">

        <button
          className="back-dashboard-button"
          onClick={handleBackToDashboard}
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        {!selectedExam ? (
          <div className="exam-not-found">

            <div className="no-examinations-icon">
              <X size={28} />
            </div>

            <h1>Exam not found</h1>

            <p>
              No examination was found for:
              {" "}
              <strong>
                {selectedExamId}
              </strong>
            </p>

            <button
              onClick={handleBackToDashboard}
            >
              Back to Dashboard
            </button>

          </div>
        ) : (
          <div className="exam-management-card">

            <div className="exam-management-header">

              <div>

                <p className="exam-management-label">
                  Examination Management
                </p>

                <h1>
                  {selectedExam.title}
                </h1>

                <p>
                  Exam Code:
                  {" "}
                  <strong>
                    {selectedExam.code}
                  </strong>
                </p>

              </div>

              <span
                className={`status-badge ${String(
                  selectedExam.status
                ).toLowerCase()}`}
              >
                {selectedExam.status}
              </span>

            </div>

            <div className="exam-management-grid">

              <div className="management-info">

                <Users size={28} />

                <div>
                  <span>Students</span>

                  <strong>
                    {selectedExam.students}
                  </strong>
                </div>

              </div>

              <div className="management-info">

                <Clock size={28} />

                <div>
                  <span>Duration</span>

                  <strong>
                    {selectedExam.duration}
                  </strong>
                </div>

              </div>

              <div className="management-info">

                <FileText size={28} />

                <div>
                  <span>Exam Code</span>

                  <strong>
                    {selectedExam.code}
                  </strong>
                </div>

              </div>

            </div>

            <div className="management-actions">

              <button
                onClick={() =>
                  alert(
                    `Questions management for ${selectedExam.title}`
                  )
                }
              >
                <FileText size={18} />
                Manage Questions
              </button>

              <button
                onClick={() =>
                  alert(
                    `Students registered for ${selectedExam.title}: ${selectedExam.students}`
                  )
                }
              >
                <Users size={18} />
                View Students
              </button>

              <button
                onClick={() =>
                  alert(
                    `Results for ${selectedExam.title}`
                  )
                }
              >
                <BarChart3 size={18} />
                View Results
              </button>

            </div>

            <button
              className="return-dashboard"
              onClick={handleBackToDashboard}
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

          </div>
        )}

      </div>
    );
  }

  /* =====================================================
     DASHBOARD
     ===================================================== */

  return (
    <div className="admin-layout">

      {/* =================================================
          SIDEBAR
          ================================================= */}

      <aside className="admin-sidebar">

        <div className="admin-brand">

          <div className="brand-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h2>ExamEngine</h2>
            <p>Admin Portal</p>
          </div>

        </div>

        <nav className="admin-nav">

          {/* DASHBOARD */}

          <button
            className={`admin-nav-button ${
              activeSection === "dashboard"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("dashboard")
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          {/* EXAMINATIONS */}

          <button
            className={`admin-nav-button ${
              activeSection === "examinations"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("examinations")
            }
          >
            <FileText size={20} />
            Examinations
          </button>

          {/* QUESTIONS */}

          <button
            className={`admin-nav-button ${
              activeSection === "questions"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("questions")
            }
          >
            <ClipboardList size={20} />
            Questions
          </button>

          {/* STUDENTS */}

          <button
            className={`admin-nav-button ${
              activeSection === "students"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("students")
            }
          >
            <Users size={20} />
            Students
          </button>

          {/* RESULTS */}

          <button
            className={`admin-nav-button ${
              activeSection === "results"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("results")
            }
          >
            <BarChart3 size={20} />
            Results
          </button>

          {/* SETTINGS */}

          <button
            className={`admin-nav-button ${
              activeSection === "settings"
                ? "active"
                : ""
            }`}
            onClick={() =>
              handleSectionChange("settings")
            }
          >
            <Settings size={20} />
            Settings
          </button>

          {/* LOGOUT */}

          <button
            className="admin-nav-button"
            onClick={() =>
              setShowLogoutModal(true)
            }
          >
            <LogOut size={20} />
            Logout
          </button>

        </nav>

      </aside>

      {/* =================================================
          MAIN
          ================================================= */}

      <main className="admin-main">

        {/* HEADER */}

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

            <div className="profile-letter">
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

        {/* =================================================
            DASHBOARD STATS
            ================================================= */}

        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon blue">
              <FileText size={30} />
            </div>

            <div>
              <p>Total Exams</p>
              <h2>{totalExams}</h2>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon green">
              <Users size={30} />
            </div>

            <div>
              <p>Registered Students</p>
              <h2>{registeredStudents}</h2>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon purple">
              <BarChart3 size={30} />
            </div>

            <div>
              <p>Completed Exams</p>
              <h2>{completedExams}</h2>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon orange">
              <Clock size={30} />
            </div>

            <div>
              <p>Active Exams</p>
              <h2>{activeExams}</h2>
            </div>

          </div>

        </section>

        {/* =================================================
            EXAMINATIONS
            ================================================= */}

        <section
          className="examinations-section"
          id="examinations"
        >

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
              <Plus size={20} />
              Create Examination
            </button>

          </div>

          {/* SEARCH */}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: "18px"
            }}
          >

            <div
              style={{
                position: "relative",
                width: "260px"
              }}
            >

              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#9ca3af"
                }}
              />

              <input
                type="text"
                placeholder="Search examinations..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 38px",
                  border: "1px solid #e5e7eb",
                  borderRadius: "9px",
                  outline: "none",
                  fontSize: "13px"
                }}
              />

            </div>

          </div>

          {/* TABLE */}

          <div className="exam-table">

            <div className="exam-table-header">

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

            {filteredExams.map((exam) => (

              <div
                className="exam-row"
                key={exam.id}
              >

                <div className="exam-name">

                  <strong>
                    {exam.title}
                  </strong>

                  <span>
                    {exam.code}
                  </span>

                </div>

                <span>
                  {exam.students}
                </span>

                <span>
                  {exam.duration}
                </span>

                <span>

                  <span
                    className={`status-badge ${String(
                      exam.status
                    ).toLowerCase()}`}
                  >
                    {exam.status}
                  </span>

                </span>

                <button
                  type="button"
                  className="view-button"
                  onClick={() =>
                    handleManageExam(exam)
                  }
                >
                  {exam.status === "Completed"
                    ? "Results"
                    : "Manage"}
                </button>

              </div>

            ))}

            {filteredExams.length === 0 && (

              <div className="no-exams">
                No examinations found.
              </div>

            )}

          </div>

        </section>

        {/* =================================================
            QUESTIONS SECTION
            ================================================= */}

        <section
          id="questions-section"
          className="admin-placeholder-section"
        >

          <div className="placeholder-icon">
            <ClipboardList size={28} />
          </div>

          <div>
            <h2>Questions Management</h2>

            <p>
              Manage examination questions,
              question banks and question types.
            </p>
          </div>

          <button
            className="create-exam-button"
            onClick={() =>
              alert(
                "Questions Management module is ready to be connected."
              )
            }
          >
            <Plus size={18} />
            Manage Questions
          </button>

        </section>

        {/* =================================================
            STUDENTS SECTION
            ================================================= */}

        <section
          id="students-section"
          className="admin-placeholder-section"
        >

          <div className="placeholder-icon green">
            <Users size={28} />
          </div>

          <div>
            <h2>Students Management</h2>

            <p>
              View registered students and
              examination participation.
            </p>
          </div>

          <button
            className="create-exam-button"
            onClick={() =>
              alert(
                "Students Management module is ready to be connected."
              )
            }
          >
            <Users size={18} />
            View Students
          </button>

        </section>

        {/* =================================================
            RESULTS SECTION
            ================================================= */}

        <section
          id="results-section"
          className="admin-placeholder-section"
        >

          <div className="placeholder-icon purple">
            <BarChart3 size={28} />
          </div>

          <div>
            <h2>Results Management</h2>

            <p>
              View examination results,
              scores and student performance.
            </p>
          </div>

          <button
            className="create-exam-button"
            onClick={() =>
              alert(
                "Results Management module is ready to be connected."
              )
            }
          >
            <BarChart3 size={18} />
            View Results
          </button>

        </section>

        {/* =================================================
            SETTINGS SECTION
            ================================================= */}

        <section
          id="settings-section"
          className="admin-placeholder-section"
        >

          <div className="placeholder-icon orange">
            <Settings size={28} />
          </div>

          <div>
            <h2>Settings</h2>

            <p>
              Configure examination and
              administrator settings.
            </p>
          </div>

          <button
            className="create-exam-button"
            onClick={() =>
              alert(
                "Settings module is ready to be connected."
              )
            }
          >
            <Settings size={18} />
            Open Settings
          </button>

        </section>

        {/* =================================================
            FOOTER
            ================================================= */}

        <footer className="admin-footer">

          <div className="admin-footer-content">

            <span>
              © 2026 ExamEngine
            </span>

            <span className="admin-footer-divider">
              •
            </span>

            <span>
              Created by{" "}
              <strong>
                Priyanka Sanikommu
              </strong>
            </span>

            <span className="admin-footer-divider">
              •
            </span>

            <a
              className="linkedin-link"
              href="https://www.linkedin.com/in/priyanka-sanikommu-b55bb9375"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin
            </a>

          </div>

        </footer>

      </main>

      {/* =================================================
          LOGOUT CONFIRMATION
          ================================================= */}

      {showLogoutModal && (

        <div className="admin-modal-overlay">

          <div className="admin-modal">

            <div className="admin-modal-header">

              <div>
                <h2>
                  Logout
                </h2>

                <p
                  style={{
                    margin: "6px 0 0",
                    color: "#6b7280",
                    fontSize: "13px"
                  }}
                >
                  Are you sure you want to logout?
                </p>
              </div>

              <button
                className="admin-modal-close"
                onClick={() =>
                  setShowLogoutModal(false)
                }
              >
                <X size={18} />
              </button>

            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "25px"
              }}
            >

              <button
                className="admin-btn admin-btn-secondary"
                onClick={() =>
                  setShowLogoutModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="admin-btn admin-btn-danger"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Admin;