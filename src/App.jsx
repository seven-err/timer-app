import { useState, useEffect } from "react";
import "./App.css";

/* Format seconds to MM:SS */
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

/* TIMER COMPONENT */
export const Timer = ({ id, initialTime, description, onDelete }) => {
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(true);

  // Requirement: Define what "Stopped" means (At start and not ticking)
  const isStopped = !isRunning && time === initialTime;
  const isFinished = time === 0;

  useEffect(() => {
    if (!isRunning || time <= 0) return;

    const interval = setInterval(() => {
      setTime((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, time]);

  const stopHandler = () => {
    setTime(initialTime);
    setIsRunning(false);
  };

  const status = isFinished ? "Finished" : isRunning ? "Playing" : "Paused";

  return (
    <div className={`timer-card ${isFinished ? "finished" : ""}`}>
      <h1>{formatTime(time)}</h1>

      <div className="controls">
        {/* PLAY/RESUME: Show if the timer is NOT running and NOT finished */}
        {!isRunning && !isFinished && (
          <button className="play-btn" onClick={() => setIsRunning(true)}>
            ▶
          </button>
        )}

        {/* PAUSE: Only show if the timer is currently playing */}
        {isRunning && !isFinished && (
          <button className="pause-btn" onClick={() => setIsRunning(false)}>
            ⏸
          </button>
        )}

        {/* STOP: Only show if the timer is NOT in the stopped state and NOT finished */}
        {!isStopped && !isFinished && (
          <button className="stop-btn" onClick={stopHandler}>
            ⏹
          </button>
        )}

        {/* DELETE: Always shows as per your requirement */}
        <button className="delete-btn" onClick={() => onDelete(id)}>
          🗑
        </button>
      </div>

      <div className="description-display">
        {description || "No description"}
      </div>

      <div className="status-text">Status: {status}</div>
    </div>
  );
};

/* MAIN APP */
export default function App() {
  const [timers, setTimers] = useState([]);
  const [inputTime, setInputTime] = useState("");
  const [inputDesc, setInputDesc] = useState("");

  const handleAddTimer = (e) => {
    e.preventDefault();

    const seconds = parseInt(inputTime, 10);

    if (!seconds || seconds <= 0) return;

    const newTimer = {
      id: Date.now(),
      initialTime: seconds,
      description: inputDesc,
    };

    setTimers((prev) => [...prev, newTimer]);

    setInputTime("");
    setInputDesc("");
  };

  const deleteTimer = (id) => {
    setTimers((prev) => prev.filter((timer) => timer.id !== id));
  };

  const handleClear = () => {
    setInputTime("");
    setInputDesc("");
  };

  return (
    <div className="container">
      <h2 className="main-title">Multi-Timer Dashboard</h2>

      <div className="create-box">
        <h3>Create Timer</h3>

        <form onSubmit={handleAddTimer}>
          <label>Seconds</label>

          <input
            type="number"
            placeholder="90"
            value={inputTime}
            onChange={(e) => setInputTime(e.target.value)}
          />

          <label>Description</label>

          <textarea
            placeholder="Focus session"
            value={inputDesc}
            onChange={(e) => setInputDesc(e.target.value)}
          />

          <div className="form-buttons">
            <button type="submit" className="save">
              Save
            </button>

            <button
              type="button"
              className="clear"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      <hr className="divider" />

      <div className="timers">
        {timers.length === 0 && <p>No timers yet.</p>}

        {timers.map((t) => (
          <Timer
            key={t.id}
            id={t.id}
            initialTime={t.initialTime}
            description={t.description}
            onDelete={deleteTimer}
          />
        ))}
      </div>
    </div>
  );
}