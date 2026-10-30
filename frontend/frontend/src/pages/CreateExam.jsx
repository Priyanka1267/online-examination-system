import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import "./CreateExam.css";

function CreateExam() {
  const navigate = useNavigate();

  const [examTitle, setExamTitle] = useState("");
  const [examCode, setExamCode] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Upcoming");

  const handleBack = () => {
    navigate("/admin");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !examTitle.trim() ||
      !examCode.trim() ||
      !duration
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newExam = {
      id: Date.now(),
      title: examTitle,
      code: examCode,
      students: 0,
      duration: Number(duration),
      description: description,
      status: status,
    };

    const existingExams =
      JSON.parse(localStorage.getItem("exams")) || [];

    localStorage.setItem(
      "exams",
      JSON.stringify([
        ...existingExams,
        newExam,
      ])
    );

    alert("Exam created successfully!");

    navigate("/admin");
  };

  return (
    <div className="create-exam-page">

      {/* Header */}

      <header className="create-exam-header">

        <button
          type="button"
          className="back-button"
          onClick={handleBack}
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div>
          <h1>Create Examination</h1>

          <p>
            Create a new online examination.
          </p>
        </div>

      </header>


      {/* Form */}

      <section className="create-exam-card">

        <h2>Examination Details</h2>

        <form onSubmit={handleSubmit}>

          {/* Exam Title */}

          <div className="form-group">

            <label>
              Examination Title *
            </label>

            <input
              type="text"
              placeholder="Example: Data Structures & Algorithms"
              value={examTitle}
              onChange={(e) =>
                setExamTitle(e.target.value)
              }
            />

          </div>


          {/* Exam Code */}

          <div className="form-group">

            <label>
              Examination Code *
            </label>

            <input
              type="text"
              placeholder="Example: DSA-2026"
              value={examCode}
              onChange={(e) =>
                setExamCode(e.target.value)
              }
            />

          </div>


          {/* Duration */}

          <div className="form-group">

            <label>
              Duration (minutes) *
            </label>

            <input
              type="number"
              min="1"
              placeholder="Example: 60"
              value={duration}
              onChange={(e) =>
                setDuration(e.target.value)
              }
            />

          </div>


          {/* Description */}

          <div className="form-group">

            <label>
              Description
            </label>

            <textarea
              rows="4"
              placeholder="Enter examination description..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

          </div>


          {/* Status */}

          <div className="form-group">

            <label>
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >

              <option value="Upcoming">
                Upcoming
              </option>

              <option value="Active">
                Active
              </option>

            </select>

          </div>


          {/* Buttons */}

          <div className="form-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={handleBack}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-exam-button"
            >

              <Plus size={19} />

              Create Examination

            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default CreateExam;