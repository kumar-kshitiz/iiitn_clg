import React, { useState } from 'react';

const scholarships = [
    { srNo: 1, state: "National Scholarship Portal(NSP)", schemeName: "Post Matric Scholarships Scheme for Minorities", governedBy: "Ministry of Minority Affairs", websiteLink: "#" },
    { srNo: 2, state: "National Scholarship Portal(NSP)", schemeName: "Merit Cum Means Scholarship For Professional and Technical Courses CS", governedBy: "", websiteLink: "#" },
    { srNo: 3, state: "National Scholarship Portal(NSP)", schemeName: "Post-matric Scholarship for Students with Disabilities", governedBy: "Department of Empowerment of Person with Disabilities", websiteLink: "#" },
    { srNo: 4, state: "National Scholarship Portal(NSP)", schemeName: "Top Class Education Scheme for SC Students", governedBy: "Ministry of Social justice and empowerment", websiteLink: "#" },
    { srNo: 5, state: "National Scholarship Portal(NSP)", schemeName: "Central Sector Scheme Of Scholarships for Colleges and  University Students", governedBy: "Department of Higher Education", websiteLink: "#" },
    { srNo: 6, state: "National Scholarship Portal(NSP)", schemeName: "Prime Minister's Scholarship Scheme For Central Armed Police Forces And Assam Rifles", governedBy: "Ministry of Tribal Affairs", websiteLink: "#" },
    { srNo: 7, state: "National Scholarship Portal(NSP)", schemeName: "National Fellowship and Scholarship for Higher Education of ST Students - Scholarship (Formally Top Class Education for Schedule Tribe Students) - only for scholarships", governedBy: "", websiteLink: "#" },
    { srNo: 8, state: "National Scholarship Portal(NSP)", schemeName: "PM Scholarship Scheme For Wards of  States/UTs Police personnel Martyrad during Terror/NAXAL Attacks", governedBy: "WARB Ministry of Home Affairs", websiteLink: "#" },
    { srNo: 9, state: "National Scholarship Portal(NSP)", schemeName: "Prime Minister's Scholarship Scheme For RPF/RPSF", governedBy: "RPF/RPSF, Ministry of Railway", websiteLink: "#" },
    { srNo: 10, state: "Maharashtra", schemeName: "Government of India Post-Matric Scholarship", governedBy: "Social Justice and Special Assistance", websiteLink: "#" },
    { srNo: 11, state: "Maharashtra", schemeName: "Post-Matric Tuition Fee and Examination Fee (Freeship)", governedBy: "Social Justice and Special Assistance", websiteLink: "#" },
    { srNo: 12, state: "Maharashtra", schemeName: "Post Matric Scholarship Scheme (Government Of India )", governedBy: "Tribal Development Department", websiteLink: "#" },
    { srNo: 13, state: "Maharashtra", schemeName: "Tuition Fee &  Exam Fee for Tribal Students ( Freeship)", governedBy: "Tribal Development Department", websiteLink: "#" },
    { srNo: 14, state: "Maharashtra", schemeName: "Post Matric Scholarship to VJNT Students", governedBy: "VJNT, OBC and SBC Welfare Department", websiteLink: "#" },
    { srNo: 15, state: "Maharashtra", schemeName: "Tuition Fees and Examination Fees to VJNT Students", governedBy: "VJNT, OBC and SBC Welfare Department", websiteLink: "#" },
    { srNo: 16, state: "Maharashtra", schemeName: "Post Matric Scholarship to OBC Students", governedBy: "VJNT, OBC and SBC Welfare Department", websiteLink: "#" },
    { srNo: 17, state: "Maharashtra", schemeName: "Tuition Fees and Examination Fees to OBC Students", governedBy: "VJNT, OBC and SBC Welfare Department", websiteLink: "#" },
    { srNo: 18, state: "Madhya Pradesh", schemeName: "Mukhya Mantri Medhavi Vidyarthi Yojana - MMVY", governedBy: "Department of Technical Education & Skill Development, Government of Madhya Pradesh", websiteLink: "#" },
    { srNo: 19, state: "Uttar Pradesh", schemeName: "Post matric Other State Scholarship for  General Category", governedBy: "Social Welfare Department, Government of Uttar Pradesh", websiteLink: "#" },
    { srNo: 20, state: "Rajasthan", schemeName: "Dr. Ambedkar Post Matric Scholarship for EBC Students, Rajasthan", governedBy: "Social Justice and Empowerment Department Government of Rajasthan", websiteLink: "#" },
    { srNo: 21, state: "Telangana", schemeName: "Post-Matric (Outside State) Scholarship for ST/ SC/ BC/EBC/Disabled Welfare Category students", governedBy: "Government of Telangana", websiteLink: "#" },
    { srNo: 22, state: "Andhra Pradesh", schemeName: "Post-Matric (Outside State) Scholarship for ST/ SC", governedBy: "Government of Andhra Pradesh", websiteLink: "#" },
];

const ScholarshipTable = () => {
  const [search, setSearch] = useState('');

  const filteredScholarships = scholarships.filter((s) =>
    Object.values(s).some((value) =>
      value.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">INDIAN INSTITUTE OF INFORMATION TECHNOLOGY, NAGPUR</h1>
        <h2 className="text-xl text-gray-700">State-wise list of Scholarships from respective State Governments</h2>
      </div>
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
      <div className="overflow-x-auto shadow ring-1 ring-black ring-opacity-5 rounded-lg">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-orange-500">
            <tr>
              {['Sr.No.', 'Domicile State', 'Scheme Name', 'Governed by', 'Link'].map((head) => (
                <th key={head} className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredScholarships.map((s) => (
              <tr key={s.srNo} className="hover:bg-gray-50">
                <td className="px-3 py-4 text-sm text-gray-500">{s.srNo}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.state}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.schemeName}</td>
                <td className="px-3 py-4 text-sm text-gray-500">{s.governedBy || 'N/A'}</td>
                <td className="px-3 py-4 text-sm text-gray-500">
                  <a href={s.websiteLink} className="text-blue-600 hover:underline">LINK</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-8 text-center text-sm text-gray-500">For more information, contact the academic office.</p>
    </div>
  );
};

export default ScholarshipTable;
