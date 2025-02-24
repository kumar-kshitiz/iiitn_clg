import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Scholarship {
  _id: string;
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

const ScholarshipList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Scholarship[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/scholarship") // Ensure the correct API URL
      .then((response) => setData(response.data))
      .catch((error) => console.error("Error fetching scholarships:", error));
  }, []);

  const handleAddScholarship = () => {
    navigate("/students/scholarships/add");
  };

  const handleEdit = (id: string) => {
    navigate(`/students/scholarships/edit/${id}`);
  };

  const handleDelete = async (id: string) => {
    // if (!window.confirm("Are you sure you want to delete this scholarship?")) return;

    try {
      await axios.delete(`http://localhost:3000/scholarship/${id}`);
      setData(data.filter((scholarship) => scholarship._id !== id));
      alert("Scholarship deleted successfully");
    } catch (error) {
      console.error("Error deleting scholarship:", error);
      alert("Failed to delete scholarship");
    }
  };

  return (
    <div className="flex-1 p-8">
      <button
        type="button"
        onClick={handleAddScholarship}
        className="mb-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Add Scholarship
      </button>

      <h2 className="text-xl font-semibold mb-4">Scholarship List</h2>

      {data.length > 0 ? (
        <ul className="space-y-4">
          {data.map((scholarship) => (
            <li
              key={scholarship._id}
              className="border p-4 rounded-lg shadow transition-all duration-200 hover:bg-blue-100"
            >
              <h3 className="font-bold text-lg">{scholarship.schemeName}</h3>
              <p className="text-gray-700"><strong>State:</strong> {scholarship.domicileState}</p>
              <p className="text-gray-700"><strong>Governed By:</strong> {scholarship.governedBy}</p>
              <a
                href={scholarship.link}
                className="text-blue-600 underline mt-2 inline-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Details
              </a>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => handleEdit(scholarship._id)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(scholarship._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No scholarships found.</p>
      )}
    </div>
  );
};

export default ScholarshipList;
