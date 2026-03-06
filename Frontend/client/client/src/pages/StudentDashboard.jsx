import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Student Dashboard</h2>

        <p>
          Welcome to <b>VK-Certificates Platform</b>
        </p>

        <p>
          This dashboard allows students to view participated events and
          download their officially issued digital certificates.
        </p>

        <button
          className="btn primary"
          onClick={() => navigate("/student/events")}
        >
          📅 View My Events
        </button>

        <button
          className="btn primary"
          onClick={() => navigate("/student/certificates")}
        >
          📄 Download Certificate
        </button>

        <button
          className="btn secondary"
          onClick={() => navigate("/student/profile")}
        >
          👤 My Profile
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px", color: "#555" }}>
          All certificates available here are digitally signed and can be
          verified publicly using the certificate ID.
        </p>
      </div>
    </div>
  );
}