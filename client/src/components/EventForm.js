import { useState, useEffect } from "react";
import API from "../services/api";

function EventForm({
  fetchEvents,
  selectedEvent,
  setSelectedEvent,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    organizer: "",
  });

  useEffect(() => {
    if (selectedEvent) {
      setFormData({
        title: selectedEvent.title,
        description: selectedEvent.description,
        date: selectedEvent.date.split("T")[0],
        time: selectedEvent.time,
        venue: selectedEvent.venue,
        organizer: selectedEvent.organizer,
      });
    }
  }, [selectedEvent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedEvent) {
        // Update Event
        await API.put(`/events/${selectedEvent._id}`, formData);

        alert("Event Updated Successfully!");
      } else {
        // Add Event
        await API.post("/events", formData);

        alert("Event Added Successfully!");
      }

      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        organizer: "",
      });

      setSelectedEvent(null);

      fetchEvents();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>{selectedEvent ? "Update Event" : "Add New Event"}</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
      />ss

      <br /><br />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="time"
        placeholder="Time"
        value={formData.time}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="venue"
        placeholder="Venue"
        value={formData.venue}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="organizer"
        placeholder="Organizer"
        value={formData.organizer}
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">
        {selectedEvent ? "Update Event" : "Add Event"}
      </button>
    </form>
  );
}

export default EventForm;