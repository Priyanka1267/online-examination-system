import React from "react";
import { useNavigate } from "react-router-dom";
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
  UserRound,
  ClipboardList,
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleCreateExam = () => {
    navigate("/admin/create-exam");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-logo">
          <div className="admin-logo-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h2>ExamEngine</h2>
            <p>Admin Portal</p>
          </div>
        </div>

        <nav className="admin-nav">

          <button className="nav-item active">
            <LayoutDashboard size={21} />
            <span>Dashboard</span>
          </button>

          <button
            className="nav-item"
            onClick={() => navigate("/admin/create-exam")}
          >
            <FileText size={21} />
            <span>Examinations</span>
          </button>

          <button className="nav-item">
            <Users size={21} />
            <span>Students</span>
          </button>

          <button className="nav-item">
            <BarChart3 size={21} />
            <span>Results</span>
          </button>

          <button className="nav-item">
            <Settings size={21} />
            <span>Settings</span>
          </button>

        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={21} />
          <span>Logout</span>
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Header */}
        <header className="admin-header">

          <div>
            <h1>Admin Dashboard</h1>
            <p>
              Manage examinations, students and evaluation.
            </p>
          </div>

          <div className="admin-profile">

            <div className="profile-circle">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>admin@example.com</span>
            </div>

          </div>

        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">
              <FileText size={27} />
            </div>

            <div>
              <p>Total Exams</p>
              <h2>12</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <UserRound size={27} />
            </div>

            <div>
              <p>Registered Students</p>
              <h2>248</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <BarChart3 size={27} />
            </div>

            <div>
              <p>Completed Exams</p>
              <h2>186</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock size={27} />
            </div>

            <div>
              <p>Active Exams</p>
              <h2>3</h2>
            </div>
          </div>

        </section>

        {/* Examinations */}
        <section className="exam-section">

          <div className="section-header">

            <div>
              <h2>Examinations</h2>
              <p>Create and manage online examinations.</p>
            </div>

            {/* CREATE EXAM BUTTON */}
            <button
              className="create-exam-button"
              onClick={handleCreateExam}
            >
              <Plus size={21} />
              Create Examination
            </button>

          </div>

          {/* Table */}
          <div className="exam-table">

            <div className="table-header">
              <span>Examination</span>
              <span>Students</span>
              <span>Duration</span>
              <span>Status</span>
              <span>Action</span>
            </div>

            {/* Exam 1 */}
            <div className="table-row">

              <div className="exam-name">
                <strong>Data Structures & Algorithms</strong>
                <small>DSA-2026</small>
              </div>

              <span>85</span>

              <span>60 min</span>

              <span className="status active-status">
                Active
              </span>

              <button className="manage-button">
                Manage
              </button>

            </div>

            {/* Exam 2 */}
            <div className="table-row">

              <div className="exam-name">
                <strong>Operating Systems</strong>
                <small>OS-2026</small>
              </div>

              <span>72</span>

              <span>45 min</span>

              <span className="status upcoming-status">
                Upcoming
              </span>

              <button className="manage-button">
                Manage
              </button>

            </div>

            {/* Exam 3 */}
            <div className="table-row">

              <div className="exam-name">
                <strong>Computer Networks</strong>
                <small>CN-2026</small>
              </div>

              <span>91</span>

              <span>60 min</span>

              <span className="status completed-status">
                Completed
              </span>

              <button className="manage-button">
                Results
              </button>

            </div>

          </div>

        </section>

        {/* Quick Actions */}
        <section className="quick-actions">

          <h2>Quick Actions</h2>

          <div className="quick-grid">

            <button
              onClick={handleCreateExam}
              className="quick-card"
            >
              <div className="quick-icon">
                <Plus size={24} />
              </div>

              <div>
                <strong>Create Examination</strong>
                <span>Create a new online examination</span>
              </div>
            </button>

            <button className="quick-card">
              <div className="quick-icon">
                <Users size={24} />
              </div>

              <div>
                <strong>Manage Students</strong>
                <span>View registered students</span>
              </div>
            </button>

            <button className="quick-card">
              <div className="quick-icon">
                <ClipboardList size={24} />
              </div>

              <div>
                <strong>View Results</strong>
                <span>Check examination results</span>
              </div>
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;