import React, { useEffect, useState } from "react";
import { Section } from "../types";

interface Scholarship {
  _id?: string;
  domicileState: string;
  schemeName: string;
  governedBy: string;
  link: string;
}

interface ContentProps {
  activeSection: Section;
}

const Content: React.FC<ContentProps> = ({ activeSection }) => {
  const [formData, setFormData] = useState<Scholarship>({
    domicileState: "",
    schemeName: "",
    governedBy: "",
    link: "",
  });

  const [scholarships, setScholarships] = useState<Scholarship[]>([]);

  // Fetch scholarships from backend
  useEffect(() => {
    fetch("http://localhost:5000/scholarships")
      .then((res) => res.json())
      .then((data) => setScholarships(data))
      .catch((err) => console.error("Error fetching scholarships:", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/scholarships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newScholarship = await response.json();
        setScholarships([...scholarships, newScholarship.scholarship]); // Update state
        setFormData({ domicileState: "", schemeName: "", governedBy: "", link: "" }); // Clear form
      } else {
        console.error("Error adding scholarship");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="flex-1 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">{activeSection.title}</h2>

        {/* Form to Add Scholarship */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold">Domicile State</label>
            <input type="text" name="domicileState" value={formData.domicileState} onChange={handleChange} className="w-full p-2 border rounded-lg" placeholder="Enter Domicile State" required />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Scheme Name</label>
            <input type="text" name="schemeName" value={formData.schemeName} onChange={handleChange} className="w-full p-2 border rounded-lg" placeholder="Enter Scheme Name" required />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Governed By</label>
            <input type="text" name="governedBy" value={formData.governedBy} onChange={handleChange} className="w-full p-2 border rounded-lg" placeholder="Enter Governing Body" required />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold">Link</label>
            <input type="url" name="link" value={formData.link} onChange={handleChange} className="w-full p-2 border rounded-lg" placeholder="Enter URL" required />
          </div>
          <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Add
          </button>
        </form>

        {/* Display Scholarships */}
        <h3 className="text-xl font-semibold mt-8">Scholarships List</h3>
        <ul className="mt-4 space-y-2">
          {scholarships.map((scholarship) => (
            <li key={scholarship._id} className="p-4 bg-gray-100 rounded-lg shadow">
              <h4 className="text-lg font-semibold">{scholarship.schemeName}</h4>
              <p className="text-sm text-gray-600">Domicile: {scholarship.domicileState}</p>
              <p className="text-sm text-gray-600">Governed By: {scholarship.governedBy}</p>
              <a href={scholarship.link} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                View Details
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Content;
