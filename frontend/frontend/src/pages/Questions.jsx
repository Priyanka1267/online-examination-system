import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
} from "lucide-react";

import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

import "./Questions.css";

function Questions() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const examId = searchParams.get("examId");

  const [questions, setQuestions] = useState(() => {
    if (!examId) return [];

    const allQuestions =
      JSON.parse(localStorage.getItem("questions")) || [];

    return allQuestions.filter(
      (question) => String(question.examId) === String(examId)
    );
  });

  const [showForm, setShowForm] = useState(false);

  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("A");
  const [marks, setMarks] = useState(1);

  const handleBack = () => {
    if (examId) {
      navigate(`/admin/exam/${examId}`);
    } else {
      navigate("/admin");
    }
  };

  const handleAddQuestion = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);

    setQuestionText("");
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setCorrectAnswer("A");
    setMarks(1);
  };

  const handleSaveQuestion = (e) => {
    e.preventDefault();

    if (
      !questionText.trim() ||
      !optionA.trim() ||
      !optionB.trim() ||
      !optionC.trim() ||
      !optionD.trim()
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!examId) {
      alert("No examination selected.");
      return;
    }

    const newQuestion = {
      id: Date.now(),
      examId: examId,
      question: questionText.trim(),
      options: {
        A: optionA.trim(),
        B: optionB.trim(),
        C: optionC.trim(),
        D: optionD.trim(),
      },
      correctAnswer,
      marks,
    };

    const allQuestions =
      JSON.parse(localStorage.getItem("questions")) || [];

    const updatedQuestions = [
      ...allQuestions,
      newQuestion,
    ];

    localStorage.setItem(
      "questions",
      JSON.stringify(updatedQuestions)
    );

    setQuestions([
      ...questions,
      newQuestion,
    ]);

    handleCancel();

    alert("Question added successfully!");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmDelete) {
      return;
    }

    const allQuestions =
      JSON.parse(localStorage.getItem("questions")) || [];

    const updatedQuestions = allQuestions.filter(
      (question) => question.id !== id
    );

    localStorage.setItem(
      "questions",
      JSON.stringify(updatedQuestions)
    );

    setQuestions(
      questions.filter(
        (question) => question.id !== id
      )
    );
  };

  const handleEdit = (question) => {
    setQuestionText(question.question);
    setOptionA(question.options.A);
    setOptionB(question.options.B);
    setOptionC(question.options.C);
    setOptionD(question.options.D);
    setCorrectAnswer(question.correctAnswer);
    setMarks(question.marks);

    setShowForm(true);

    handleDelete(question.id);
  };

  return (
    <div className="questions-page">

      {/* HEADER */}

      <header className="questions-header">

        <button
          className="back-button"
          onClick={handleBack}
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="questions-title">

          <h1>Question Management</h1>

          <p>
            Create and manage examination questions.
          </p>

        </div>

        <button
          className="add-question-button"
          onClick={handleAddQuestion}
        >
          <Plus size={20} />
          Add Question
        </button>

      </header>


      {/* ADD QUESTION FORM */}

      {showForm && (
        <section className="question-form-card">

          <h2>Add New Question</h2>

          <form onSubmit={handleSaveQuestion}>

            {/* QUESTION */}

            <div className="form-group">

              <label>
                Question
              </label>

              <textarea
                value={questionText}
                onChange={(e) =>
                  setQuestionText(e.target.value)
                }
                placeholder="Enter the question..."
                rows="4"
              />

            </div>


            {/* OPTIONS */}

            <div className="options-grid">

              <div className="form-group">

                <label>
                  Option A
                </label>

                <input
                  type="text"
                  value={optionA}
                  onChange={(e) =>
                    setOptionA(e.target.value)
                  }
                  placeholder="Enter option A"
                />

              </div>


              <div className="form-group">

                <label>
                  Option B
                </label>

                <input
                  type="text"
                  value={optionB}
                  onChange={(e) =>
                    setOptionB(e.target.value)
                  }
                  placeholder="Enter option B"
                />

              </div>


              <div className="form-group">

                <label>
                  Option C
                </label>

                <input
                  type="text"
                  value={optionC}
                  onChange={(e) =>
                    setOptionC(e.target.value)
                  }
                  placeholder="Enter option C"
                />

              </div>


              <div className="form-group">

                <label>
                  Option D
                </label>

                <input
                  type="text"
                  value={optionD}
                  onChange={(e) =>
                    setOptionD(e.target.value)
                  }
                  placeholder="Enter option D"
                />

              </div>

            </div>


            {/* CORRECT ANSWER + MARKS */}

            <div className="form-row">

              <div className="form-group">

                <label>
                  Correct Answer
                </label>

                <select
                  value={correctAnswer}
                  onChange={(e) =>
                    setCorrectAnswer(e.target.value)
                  }
                >

                  <option value="A">
                    Option A
                  </option>

                  <option value="B">
                    Option B
                  </option>

                  <option value="C">
                    Option C
                  </option>

                  <option value="D">
                    Option D
                  </option>

                </select>

              </div>


              <div className="form-group">

                <label>
                  Marks
                </label>

                <input
                  type="number"
                  min="1"
                  value={marks}
                  onChange={(e) =>
                    setMarks(Number(e.target.value))
                  }
                />

              </div>

            </div>


            {/* BUTTONS */}

            <div className="form-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-question-button"
              >
                Save Question
              </button>

            </div>

          </form>

        </section>
      )}


      {/* QUESTIONS CARD */}

      <section className="questions-card">

        <h2>Questions</h2>

        {questions.length === 0 ? (

          <div className="empty-questions">

            <h3>
              No questions added yet
            </h3>

            <p>
              Start adding questions for this examination.
            </p>

            {!showForm && (
              <button
                className="first-question-button"
                onClick={handleAddQuestion}
              >
                <Plus size={20} />
                Add Your First Question
              </button>
            )}

          </div>

        ) : (

          <div className="questions-list">

            {questions.map((question, index) => (

              <div
                className="question-item"
                key={question.id}
              >

                <div className="question-number">
                  Q{index + 1}
                </div>

                <div className="question-content">

                  <h3>
                    {question.question}
                  </h3>

                  <div className="question-options">

                    <span>
                      A. {question.options.A}
                    </span>

                    <span>
                      B. {question.options.B}
                    </span>

                    <span>
                      C. {question.options.C}
                    </span>

                    <span>
                      D. {question.options.D}
                    </span>

                  </div>

                  <div className="question-info">

                    <span>
                      Correct Answer:{" "}
                      <strong>
                        {question.correctAnswer}
                      </strong>
                    </span>

                    <span>
                      Marks:{" "}
                      <strong>
                        {question.marks}
                      </strong>
                    </span>

                  </div>

                </div>


                <div className="question-actions">

                  <button
                    className="edit-button"
                    title="Edit"
                    onClick={() =>
                      handleEdit(question)
                    }
                  >
                    <Edit size={18} />
                  </button>

                  <button
                    className="delete-button"
                    title="Delete"
                    onClick={() =>
                      handleDelete(question.id)
                    }
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Questions;