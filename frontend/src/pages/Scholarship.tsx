import React, { useState, useEffect } from 'react';

const ScholarshipTable = () => {
  const [scholarships, setScholarships] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch scholarships from backend
  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/scholarships');
      
      if (!response.ok) {
        throw new Error('Failed to fetch scholarships');
      }
      
      const data = await response.json();
      setScholarships(data);
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      setError('Failed to load scholarships.');
    } finally {
      setLoading(false);
    }
  };

  // Run fetchScholarships when the component mounts
  useEffect(() => {
    fetchScholarships();
  }, []);

  // Filter scholarships based on search input
  const filteredScholarships = scholarships.filter((s) =>
    Object.values(s).some((value) =>
      value?.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  if (loading) return <p className="text-center text-gray-500">Loading scholarships...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          INDIAN INSTITUTE OF INFORMATION TECHNOLOGY, NAGPUR
        </h1>
        <h2 className="text-xl text-gray-700">
          State-wise list of Scholarships from respective State Governments
        </h2>
      </div>
      
      {/* Search Input */}
      <div className="mb-4 flex justify-center">
        <input
          type="text"
          placeholder="Search scholarships..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border border-gray-300 rounded-md w-full max-w-lg outline-none 
                   focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
        />
      </div>
      
      {/* Scholarship Table */}
      <div className="overflow-x-auto shadow ring-1 ring-black ring-opacity-5 rounded-lg">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-orange-500">
            <tr>
              {['Sr.No.', 'Domicile State', 'Scheme Name', 'Governed by', 'Link'].map((head) => (
                <th key={head} className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredScholarships.map((s, index) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="px-3 py-4 text-sm text-gray-500">{index + 1}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.domicileState}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.schemeName}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.governedBy || 'N/A'}</td>
                <td className="px-3 py-4 text-sm text-gray-500">
                  <a href={s.link} className="text-blue-600 hover:underline">LINK</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-sm text-gray-500">
        For more information, contact the academic office.
      </p>
    </div>
  );
};

export default ScholarshipTable;
