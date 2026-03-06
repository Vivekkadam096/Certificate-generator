import { useState, useRef } from "react";
import html2pdf from "html2pdf.js";

export default function VerifyCertificate() {
  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");
  const certRef = useRef();

  const verifyCertificate = async () => {
    setError("");
    setCertificate(null);

    try {
      const res = await fetch(
        `http://localhost:5000/api/certificates/verify/${certificateId}`
      );
      const data = await res.json();

      if (data.valid) {
        setCertificate(data.certificate);
      } else {
        setError("Invalid Certificate");
      }
    } catch (err) {
      console.log(err)
      setError("Server error");
    }
  };

  const downloadPDF = () => {
    html2pdf(certRef.current, {
      margin: 10,
      filename: `${certificate.certificateId}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "landscape" },
    });
  };

  return (
    <div className="container">
      <h2>Verify Certificate</h2>

      <input
        type="text"
        placeholder="Enter Certificate ID"
        value={certificateId}
        onChange={(e) => setCertificateId(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button onClick={verifyCertificate} style={styles.verifyBtn}>
        Verify
      </button>

      {error && <p style={{ color: "red" }}>❌ {error}</p>}

      {certificate && (
        <>
          <div ref={certRef} style={styles.card}>
            <h1>Certificate of Participation</h1>
            <p>This is to certify that</p>

            <h2 style={{ color: "#2563eb" }}>
              {certificate.participantName}
            </h2>

            <p>has successfully participated in</p>
            <h3>{certificate.eventName}</h3>

            <p>Email: {certificate.email}</p>
            <p>
              Certificate ID: <b>{certificate.certificateId}</b>
            </p>

            <p style={{ marginTop: "20px", fontStyle: "italic" }}>
              VK Certificate System
            </p>
          </div>

          <button onClick={downloadPDF} style={styles.downloadBtn}>
            Download Certificate (PDF)
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  verifyBtn: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    marginBottom: "20px",
    cursor: "pointer",
  },
  downloadBtn: {
    marginTop: "20px",
    padding: "12px 30px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  card: {
    marginTop: "20px",
    padding: "30px",
    border: "3px solid black",
    background: "#fff",
  },
};