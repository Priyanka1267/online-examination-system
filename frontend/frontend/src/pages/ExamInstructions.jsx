import {
  ShieldCheck,
  Camera,
  Mic,
  Maximize,
  ClipboardX,
  AlertTriangle,
  Clock,
  FileText,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ExamInstructions.css";

function ExamInstructions() {
  const navigate = useNavigate();

  const [camera, setCamera] = useState(false);
  const [microphone, setMicrophone] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const requestPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      const videoTrack = stream.getVideoTracks()[0];
      const audioTrack = stream.getAudioTracks()[0];

      if (videoTrack) setCamera(true);
      if (audioTrack) setMicrophone(true);

      stream.getTracks().forEach((track) => track.stop());

    } catch (error) {
      alert(
        "Camera and microphone permissions are required to start the examination."
      );
    }
  };

  const enableFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setFullscreen(true);
    } catch (error) {
      alert("Please allow fullscreen mode to continue.");
    }
  };

  const startExam = () => {
    if (!camera || !microphone) {
      alert("Please enable camera and microphone access.");
      return;
    }

    if (!fullscreen) {
      alert("Please enable fullscreen mode.");
      return;
    }

    if (!accepted) {
      alert("Please accept the examination rules.");
      return;
    }

    navigate("/exam");
  };

  return (
    <div className="instructions-page">

      {/* Header */}

      <header className="instructions-header">

        <div className="instruction-brand">
          <div className="instruction-logo">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h2>ExamEngine</h2>
            <span>Secure Examination Environment</span>
          </div>
        </div>

        <div className="secure-status">
          <ShieldCheck size={17} />
          Secure Session
        </div>

      </header>


      <main className="instructions-main">

        {/* Exam heading */}

        <div className="exam-heading">

          <div>
            <span className="exam-label">UPCOMING EXAMINATION</span>

            <h1>Data Structures & Algorithms</h1>

            <p>
              Please complete the following checks before starting.
            </p>
          </div>

          <div className="exam-summary">

            <div>
              <FileText size={18} />
              <span>30 Questions</span>
            </div>

            <div>
              <Clock size={18} />
              <span>60 Minutes</span>
            </div>

            <div>
              <CheckCircle size={18} />
              <span>60 Marks</span>
            </div>

          </div>

        </div>


        {/* Security checks */}

        <section className="security-section">

          <h2>Pre-Examination Checks</h2>

          <p className="section-description">
            All required checks must be completed before the examination begins.
          </p>


          <div className="check-grid">

            {/* Camera */}

            <div className={`check-card ${camera ? "completed" : ""}`}>

              <div className="check-icon">
                <Camera size={24} />
              </div>

              <div className="check-content">

                <h3>Camera Access</h3>

                <p>
                  Your camera is required for AI-based examination proctoring.
                </p>

                <button
                  className="check-button"
                  onClick={requestPermissions}
                >
                  {camera ? "✓ Camera Enabled" : "Enable Camera & Microphone"}
                </button>

              </div>

            </div>


            {/* Microphone */}

            <div className={`check-card ${microphone ? "completed" : ""}`}>

              <div className="check-icon">
                <Mic size={24} />
              </div>

              <div className="check-content">

                <h3>Microphone Access</h3>

                <p>
                  Microphone access is required during the examination session.
                </p>

                <span className={microphone ? "check-status success" : "check-status"}>
                  {microphone ? "✓ Microphone enabled" : "Waiting for permission"}
                </span>

              </div>

            </div>


            {/* Fullscreen */}

            <div className={`check-card ${fullscreen ? "completed" : ""}`}>

              <div className="check-icon">
                <Maximize size={24} />
              </div>

              <div className="check-content">

                <h3>Fullscreen Mode</h3>

                <p>
                  The examination must be completed in fullscreen mode.
                </p>

                <button
                  className="check-button"
                  onClick={enableFullscreen}
                >
                  {fullscreen ? "✓ Fullscreen Enabled" : "Enable Fullscreen"}
                </button>

              </div>

            </div>


            {/* Copy protection */}

            <div className="check-card">

              <div className="check-icon">
                <ClipboardX size={24} />
              </div>

              <div className="check-content">

                <h3>Copy Protection</h3>

                <p>
                  Copy, cut, paste and right-click actions will be restricted.
                </p>

                <span className="check-status success">
                  ✓ Protection enabled
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* Rules */}

        <section className="rules-section">

          <div className="rules-header">

            <AlertTriangle size={23} />

            <div>
              <h2>Important Examination Rules</h2>
              <p>Please read carefully before proceeding.</p>
            </div>

          </div>


          <div className="rules-list">

            <div>
              <span>01</span>
              <p>Do not switch browser tabs during the examination.</p>
            </div>

            <div>
              <span>02</span>
              <p>Do not minimize or leave the examination window.</p>
            </div>

            <div>
              <span>03</span>
              <p>Copy, paste and right-click actions are restricted.</p>
            </div>

            <div>
              <span>04</span>
              <p>Your camera may be monitored during the examination.</p>
            </div>

            <div>
              <span>05</span>
              <p>The examination will automatically submit when time expires.</p>
            </div>

            <div>
              <span>06</span>
              <p>Suspicious activity may generate a proctoring warning.</p>
            </div>

          </div>

        </section>


        {/* Acceptance */}

        <div className="acceptance">

          <label>

            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />

            <span>
              I have read and understood all examination rules and agree
              to follow them.
            </span>

          </label>

        </div>


        {/* Start */}

        <button
          className="start-exam"
          onClick={startExam}
        >
          Start Examination
          <ArrowRight size={19} />
        </button>

      </main>

    </div>
  );
}

export default ExamInstructions;