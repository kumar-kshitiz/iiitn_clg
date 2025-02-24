import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddScholarship: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    domicileState: "",
    schemeName: "",
    governedBy: "",
    link: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
  
    try {
      const response = await axios.post("http://localhost:3000/scholarship/add", formData);
      console.log(response.data);
      navigate("/students/scholarships");
    } catch (err) {
      setError(`Failed to add scholarship. ${err}`);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex-1 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Scholarship</h2>
        {error && <p className="text-red-500">{error}</p>}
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
          <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors" disabled={loading}>
            {loading ? "Adding..." : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddScholarship;
