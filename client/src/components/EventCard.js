function EventCard({ event, editEvent, deleteEvent }) {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>

      <p>{event.description}</p>

      <p><b>📅 Date:</b> {new Date(event.date).toLocaleDateString()}</p>

      <p><b>⏰ Time:</b> {event.time}</p>

      <p><b>📍 Venue:</b> {event.venue}</p>

      <p><b>👤 Organizer:</b> {event.organizer}</p>

      <div className="buttons">
        <button
          className="edit-btn"
          onClick={() => editEvent(event)}
        >
          ✏ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteEvent(event._id)}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default EventCard;