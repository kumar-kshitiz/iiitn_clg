import { useState } from "react";
import "../styles/adminpanel.css";

const ManageNews = () => {
  const [news, setNews] = useState([
    {
      id: 1,
      title: "Breaking News",
      description: "Description Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, commodi! Sint et, aspernatur ipsum neque odio temporibus blanditiis incidunt numquam minus. Mollitia voluptate doloribus officiis fugiat nesciunt? Vero, tempora autem?",
    },
    {
      id: 2,
      title: "Breaking News",
      description: "Description Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, commodi! Sint et, aspernatur ipsum neque odio temporibus blanditiis incidunt numquam minus. Mollitia voluptate doloribus officiis fugiat nesciunt? Vero, tempora autem?",
    },
    {
      id: 3,
      title: "Breaking News",
      description: "Description Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, commodi! Sint et, aspernatur ipsum neque odio temporibus blanditiis incidunt numquam minus. Mollitia voluptate doloribus officiis fugiat nesciunt? Vero, tempora autem?",
    },
    {
      id: 4,
      title: "Breaking News",
      description: "Description Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, commodi! Sint et, aspernatur ipsum neque odio temporibus blanditiis incidunt numquam minus. Mollitia voluptate doloribus officiis fugiat nesciunt? Vero, tempora autem?",
    },
  ]);

  const removeNews = (id: number) => {
    setNews(news.filter((item) => item.id !== id));
    console.log(`News with id ${id} removed from the database.`);
  };

  return (
    <div className="content flex">
      <div className="sidebar w-1/4 bg-gray-800 text-white p-4">
        <h2 className="text-lg font-bold">Admin Panel</h2>
        <ul className="mt-4 space-y-2">
          <li><a href="adminpanel.html" className="block">Dashboard</a></li>
          <li><a href="manage-news.html" className="block">Manage News</a></li>
          <li><a href="#" className="block">Manage Events</a></li>
          <li><a href="#" className="block">Logout</a></li>
        </ul>
      </div>

      <div className="main-content">
        <h1 className="text-2xl font-bold">Manage News</h1>

        <div id="news-list" className="space-y-4 mt-4">
          {news.map((item) => (
            <div key={item.id} className="news-item border p-4 rounded-lg shadow-md">
              <div className="new-slide">
                <span className="news-title font-bold">{item.title}</span>
                <p>{item.description}</p>
              </div>
              <button 
                className="remove-btn bg-red-500 text-white px-4 py-2 mt-2 rounded"
                onClick={() => removeNews(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageNews;
