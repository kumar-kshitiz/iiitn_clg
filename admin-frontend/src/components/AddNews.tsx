import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddNews: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: null as File | null,
    heading: "",
    content: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    if (formData.image) formDataToSend.append("image", formData.image);
    formDataToSend.append("heading", formData.heading);
    formDataToSend.append("content", formData.content);

    try {
      console.log("Submitting news data:", formData);

      const response = await fetch("http://localhost:5000/news", {
        method: "POST",
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Server response error:", errorData);
        return;
      }

      console.log("News added successfully");
      navigate("/news");
    } catch (error) {
      console.error("Error submitting news:", error);
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Add News</h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold">Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">News Heading</label>
            <input
              type="text"
              name="heading"
              value={formData.heading}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">News Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg h-32 resize-none"
              required
            />
          </div>
          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add News
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNews;
