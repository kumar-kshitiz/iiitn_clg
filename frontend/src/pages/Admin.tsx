import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/adminpanel.css";

const AdminPanel = () => {
  const [newsTitle, setNewsTitle] = useState("");
  const [newsContent, setNewsContent] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventDescription, setEventDescription] = useState("");

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("News Updated:", { newsTitle, newsContent });
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Event Updated:", { eventTitle, eventDate, eventDescription });
  };

  return (
    <div className="content flex">
      <div className="sidebar w-1/4 bg-gray-800 text-white p-4">
        <h2 className="text-lg font-bold">Admin Panel</h2>
        <ul className="mt-4 space-y-2">
          <li><a href="" className="block">Dashboard</a></li>
          <li><Link to="/admin/ManageNews" className="block">Manage News</Link></li>
          <li><a href="#" className="block">Manage Events</a></li>
          <li><a href="#" className="block">Logout</a></li>
        </ul>
      </div>

      <div className="main-content w-3/4 p-6">
        <h1 className="text-2xl font-bold">Welcome, Admin</h1>

        <div className="admin-section mt-6">
          <h2 className="text-xl font-semibold">Update News Announcements</h2>
          <form onSubmit={handleNewsSubmit} className="mt-4 space-y-4">
            <div className="form-group">
              <label htmlFor="news-title">Title</label>
              <input type="text" id="news-title" value={newsTitle} onChange={(e) => setNewsTitle(e.target.value)} required className="w-full border p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="news-content">Content</label>
              <textarea id="news-content" rows={4} value={newsContent} onChange={(e) => setNewsContent(e.target.value)} required className="w-full border p-2"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2">Update News</button>
          </form>
        </div>

        <div className="admin-section mt-6">
          <h2 className="text-xl font-semibold">Update Upcoming Events</h2>
          <form onSubmit={handleEventSubmit} className="mt-4 space-y-4">
            <div className="form-group">
              <label htmlFor="event-title">Event Title</label>
              <input type="text" id="event-title" value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} required className="w-full border p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="event-date">Event Date</label>
              <input type="date" id="event-date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required className="w-full border p-2" />
            </div>
            <div className="form-group">
              <label htmlFor="event-description">Description</label>
              <textarea id="event-description" rows={4} value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} required className="w-full border p-2"></textarea>
            </div>
            <button type="submit" className="bg-green-600 text-white px-4 py-2">Update Event</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
