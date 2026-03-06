import { useEffect, useState } from "react";
import axios from "axios";

export default function GenerateCertificates() {
  const [events, setEvents] = useState([]);
  const [eventId, setEventId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/events")
      .then((res) => setEvents(res.data))
      .catch(() => setEvents([]));
  }, []);

const generateCertificates = async () => {
  try {

    const res = await axios.post(
      "http://localhost:5000/api/certificates/generate",
      { eventId }
    );

    if (res.data.success) {
      setMessage("Certificates generated successfully");
    } else {
      setMessage("Error generating certificates");
    }

  } catch (error) {

    console.log(error);
    setMessage("Error generating certificates");

  }
};

  return (
    <div className="container">
      <h2>Generate Certificates</h2>

      {message && <p>{message}</p>}

      <select
        value={eventId}
        onChange={(e) => setEventId(e.target.value)}
      >
        <option value="">Select Event</option>
        {events.map((e) => (
          <option key={e._id} value={e._id}>
            {e.eventName}
          </option>
        ))}
      </select>

      <button onClick={generateCertificates}>
        Generate Certificates
      </button>
    </div>
  );
}