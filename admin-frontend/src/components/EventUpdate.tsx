import React, { useEffect, useState } from "react";
import axios from "axios";

const UpdateEvent: React.FC = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });

  // Fetch events from the backend
  useEffect(() => {
    axios
      .get("http://localhost:3000/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await axios.delete(`http://localhost:3000/events/${id}`);
      setEvents(events.filter((event) => event._id !== id));
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  const handleAddEvent = async () => {
    if (!newEvent.title || !newEvent.date || !newEvent.location) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/events", newEvent);
      setEvents([...events, res.data]);
      setNewEvent({ title: "", date: "", location: "", description: "" });
    } catch (error) {
      console.error("Error adding event:", error);
    }
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-xl font-semibold mb-4">Event List</h2>

      {/* Add Event Form */}
      <div className="mb-6 p-4 border rounded-lg shadow">
        <h3 className="font-bold text-lg mb-2">Add New Event</h3>
        <input
          type="text"
          placeholder="Title"
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="date"
          value={newEvent.date}
          onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          placeholder="Location"
          value={newEvent.location}
          onChange={(e) =>
            setNewEvent({ ...newEvent, location: e.target.value })
          }
          className="border p-2 rounded w-full mb-2"
        />
        <textarea
          placeholder="Description (optional)"
          value={newEvent.description}
          onChange={(e) =>
            setNewEvent({ ...newEvent, description: e.target.value })
          }
          className="border p-2 rounded w-full mb-2"
        />
        <button
          onClick={handleAddEvent}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Event
        </button>
      </div>

      {/* Events List */}
      {events.length > 0 ? (
        <ul className="space-y-4">
          {events.map((event) => (
            <li
              key={event._id}
              className="border p-4 rounded-lg shadow transition-all duration-200 hover:bg-blue-100"
            >
              <h3 className="font-bold text-lg">{event.title}</h3>
              <p className="text-gray-700">
                <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="text-gray-700">
                <strong>Location:</strong> {event.location}
              </p>
              <p className="text-gray-700">{event.description}</p>

              {/* Delete Button */}
              <div className="mt-4">
                <button
                  onClick={() => handleDelete(event._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No events found.</p>
      )}
    </div>
  );
};

export default UpdateEvent;
