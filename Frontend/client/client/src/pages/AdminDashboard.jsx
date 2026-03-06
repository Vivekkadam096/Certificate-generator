import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events");
        setEvents(res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError("Failed to load events");
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <div className="dashboard">
        <Link to="/admin/create-event">
          <button>Create New Event</button>
        </Link>

        <Link to="/admin/add-participants">
          <button>Add Participants</button>
        </Link>

        <Link to="/admin/generate-certificates">
          <button>Generate Certificates</button>
        </Link>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h3>All Events</h3>

      {loading && <p>Loading events...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && events.length === 0 && (
        <p>No events created yet.</p>
      )}

      {!loading &&
        events.map((event) => (
          <div key={event._id} className="card">
            <p><strong>Event Name:</strong> {event.eventName}</p>
            <p><strong>Date:</strong> {event.eventDate}</p>
            <p><strong>Organizer:</strong> {event.organizer}</p>
            <p><strong>Type:</strong> {event.eventType}</p>
          </div>
        ))}
    </div>
  );
}