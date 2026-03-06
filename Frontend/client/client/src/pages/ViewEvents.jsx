import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events");
        setEvents(res.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading events...</p>;
  }

  return (
    <div className="container">
      <h2>All Events</h2>

      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        <table width="100%" border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Organizer</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td>{event.eventName}</td>
                <td>{new Date(event.eventDate).toLocaleDateString()}</td>
                <td>{event.organizer}</td>
                <td>{event.eventType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}