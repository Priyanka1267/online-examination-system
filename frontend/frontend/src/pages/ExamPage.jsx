import { useEffect, useRef, useState } from "react";
import {
  Clock,
  Camera,
  Mic,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Send,
  ShieldCheck,
} from "lucide-react";

import ProctorPanel from "../components/ProctorPanel";
import "./ExamPage.css";

const questions = [
  {
    id: 1,
    question: "Which data structure follows the LIFO principle?",
    options: [
      "Queue",
      "Stack",
      "Linked List",
      "Tree",
    ],
  },
  {
    id: 2,
    question: "What is the time complexity of binary search?",
    options: [
      "O(n)",
      "O(n²)",
      "O(log n)",
      "O(1)",
    ],
  },
  {
    id: 3,
    question: "Which traversal visits the root node first?",
    options: [
      "Inorder",
      "Postorder",
      "Preorder",
      "Level Order",
    ],
  },
  {
    id: 4,
    question: "Which data structure is used in Breadth First Search?",
    options: [
      "Stack",
      "Queue",
      "Heap",
      "Array",
    ],
  },
  {
    id: 5,
    question: "Which sorting algorithm has average O(n log n) complexity?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Merge Sort",
      "Linear Search",
    ],
  },
];

function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState({});

  const [timeLeft, setTimeLeft] = useState(60 * 60);

  const [warnings, setWarnings] = useState(0);

  const [submitted, setSubmitted] = useState(false);

  const warningRef = useRef(0);

  const question = questions[currentQuestion];

  /*
    =========================
    SUBMIT EXAM
    =========================
  */

  const submitExam = () => {
    if (submitted) return;

    setSubmitted(true);

    alert("Examination submitted successfully!");
  };

  /*
    =========================
    TIMER
    =========================
  */

  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          clearInterval(timer);

          alert(
            "Time is over. Your examination has been submitted automatically."
          );

          setSubmitted(true);

          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  /*
    =========================
    FORMAT TIMER
    =========================
  */

  const formatTime = () => {
    const hours = Math.floor(timeLeft / 3600);

    const minutes = Math.floor(
      (timeLeft % 3600) / 60
    );

    const seconds = timeLeft % 60;

    return `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  /*
    =========================
    SECURITY WARNING
    =========================
  */

  const addWarning = (message) => {
    warningRef.current += 1;

    setWarnings(warningRef.current);

    console.warn(
      "Proctoring warning:",
      message
    );

    if (warningRef.current >= 3) {
      alert(
        "Multiple suspicious activities detected. Your examination may be terminated."
      );
    }
  };

  /*
    =========================
    TAB SWITCH DETECTION
    =========================
  */

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (
        document.hidden &&
        !submitted
      ) {
        addWarning(
          "Student switched browser tab or minimized the window."
        );
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [submitted]);

  /*
    =========================
    FULLSCREEN DETECTION
    =========================
  */

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (
        !document.fullscreenElement &&
        !submitted
      ) {
        addWarning(
          "Student exited fullscreen mode."
        );
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, [submitted]);

  /*
    =========================
    COPY / CUT / PASTE
    =========================
  */

  useEffect(() => {
    const blockAction = (event) => {
      event.preventDefault();

      addWarning(
        `${event.type} action attempted.`
      );
    };

    const handleKeyDown = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        ["c", "v", "x", "a"].includes(
          event.key.toLowerCase()
        )
      ) {
        event.preventDefault();

        addWarning(
          `Keyboard shortcut Ctrl+${event.key.toUpperCase()} blocked.`
        );
      }
    };

    document.addEventListener(
      "copy",
      blockAction
    );

    document.addEventListener(
      "cut",
      blockAction
    );

    document.addEventListener(
      "paste",
      blockAction
    );

    document.addEventListener(
      "contextmenu",
      blockAction
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "copy",
        blockAction
      );

      document.removeEventListener(
        "cut",
        blockAction
      );

      document.removeEventListener(
        "paste",
        blockAction
      );

      document.removeEventListener(
        "contextmenu",
        blockAction
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  /*
    =========================
    SELECT ANSWER
    =========================
  */

  const selectAnswer = (answer) => {
    if (submitted) return;

    setAnswers({
      ...answers,
      [question.id]: answer,
    });
  };

  /*
    =========================
    NEXT QUESTION
    =========================
  */

  const nextQuestion = () => {
    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    }
  };

  /*
    =========================
    PREVIOUS QUESTION
    =========================
  */

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(
        currentQuestion - 1
      );
    }
  };

  /*
    =========================
    UI
    =========================
  */

  return (
    <div className="exam-page">

      {/* ================= HEADER ================= */}

      <header className="exam-header">

        <div className="exam-brand">

          <div className="exam-logo">
            E
          </div>

          <div>
            <h2>ExamEngine</h2>

            <span>
              Data Structures & Algorithms
            </span>
          </div>

        </div>

        {/* TIMER */}

        <div className="exam-timer">

          <Clock size={20} />

          <div>

            <small>
              Time Remaining
            </small>

            <strong>
              {formatTime()}
            </strong>

          </div>

        </div>

        {/* SUBMIT */}

        <button
          className="submit-top"
          onClick={submitExam}
          disabled={submitted}
        >

          <Send size={17} />

          {submitted
            ? "Submitted"
            : "Submit Exam"}

        </button>

      </header>


      {/* ================= MAIN ================= */}

      <main className="exam-container">

        {/* ================= PROCTOR BAR ================= */}

        <div className="proctor-bar">

          <div className="proctor-status">

            <span className="status-dot"></span>

            <ShieldCheck size={16} />

            <span>
              AI Proctoring Active
            </span>

          </div>


          <div className="proctor-items">

            <span>

              <Camera size={16} />

              Camera

            </span>


            <span>

              <Mic size={16} />

              Microphone

            </span>


            <span
              className={
                warnings > 0
                  ? "warning-active"
                  : ""
              }
            >

              <AlertTriangle size={16} />

              Warnings: {warnings}

            </span>

          </div>

        </div>


        {/* ================= EXAM LAYOUT ================= */}

        <div className="exam-layout">


          {/* ================= QUESTION ================= */}

          <section className="question-section">


            <div className="question-top">

              <span>

                Question{" "}

                {currentQuestion + 1}

                {" "}of{" "}

                {questions.length}

              </span>


              <span>

                {answers[question.id]
                  ? "Answered"
                  : "Not Answered"}

              </span>

            </div>


            {/* QUESTION CARD */}

            <div className="question-card">

              <h1>
                {question.question}
              </h1>


              <div className="options">

                {question.options.map(
                  (option, index) => (

                    <button
                      key={option}
                      className={
                        answers[question.id] ===
                        option
                          ? "option selected"
                          : "option"
                      }
                      onClick={() =>
                        selectAnswer(option)
                      }
                    >

                      <span className="option-number">

                        {String.fromCharCode(
                          65 + index
                        )}

                      </span>


                      <span>
                        {option}
                      </span>

                    </button>

                  )
                )}

              </div>

            </div>


            {/* NAVIGATION */}

            <div className="question-navigation">

              <button
                className="navigation-button"
                onClick={previousQuestion}
                disabled={
                  currentQuestion === 0
                }
              >

                <ChevronLeft size={18} />

                Previous

              </button>


              <button
                className="navigation-button next"
                onClick={nextQuestion}
                disabled={
                  currentQuestion ===
                  questions.length - 1
                }
              >

                Next

                <ChevronRight size={18} />

              </button>

            </div>

          </section>


          {/* ================= RIGHT PANEL ================= */}

          <aside className="question-palette">

            <h3>
              Questions
            </h3>

            <p>
              Select a question
            </p>


            {/* QUESTION NUMBERS */}

            <div className="palette-grid">

              {questions.map(
                (item, index) => (

                  <button
                    key={item.id}
                    className={
                      index ===
                      currentQuestion
                        ? "palette active"
                        : answers[item.id]
                        ? "palette answered"
                        : "palette"
                    }
                    onClick={() =>
                      setCurrentQuestion(index)
                    }
                  >

                    {index + 1}

                  </button>

                )
              )}

            </div>


            {/* LEGEND */}

            <div className="palette-legend">

              <div>

                <span className="legend-box current"></span>

                Current

              </div>


              <div>

                <span className="legend-box answered"></span>

                Answered

              </div>


              <div>

                <span className="legend-box unanswered"></span>

                Not Answered

              </div>

            </div>


            {/* WARNING */}

            <div className="warning-box">

              <AlertTriangle size={17} />

              <div>

                <strong>
                  Proctoring Active
                </strong>

                <p>
                  Switching tabs or leaving
                  fullscreen may generate
                  warnings.
                </p>

              </div>

            </div>


            {/* ================= PROCTOR PANEL ================= */}

            <ProctorPanel />

          </aside>

        </div>

      </main>

    </div>
  );
}

export default ExamPage;