import React, { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [count, setCount] = useState(25); // Timer in seconds (for example)
  const [start, setStart] = useState(false);

  useEffect(() => {
    let timer;
    if (start && count > 0) {
      timer = setInterval(() => {
        setCount((prev) => prev - 1);
      }, 1000); // runs every second
    }
    return () => clearInterval(timer);
  }, [start, count]);

  const handleReset = () => {
    setCount(25);
    setStart(false);
  };

  return (
    <div className="app-container">
      <div className="digital-timer-container">
        <h1 className="heading">Digital Timer</h1>
        <div className="timer-container">
          <div className="timer-card">
            <div className="timer-display-container">
              <h1 className="timer">{count < 10 ? `0${count}` : count}</h1>
              <p className="timer-status">{start ? "Running" : "Paused"}</p>
            </div>
          </div>
        </div>
        <div className="timer-controller-container">
          <div className="timer-controller-card">
            <div className="timer-controller">
              <div className="timer-controller-button-container">
                <button
                  className="timer-controller-button"
                  type="button"
                  onClick={() => setStart(!start)}
                >
                  {start ? (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                      alt="pause icon"
                      className="pause-icon"
                    />
                  ) : (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png"
                      alt="play icon"
                      className="play-icon"
                    />
                  )}
                  <h1 className="start-pause-heading">
                    {start ? "Pause" : "Start"}
                  </h1>
                </button>
                <button
                  className="timer-controller-button"
                  type="button"
                  onClick={handleReset}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                    className="reset-icon"
                  />
                  <h1 className="reset">Reset</h1>
                </button>
              </div>
            </div>
            <div className="set-timer-container">
              <p className="set-timer-text">Set Timer Limit</p>
              <div className="set-timer-button-container">
                <button
                  className="set-timer-button"
                  type="button"
                  onClick={() => setCount((prev) => Math.max(prev - 1, 1))}
                  disabled={start} // prevent changing while running
                >
                  -
                </button>
                <div className="timer-limit-container">
                  <p className="timer-limit">{count}</p>
                </div>
                <button
                  className="set-timer-button"
                  type="button"
                  onClick={() => setCount((prev) => prev + 1)}
                  disabled={start}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
