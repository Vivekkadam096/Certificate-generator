import { useState } from "react";
import api from "../api/axios";

export default function CreateEvent() {
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    organizer: "",
    eventType: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/events/create", formData);
      setMessage(res.data.message);

      setFormData({
        eventName: "",
        eventDate: "",
        organizer: "",
        eventType: "",
      });
    } catch (error) {
      setMessage("Failed to create event");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>Create New Event</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="eventName"
          placeholder="Event Name"
          value={formData.eventName}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="eventDate"
          value={formData.eventDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="organizer"
          placeholder="Organizer"
          value={formData.organizer}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="eventType"
          placeholder="Event Type"
          value={formData.eventType}
          onChange={handleChange}
          required
        />

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}