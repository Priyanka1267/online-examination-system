import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import "./AddQuestion.css";

function AddQuestion() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [marks, setMarks] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !question ||
      !optionA ||
      !optionB ||
      !optionC ||
      !optionD ||
      !correctAnswer
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newQuestion = {
      question,
      options: {
        A: optionA,
        B: optionB,
        C: optionC,
        D: optionD,
      },
      correctAnswer,
      marks,
    };

    console.log("Question Added:", newQuestion);

    alert("Question added successfully!");

    navigate("/admin/questions");
  };

  return (
    <div className="add-question-page">

      <div className="add-question-header">

        <button
          className="back-button"
          onClick={() => navigate("/admin/questions")}
        >
          <ArrowLeft size={20} />
          Back to Questions
        </button>

        <h1>Add Question</h1>

        <p>Create a new question for your examination.</p>

      </div>


      <div className="question-form-container">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Question</label>

            <textarea
              placeholder="Enter your question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows="4"
            />
          </div>


          <div className="options-section">

            <h2>Options</h2>

            <div className="form-group">
              <label>Option A</label>

              <input
                type="text"
                placeholder="Enter option A"
                value={optionA}
                onChange={(e) => setOptionA(e.target.value)}
              />
            </div>


            <div className="form-group">
              <label>Option B</label>

              <input
                type="text"
                placeholder="Enter option B"
                value={optionB}
                onChange={(e) => setOptionB(e.target.value)}
              />
            </div>


            <div className="form-group">
              <label>Option C</label>

              <input
                type="text"
                placeholder="Enter option C"
                value={optionC}
                onChange={(e) => setOptionC(e.target.value)}
              />
            </div>


            <div className="form-group">
              <label>Option D</label>

              <input
                type="text"
                placeholder="Enter option D"
                value={optionD}
                onChange={(e) => setOptionD(e.target.value)}
              />
            </div>

          </div>


          <div className="form-row">

            <div className="form-group">

              <label>Correct Answer</label>

              <select
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
              >
                <option value="">Select correct answer</option>
                <option value="A">Option A</option>
                <option value="B">Option B</option>
                <option value="C">Option C</option>
                <option value="D">Option D</option>
              </select>

            </div>


            <div className="form-group">

              <label>Marks</label>

              <input
                type="number"
                min="1"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
              />

            </div>

          </div>


          <div className="form-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/admin/questions")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-question-button"
            >
              <Plus size={19} />
              Add Question
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddQuestion;