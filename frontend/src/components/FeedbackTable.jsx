export default function FeedbackTable({ feedbacks }) {
    return (
      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
            <th>Message</th>
            <th>Created At</th>
          </tr>
        </thead>
  
        <tbody>
          {feedbacks.length === 0 && (
            <tr>
              <td colSpan="5">No feedback yet</td>
            </tr>
          )}
  
          {feedbacks.map(f => (
            <tr key={f.id}>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.rating}</td>
              <td>{f.message}</td>
              <td>{new Date(f.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  