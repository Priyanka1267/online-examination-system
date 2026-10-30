import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Eye,
  Monitor,
  UserCheck,
  Activity,
  AlertTriangle,
} from "lucide-react";

import "./ProctorPanel.css";

function ProctorPanel() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [cameraError, setCameraError] = useState("");

  const [activities, setActivities] = useState([]);

  const addActivity = (message, type = "normal") => {
    setActivities((previous) => [
      {
        message,
        type,
        time: new Date().toLocaleTimeString(),
      },
      ...previous,
    ].slice(0, 4));
  };

  useEffect(() => {
    startDevices();

    const handleVisibility = () => {
      if (document.hidden) {
        addActivity(
          "Browser tab change detected",
          "warning"
        );
      } else {
        addActivity(
          "Exam tab active again",
          "normal"
        );
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      if (streamRef.current) {
        streamRef.current
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  const startDevices = async () => {
    try {
      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraActive(true);
      setMicActive(true);

      addActivity(
        "Camera and microphone connected",
        "normal"
      );
    } catch (error) {
      console.error(error);

      setCameraError(
        "Camera or microphone permission was denied."
      );

      addActivity(
        "Device permission required",
        "warning"
      );
    }
  };

  const toggleCamera = () => {
    if (!streamRef.current) return;

    const tracks =
      streamRef.current.getVideoTracks();

    tracks.forEach((track) => {
      track.enabled = !track.enabled;
    });

    const active = tracks[0]?.enabled;

    setCameraActive(active);

    addActivity(
      active
        ? "Camera enabled"
        : "Camera disabled",
      active ? "normal" : "warning"
    );
  };

  const toggleMic = () => {
    if (!streamRef.current) return;

    const tracks =
      streamRef.current.getAudioTracks();

    tracks.forEach((track) => {
      track.enabled = !track.enabled;
    });

    const active = tracks[0]?.enabled;

    setMicActive(active);

    addActivity(
      active
        ? "Microphone enabled"
        : "Microphone muted",
      active ? "normal" : "warning"
    );
  };

  return (
    <div className="proctor-panel">

      {/* HEADER */}

      <div className="proctor-panel-header">

        <div className="proctor-title">

          <ShieldCheck size={19} />

          <strong>
            AI Proctoring
          </strong>

        </div>

        <span className="live-badge">
          <span className="live-dot"></span>
          LIVE
        </span>

      </div>


      {/* CAMERA */}

      <div className="camera-preview">

        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
        />

        {!cameraActive && (
          <div className="camera-off">

            <VideoOff size={32} />

            <span>
              Camera Off
            </span>

          </div>
        )}

      </div>


      {cameraError && (
        <div className="permission-error">
          {cameraError}
        </div>
      )}


      {/* CAMERA */}

      <div className="device-control">

        <div className="device-info">

          {cameraActive ? (
            <Video size={18} />
          ) : (
            <VideoOff size={18} />
          )}

          <div>

            <strong>
              Camera
            </strong>

            <small>
              {cameraActive
                ? "Active"
                : "Inactive"}
            </small>

          </div>

        </div>

        <button
          className="device-button"
          onClick={toggleCamera}
        >
          {cameraActive
            ? "Turn off"
            : "Turn on"}
        </button>

      </div>


      {/* MICROPHONE */}

      <div className="device-control">

        <div className="device-info">

          {micActive ? (
            <Mic size={18} />
          ) : (
            <MicOff size={18} />
          )}

          <div>

            <strong>
              Microphone
            </strong>

            <small>
              {micActive
                ? "Active"
                : "Inactive"}
            </small>

          </div>

        </div>

        <button
          className="device-button"
          onClick={toggleMic}
        >
          {micActive
            ? "Mute"
            : "Unmute"}
        </button>

      </div>


      {/* AI STATUS */}

      <div className="ai-status-section">

        <div className="section-heading">
          <Activity size={16} />
          <strong>
            Monitoring Status
          </strong>
        </div>


        <div className="monitor-status">

          <div className="monitor-left">

            <UserCheck size={16} />

            <span>
              Face Detection
            </span>

          </div>

          <span className="status-pending">
            AI Ready
          </span>

        </div>


        <div className="monitor-status">

          <div className="monitor-left">

            <Eye size={16} />

            <span>
              Head Movement
            </span>

          </div>

          <span className="status-pending">
            AI Ready
          </span>

        </div>


        <div className="monitor-status">

          <div className="monitor-left">

            <Monitor size={16} />

            <span>
              Tab Monitoring
            </span>

          </div>

          <span className="status-active">
            Active
          </span>

        </div>

      </div>


      {/* ACTIVITY LOG */}

      <div className="activity-section">

        <div className="section-heading">

          <AlertTriangle size={16} />

          <strong>
            Activity Log
          </strong>

        </div>


        {activities.length === 0 ? (

          <div className="no-activity">
            No suspicious activity detected
          </div>

        ) : (

          <div className="activity-list">

            {activities.map(
              (activity, index) => (

                <div
                  className={
                    activity.type === "warning"
                      ? "activity warning"
                      : "activity"
                  }
                  key={index}
                >

                  <div>
                    <span
                      className={
                        activity.type === "warning"
                          ? "activity-dot warning"
                          : "activity-dot"
                      }
                    ></span>

                    <span>
                      {activity.message}
                    </span>
                  </div>

                  <small>
                    {activity.time}
                  </small>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default ProctorPanel;