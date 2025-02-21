import React, { useEffect, useState } from "react";

const EditNews: React.FC = () => {
  const [newsList, setNewsList] = useState<{ _id: string; heading: string; content: string; image: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/news");
      if (!response.ok) throw new Error("Failed to fetch news");
      const data = await response.json();
      setNewsList(data);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
    setLoading(false);
  };

  const deleteNews = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this news item?")) return;

    try {
      const response = await fetch(`http://localhost:5000/news/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete news");
      setNewsList(newsList.filter((news) => news._id !== id));
    } catch (error) {
      console.error("Error deleting news:", error);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit News</h2>

      {loading ? (
        <p>Loading news...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.map((news) => (
            <div key={news._id} className="bg-white shadow-md rounded-lg p-4">
              <img src={`http://localhost:5000/uploads/${news.image}`} alt="News" className="w-full h-40 object-cover rounded-md" />
              <h3 className="text-lg font-bold mt-2">{news.heading}</h3>
              <p className="text-gray-600 text-sm">{news.content}</p>
              <button
                onClick={() => deleteNews(news._id)}
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EditNews;
