import { useState } from "react";
import axios from "axios";

export default function StudentCertificates() {
  const [email, setEmail] = useState("");
  const [certificates, setCertificates] = useState([]);
  const [error, setError] = useState("");

  const fetchCertificates = async () => {
    try {
      setError("");
      const res = await axios.get(
        `http://localhost:5000/api/certificates/student/${email}`
      );
      setCertificates(res.data);
    } catch {
      setError("No certificates found");
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>My Certificates</h2>

        <input
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control"
        />

        <button className="btn primary" onClick={fetchCertificates}>
          View Certificates
        </button>

        {error && <p className="text-danger">{error}</p>}

        {certificates.map((cert) => (
          <div key={cert._id} style={{ marginTop: "10px" }}>
            <p><b>Event:</b> {cert.eventName}</p>
            <p><b>Certificate ID:</b> {cert.certificateId}</p>
            <a
              href={`/certificate/${cert.certificateId}`}
              className="btn secondary"
            >
              View / Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}