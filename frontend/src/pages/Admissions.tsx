import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

/**
 * Subpages for Admissions, matching https://iiitn.ac.in/ Admissions structure.
 */
const subpages = [
  { slug: 'undergraduate-btech', label: 'Undergraduate B.Tech' },
  { slug: 'postgraduate', label: 'Postgraduate' },
  { slug: 'ug-academic-rule-book', label: 'UG Academic Rule Book' },
  { slug: 'pg-academic-rule-book', label: 'PG Academic Rule Book' },
];

const Admissions: React.FC = () => {
  // Capture the "subpage" parameter from the URL
  const { subpage } = useParams<{ subpage?: string }>();
  // Default to "undergraduate-btech" if no subpage is specified
  const activeSlug = subpage || 'undergraduate-btech';

  /**
   * Render different content based on the active subpage slug.
   */
  const renderContent = () => {
    switch (activeSlug) {
      case 'undergraduate-btech':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Undergraduate B.Tech Admissions</h2>
            <p className="text-lg">
              IIIT Nagpur’s B.Tech programs provide a robust foundation in core engineering and 
              research-oriented learning. Admissions typically occur through JoSAA/CSAB counseling 
              based on JEE (Main) ranks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://source.unsplash.com/600x400/?university,technology"
                  alt="Campus"
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-semibold">Key Highlights</h3>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Specializations: Computer Science, Electronics &amp; Communication, etc.</li>
                  <li>Seat Matrix &amp; Eligibility updated yearly via JoSAA/CSAB.</li>
                  <li>Fee Structure &amp; Scholarship details on the official website.</li>
                  <li>Orientation &amp; Anti-ragging measures to ensure a safe environment.</li>
                </ul>
              </div>
            </div>

            <p>
              For detailed Seat Matrix, Fee Structure, and important dates, please refer to the 
              official{' '}
              <a
                href="https://iiitn.ac.in/admissions/undergraduate-btech"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                IIITN Undergraduate Admissions
              </a>{' '}
              page.
            </p>
          </div>
        );

      case 'postgraduate':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Postgraduate Admissions</h2>
            <p className="text-lg">
              IIIT Nagpur offers specialized Postgraduate programs (e.g., M.Tech) that focus on 
              advanced research, industry-oriented projects, and interdisciplinary learning. 
              Admissions are typically conducted via CCMT or relevant GATE-based processes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-700 p-6 rounded-lg text-center shadow-lg">
                <h3 className="text-2xl font-semibold">M.Tech Programs</h3>
                <p className="mt-2 text-gray-300">
                  Focus on Data Science, AI, and emerging technologies.
                </p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg text-center shadow-lg">
                <h3 className="text-2xl font-semibold">PG Diploma</h3>
                <p className="mt-2 text-gray-300">
                  Short-term, industry-relevant specializations.
                </p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg text-center shadow-lg">
                <h3 className="text-2xl font-semibold">Research &amp; Labs</h3>
                <p className="mt-2 text-gray-300">
                  Collaborate on cutting-edge projects with experienced faculty.
                </p>
              </div>
            </div>
            <p>
              For detailed eligibility, fee structure, and application procedures, visit the 
              official{' '}
              <a
                href="https://iiitn.ac.in/admissions/postgraduate"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                IIITN Postgraduate Admissions
              </a>{' '}
              page.
            </p>
          </div>
        );

      case 'ug-academic-rule-book':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">UG Academic Rule Book</h2>
            <p className="text-lg">
              The Undergraduate Academic Rule Book covers regulations, grading policies, and 
              course requirements for B.Tech students. It ensures a smooth academic journey and 
              maintains high educational standards.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Key Sections</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Credit System &amp; Grading Policies</li>
                <li>Attendance &amp; Examination Regulations</li>
                <li>Course Registration &amp; Withdrawals</li>
                <li>Code of Conduct &amp; Disciplinary Procedures</li>
              </ul>
            </div>
            <p>
              Download the{' '}
              <a
                href="https://iiitn.ac.in/admissions/ug-academic-rule-book"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                UG Academic Rule Book (PDF)
              </a>{' '}
              for the complete guidelines.
            </p>
          </div>
        );

      case 'pg-academic-rule-book':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">PG Academic Rule Book</h2>
            <p className="text-lg">
              The Postgraduate Academic Rule Book details regulations, thesis requirements, and 
              research guidelines for M.Tech and other PG programs. Staying informed ensures 
              compliance with all academic standards.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Important Topics</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Course Load &amp; Progression Criteria</li>
                <li>Thesis &amp; Dissertation Guidelines</li>
                <li>Scholarship &amp; Assistantship Policies</li>
                <li>Examination &amp; Evaluation Framework</li>
              </ul>
            </div>
            <p>
              Download the{' '}
              <a
                href="https://iiitn.ac.in/admissions/pg-academic-rule-book"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                PG Academic Rule Book (PDF)
              </a>{' '}
              for the complete guidelines.
            </p>
          </div>
        );

      default:
        // If the user goes to /admissions with an invalid slug, redirect to the default subpage
        return <Navigate to="/admissions/undergraduate-btech" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Admissions</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {subpages.map((page) => (
            <Link
              key={page.slug}
              to={`/admissions/${page.slug}`}
              className={`px-4 py-2 rounded-full transition-colors ${
                activeSlug === page.slug ? 'bg-orange-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {page.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-10 space-y-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-4">
        <div className="container mx-auto text-center text-gray-500">
          &copy; {new Date().getFullYear()} IIIT Nagpur. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Admissions;
