import React, { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackTable from "./components/FeedbackTable";
import Stats from "./components/Stats";

const API = "http://localhost:5000";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({});

  async function loadFeedback() {
    const res = await fetch(`${API}/api/feedback`);
    setFeedbacks(await res.json());
  }

  async function loadStats() {
    const res = await fetch(`${API}/api/stats`);
    setStats(await res.json());
  }

  useEffect(() => {
    loadFeedback();
    loadStats();
  }, []);

  return (
  <div style={{ padding: 20 }}>
    <h1>Feedback Dashboard</h1>

    <div className="dashboard-container">
      
      {/* LEFT SIDE → FORM */}
      <div className="left-panel">
        <FeedbackForm onSubmit={loadFeedback} onStats={loadStats} />
      </div>

      {/* RIGHT SIDE → STATS + TABLE */}
      <div className="right-panel">
        <Stats stats={stats} />
        <FeedbackTable feedbacks={feedbacks} />
      </div>

    </div>

  </div>
);

}

export default App;
