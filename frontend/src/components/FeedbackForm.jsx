import React, { useState } from "react";

const API = "http://localhost:5000";

export default function FeedbackForm({ onSubmit, onStats }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    rating: 5
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch(`${API}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setForm({ name: "", email: "", message: "", rating: 5 });
      onSubmit();
      onStats();
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>
      <h2>Submit Feedback</h2>

      <input
        placeholder="Name"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      /><br /><br />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      /><br /><br />

      <textarea
        placeholder="Message"
        required
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      /><br /><br />

      <select
        value={form.rating}
        onChange={(e) => setForm({ ...form, rating: e.target.value })}
      >
        {[5,4,3,2,1].map(r => <option key={r}>{r}</option>)}
      </select><br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}
