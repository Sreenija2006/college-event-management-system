import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import EventForm from "../components/EventForm";
import EventCard from "../components/EventCard";

function Home() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Fetch all events
  const fetchEvents = async () => {
    try {
      const response = await API.get("/events");
      setEvents(response.data.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  // Load events when component mounts
  useEffect(() => {
    fetchEvents();
  }, []);

  // Delete event
 const deleteEvent = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this event?"
    );

    if(!confirmDelete) return;

    try{

        await API.delete(`/events/${id}`);

        fetchEvents();

    }catch(error){

        console.log(error);

    }

}; 

  // Edit event
  const editEvent = (event) => {
    setSelectedEvent(event);
  };

  return (
    <div className="container">
      <Navbar />

      <EventForm
        fetchEvents={fetchEvents}
        selectedEvent={selectedEvent}
        setSelectedEvent={setSelectedEvent}
      />

      <h2>All Events</h2>

      {events.length === 0 ? (
        <p className="empty">
    No Events Found 🚀
</p>
      ) : (
        events.map((event) => (
          <EventCard
            key={event._id}
            event={event}
            editEvent={editEvent}
            deleteEvent={deleteEvent}
          />
        ))
      )}
    </div>
  );
}

export default Home;