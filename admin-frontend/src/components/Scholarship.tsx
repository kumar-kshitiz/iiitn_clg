import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface Scholarship {
  _id?: string;
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

const Scholarship: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Hook for navigation
  const title = location.pathname.split("/").pop()?.replace(/-/g, " ").toUpperCase();

  const [scholarships, setScholarships] = useState<Scholarship[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/scholarships")
      .then((res) => res.json())
      .then((data) => setScholarships(data))
      .catch((err) => console.error("Error fetching scholarships:", err));
  }, []);

  const handleAdd = () => {
    navigate("/students/scholarships/add");
  };

  const handleEdit = (scholarship: Scholarship) => {
    navigate(`/students/scholarships/edit/${scholarship._id}`);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5000/scholarships/${id}`, { method: "DELETE" });
      if (response.ok) {
        setScholarships((prev) => prev.filter((s) => s._id !== id));
      } else {
        console.error("Error deleting scholarship");
      }
    } catch (error) {
      console.error("Error deleting scholarship:", error);
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">{title}</h2>

        {/* Add Button */}
        <button onClick={handleAdd} className="mb-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
          Add Scholarship
        </button>

        {/* Display Scholarships */}
        <h3 className="text-xl font-semibold mt-8">Scholarships List</h3>
        {scholarships.length === 0 ? (
          <p className="text-gray-500 mt-4">No scholarships available.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {scholarships.map((scholarship) => (
              <li key={scholarship._id} className="p-4 bg-gray-100 rounded-lg shadow flex justify-between items-center">
                <div>
                  <h4 className="text-lg font-semibold">{scholarship.schemeName}</h4>
                  <p className="text-sm text-gray-600">Domicile: {scholarship.domicileState}</p>
                  <p className="text-sm text-gray-600">Governed By: {scholarship.governedBy}</p>
                  <a href={scholarship.link} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                    View Details
                  </a>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(scholarship)} className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(scholarship._id!)} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Scholarship;
