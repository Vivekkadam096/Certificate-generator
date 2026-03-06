import { useEffect, useState } from "react";
import axios from "axios";

export default function StudentEvents() {

  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const email = localStorage.getItem("studentEmail");

  useEffect(() => {

    const fetchEvents = async () => {

      try {

        const res = await axios.get(
          `http://localhost:5000/api/certificates/student/email/${encodeURIComponent(email)}`
        );

        setCertificates(res.data);

      } catch (err) {

        console.log("Error fetching certificates:", err);

      } finally {

        setLoading(false);

      }

    };

    if (email) {
      fetchEvents();
    }

  }, [email]);

  if (!email) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Please login first</h2>
      </div>
    );
  }

  return (

    <div style={{ padding: "30px" }}>

      <h2>My Events</h2>

      {loading && <p>Loading events...</p>}

      {!loading && certificates.length === 0 && (
        <p>No certificates found for this email.</p>
      )}

      {certificates.map((cert) => (

        <div
          key={cert._id}
          style={{
            marginTop: "15px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "400px"
          }}
        >

          <b>Event:</b> {cert.eventName}

          <br /><br />

          <a
            href={`/certificate/${cert.certificateId}`}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "blue",
              textDecoration: "underline"
            }}
          >
            View / Download Certificate
          </a>

        </div>

      ))}

    </div>

  );

}