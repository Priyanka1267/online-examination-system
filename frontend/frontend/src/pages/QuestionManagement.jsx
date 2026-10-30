import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  CheckCircle2,
  FileQuestion,
  Send,
} from "lucide-react";
import "./QuestionManagement.css";

function QuestionManagement() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);

  const [question, setQuestion] = useState({
    text: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    marks: 1,
  });

  const handleChange = (e) => {
    setQuestion({
      ...question,
      [e.target.name]: e.target.value,
    });
  };

  const addQuestion = () => {
    if (
      !question.text ||
      !question.optionA ||
      !question.optionB ||
      !question.optionC ||
      !question.optionD ||
      !question.correctAnswer
    ) {
      alert("Please fill all question fields.");
      return;
    }

    setQuestions([
      ...questions,
      {
        ...question,
        id: Date.now(),
      },
    ]);

    setQuestion({
      text: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "",
      marks: 1,
    });
  };

  const deleteQuestion = (id) => {
    setQuestions(
      questions.filter((q) => q.id !== id)
    );
  };

  const publishExam = () => {
    if (questions.length === 0) {
      alert("Please add at least one question.");
      return;
    }

    console.log("Questions:", questions);

    alert(
      `Exam published successfully with ${questions.length} question(s)!`
    );

    navigate("/admin");
  };

  return (
    <div className="question-page">

      {/* Top Bar */}
      <header className="question-topbar">

        <button
          className="back-button"
          onClick={() => navigate("/admin/create-exam")}
        >
          <ArrowLeft size={19} />
          Back to Exam Settings
        </button>

        <div className="question-title">
          <FileQuestion size={21} />
          Question Management
        </div>

      </header>


      <main className="question-container">

        {/* Page Header */}
        <div className="question-page-header">

          <div>
            <span>EXAMINATION BUILDER</span>

            <h1>
              Add Questions
            </h1>

            <p>
              Create questions and define the correct answers.
            </p>
          </div>

          <div className="question-count">
            <strong>{questions.length}</strong>
            <span>Questions Added</span>
          </div>

        </div>


        {/* Add Question */}
        <section className="question-card">

          <div className="card-heading">

            <div className="heading-icon">
              <Plus size={20} />
            </div>

            <div>
              <h2>Add New Question</h2>
              <p>
                Enter the question and four answer options.
              </p>
            </div>

          </div>


          {/* Question */}
          <div className="question-form-group">

            <label>
              Question
            </label>

            <textarea
              name="text"
              value={question.text}
              onChange={handleChange}
              placeholder="Enter your question here..."
              rows="4"
            />

          </div>


          {/* Options */}
          <div className="options-grid">

            <div className="question-form-group">

              <label>
                Option A
              </label>

              <input
                type="text"
                name="optionA"
                value={question.optionA}
                onChange={handleChange}
                placeholder="Enter option A"
              />

            </div>


            <div className="question-form-group">

              <label>
                Option B
              </label>

              <input
                type="text"
                name="optionB"
                value={question.optionB}
                onChange={handleChange}
                placeholder="Enter option B"
              />

            </div>


            <div className="question-form-group">

              <label>
                Option C
              </label>

              <input
                type="text"
                name="optionC"
                value={question.optionC}
                onChange={handleChange}
                placeholder="Enter option C"
              />

            </div>


            <div className="question-form-group">

              <label>
                Option D
              </label>

              <input
                type="text"
                name="optionD"
                value={question.optionD}
                onChange={handleChange}
                placeholder="Enter option D"
              />

            </div>

          </div>


          {/* Answer + Marks */}
          <div className="answer-row">

            <div className="question-form-group">

              <label>
                Correct Answer
              </label>

              <select
                name="correctAnswer"
                value={question.correctAnswer}
                onChange={handleChange}
              >

                <option value="">
                  Select correct answer
                </option>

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


            <div className="question-form-group">

              <label>
                Marks
              </label>

              <input
                type="number"
                name="marks"
                value={question.marks}
                onChange={handleChange}
                min="1"
              />

            </div>

          </div>


          <button
            type="button"
            className="add-question-button"
            onClick={addQuestion}
          >
            <Plus size={19} />
            Add Question
          </button>

        </section>


        {/* Question List */}
        <section className="question-list-card">

          <div className="list-header">

            <div>
              <h2>
                Added Questions
              </h2>

              <p>
                Review the questions before publishing.
              </p>
            </div>

            <span>
              {questions.length} Total
            </span>

          </div>


          {questions.length === 0 ? (

            <div className="empty-questions">

              <FileQuestion size={42} />

              <h3>
                No questions added yet
              </h3>

              <p>
                Add your first question using the form above.
              </p>

            </div>

          ) : (

            <div className="questions-list">

              {questions.map((q, index) => (

                <div
                  className="question-item"
                  key={q.id}
                >

                  <div className="question-number">
                    {index + 1}
                  </div>


                  <div className="question-content">

                    <h3>
                      {q.text}
                    </h3>

                    <div className="option-preview">

                      <span>
                        A. {q.optionA}
                      </span>

                      <span>
                        B. {q.optionB}
                      </span>

                      <span>
                        C. {q.optionC}
                      </span>

                      <span>
                        D. {q.optionD}
                      </span>

                    </div>


                    <div className="question-meta">

                      <span className="correct-answer">
                        <CheckCircle2 size={15} />
                        Correct: Option {q.correctAnswer}
                      </span>

                      <span>
                        {q.marks} Mark
                      </span>

                    </div>

                  </div>


                  <button
                    className="delete-question"
                    onClick={() =>
                      deleteQuestion(q.id)
                    }
                    title="Delete question"
                  >
                    <Trash2 size={19} />
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>


        {/* Bottom Actions */}
        <div className="question-actions">

          <button
            className="question-cancel"
            onClick={() =>
              navigate("/admin/create-exam")
            }
          >
            Back
          </button>

          <button
            className="publish-button"
            onClick={publishExam}
          >
            <Send size={18} />
            Publish Examination
          </button>

        </div>

      </main>

    </div>
  );
}

export default QuestionManagement;