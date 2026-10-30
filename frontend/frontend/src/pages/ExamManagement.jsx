import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  FileText,
  Users,
  Clock,
  CheckCircle,
  Trash2,
} from "lucide-react";

import "./ExamManagement.css";

function ExamManagement({ examId, onBack }) {
  const navigate = useNavigate();

  const exams = JSON.parse(localStorage.getItem("exams")) || [];

  const exam = exams.find(
    (item) => String(item.id) === String(examId)
  );

  // ================= EXAM NOT FOUND =================

  if (!exam) {
    return (
      <div className="exam-management-page">

        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="exam-not-found">
          <h1>Exam not found</h1>

          <p>
            No examination was found for:{" "}
            <strong>{examId}</strong>
          </p>

          <button onClick={onBack}>
            Back to Dashboard
          </button>
        </div>

      </div>
    );
  }

  // ================= DELETE EXAM =================

  const handleDeleteExam = () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${exam.title}"?`
    );

    if (!confirmDelete) {
      return;
    }

    const updatedExams = exams.filter(
      (item) => String(item.id) !== String(examId)
    );

    localStorage.setItem(
      "exams",
      JSON.stringify(updatedExams)
    );

    alert("Exam deleted successfully!");

    onBack();
  };

  // ================= ADD QUESTIONS =================

  const handleAddQuestions = () => {
    navigate(`/admin/questions?examId=${exam.id}`);
  };

  return (
    <div className="exam-management-page">

      {/* ================= BACK BUTTON ================= */}

      <button
        className="back-button"
        onClick={onBack}
      >
        <ArrowLeft size={20} />
        Back to Dashboard
      </button>


      {/* ================= HEADER ================= */}

      <div className="exam-management-header">

        <div>

          <h1>
            {exam.title}
          </h1>

          <p>
            Exam Code:{" "}
            <strong>
              {exam.code}
            </strong>
          </p>

        </div>


        <button
          className="add-question-button"
          onClick={handleAddQuestions}
        >
          <Plus size={20} />
          Add Questions
        </button>

      </div>


      {/* ================= EXAM DETAILS ================= */}

      <div className="exam-details-card">

        <h2>
          Exam Details
        </h2>


        <div className="exam-details">

          {/* Exam Name */}

          <div className="detail-item">

            <FileText size={22} />

            <div>
              <span>
                Exam Name
              </span>

              <strong>
                {exam.title}
              </strong>
            </div>

          </div>


          {/* Exam Code */}

          <div className="detail-item">

            <FileText size={22} />

            <div>
              <span>
                Exam Code
              </span>

              <strong>
                {exam.code}
              </strong>
            </div>

          </div>


          {/* Duration */}

          <div className="detail-item">

            <Clock size={22} />

            <div>
              <span>
                Duration
              </span>

              <strong>
                {exam.duration} minutes
              </strong>
            </div>

          </div>


          {/* Students */}

          <div className="detail-item">

            <Users size={22} />

            <div>
              <span>
                Students
              </span>

              <strong>
                {exam.students ?? 0}
              </strong>
            </div>

          </div>


          {/* Status */}

          <div className="detail-item">

            <CheckCircle size={22} />

            <div>
              <span>
                Status
              </span>

              <strong>
                {exam.status || "Upcoming"}
              </strong>
            </div>

          </div>

        </div>

      </div>


      {/* ================= QUESTIONS SECTION ================= */}

      <div className="exam-questions-card">

        <div className="section-header">

          <div>

            <h2>
              Questions
            </h2>

            <p>
              Add and manage questions for this examination.
            </p>

          </div>


          <button
            className="add-question-button"
            onClick={handleAddQuestions}
          >
            <Plus size={19} />
            Add Question
          </button>

        </div>


        <div className="empty-exam-questions">

          <FileText size={45} />

          <h3>
            No questions added yet
          </h3>

          <p>
            Start adding questions to this examination.
          </p>

          <button
            className="first-question-button"
            onClick={handleAddQuestions}
          >
            <Plus size={19} />
            Add Your First Question
          </button>

        </div>

      </div>


      {/* ================= DELETE ================= */}

      <div className="danger-zone">

        <div>

          <h3>
            Delete Examination
          </h3>

          <p>
            Permanently remove this examination from the system.
          </p>

        </div>


        <button
          className="delete-exam-button"
          onClick={handleDeleteExam}
        >
          <Trash2 size={18} />
          Delete Exam
        </button>

      </div>

    </div>
  );
}

export default ExamManagement;