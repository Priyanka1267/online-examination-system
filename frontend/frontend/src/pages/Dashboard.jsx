import {
  BookOpen,
  Clock,
  CheckCircle,
  FileText,
  LogOut,
  User
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const exams = [
    {
      id: 1,
      title: "Data Structures & Algorithms",
      questions: 30,
      duration: 60,
      marks: 60,
      status: "Available"
    },
    {
      id: 2,
      title: "Operating Systems",
      questions: 40,
      duration: 90,
      marks: 80,
      status: "Available"
    },
    {
      id: 3,
      title: "Computer Networks",
      questions: 30,
      duration: 60,
      marks: 60,
      status: "Available"
    }
  ];

  // ==========================================
  // START EXAM
  // ==========================================

  const handleStartExam = (exam) => {
    console.log("Starting exam:", exam.title);

    // Save selected exam so the next page knows
    // which examination the student selected.
    localStorage.setItem(
      "selectedExam",
      JSON.stringify(exam)
    );

    // Correct route
    navigate("/exam-instructions");
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("student");

    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* ==========================================
          HEADER
      ========================================== */}

      <header className="dashboard-header">

        <div className="brand">

          <div className="brand-icon">
            <BookOpen size={24} />
          </div>

          <div>
            <h2>ExamEngine</h2>
            <span>Online Examination System</span>
          </div>

        </div>

        <div className="student-section">

          <div className="student-info">

            <div className="student-avatar">
              <User size={20} />
            </div>

            <div>
              <strong>Student</strong>
              <small>student@example.com</small>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </header>


      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="dashboard-main">

        {/* Welcome */}

        <div className="welcome-section">

          <h1>
            Welcome back, Student 👋
          </h1>

          <p>
            Choose an examination below to get started.
          </p>

        </div>


        {/* ==========================================
            STATISTICS
        ========================================== */}

        <div className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon">
              <FileText size={24} />
            </div>

            <div>
              <span>Available Exams</span>
              <strong>{exams.length}</strong>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon">
              <CheckCircle size={24} />
            </div>

            <div>
              <span>Completed Exams</span>
              <strong>0</strong>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon">
              <Clock size={24} />
            </div>

            <div>
              <span>Average Score</span>
              <strong>--</strong>
            </div>

          </div>

        </div>


        {/* ==========================================
            AVAILABLE EXAMS
        ========================================== */}

        <section className="exams-section">

          <div className="section-header">

            <div>

              <h2>
                Available Examinations
              </h2>

              <p>
                Select an exam to begin.
              </p>

            </div>

          </div>


          <div className="exam-grid">

            {exams.map((exam) => (

              <div
                className="exam-card"
                key={exam.id}
              >

                {/* Exam Top */}

                <div className="exam-card-top">

                  <div className="exam-icon">
                    <BookOpen size={24} />
                  </div>

                  <span className="available-badge">
                    ● {exam.status}
                  </span>

                </div>


                {/* Exam Title */}

                <h3>
                  {exam.title}
                </h3>


                {/* Exam Details */}

                <div className="exam-details">

                  <div>
                    <FileText size={17} />
                    <span>
                      {exam.questions} Questions
                    </span>
                  </div>

                  <div>
                    .
                    <Clock size={17} />
                    <span>
                      {exam.duration} Minutes
                    </span>
                  </div>

                  <div>
                    <CheckCircle size={17} />
                    <span>
                      {exam.marks} Marks
                    </span>
                  </div>

                </div>


                {/* Start Exam */}

                <button
                  className="start-exam-button"
                  onClick={() =>
                    handleStartExam(exam)
                  }
                >
                  Start Examination
                </button>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;