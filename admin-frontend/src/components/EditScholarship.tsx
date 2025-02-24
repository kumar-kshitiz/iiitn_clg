import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditScholarship: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); // Get ID from URL params
  const [formData, setFormData] = useState({
    domicileState: "",
    schemeName: "",
    governedBy: "",
    link: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch scholarship details when component mounts
  useEffect(() => {
    const fetchScholarship = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/scholarship/${id}`);
        setFormData(response.data);
      } catch (err) {
        setError("Error fetching scholarship. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchScholarship();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await axios.put(`http://localhost:3000/scholarship/${id}`, formData);
      navigate("/students/scholarships"); // Redirect back to list
    } catch (err) {
      setError("Failed to update scholarship. Please try again.");
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Scholarship</h2>
        {error && <p className="text-red-500">{error}</p>}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold">Domicile State</label>
              <input type="text" name="domicileState" value={formData.domicileState} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Scheme Name</label>
              <input type="text" name="schemeName" value={formData.schemeName} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Governed By</label>
              <input type="text" name="governedBy" value={formData.governedBy} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold">Link</label>
              <input type="url" name="link" value={formData.link} onChange={handleChange} className="w-full p-2 border rounded-lg" required />
            </div>
            <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Update
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditScholarship;
