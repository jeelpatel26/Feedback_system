export default function Stats({ stats }) {
    return (
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        <div>Total: <strong>{stats.total || 0}</strong></div>
        <div>Avg Rating: <strong>{stats.avgRating || 0}</strong></div>
        <div>Positive: <strong>{stats.positive || 0}</strong></div>
        <div>Negative: <strong>{stats.negative || 0}</strong></div>
      </div>
    );
  }
  