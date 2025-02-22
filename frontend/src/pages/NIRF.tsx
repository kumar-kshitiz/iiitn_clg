import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

/**
 * Subpages for NIRF, matching the three links in your Navbar.
 */
const subpages = [
  { slug: 'nirf-2025', label: 'NIRF 2025' },
  { slug: 'nirf-2024', label: 'NIRF 2024' },
  { slug: 'nirf-2023', label: 'NIRF 2023' },
];

const NIRF: React.FC = () => {
  // Capture the "subpage" parameter from the URL
  const { subpage } = useParams<{ subpage?: string }>();
  // Default to "nirf-2025" if no subpage is specified
  const activeSlug = subpage || 'nirf-2025';

  /**
   * Render different content based on the active subpage slug.
   */
  const renderContent = () => {
    switch (activeSlug) {
      case 'nirf-2025':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">NIRF 2025</h2>
            <p className="text-lg">
              IIIT Nagpur is continually enhancing its academic and research initiatives to improve
              our National Institutional Ranking Framework (NIRF) standing. We aim to foster
              innovation, strengthen industry ties, and expand our global collaborations for 2025.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Projections &amp; Initiatives</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Enhanced Research &amp; Publications Output</li>
                <li>Infrastructure &amp; Faculty Development</li>
                <li>Strong Industry Collaborations &amp; Internships</li>
                <li>Expanding Community Outreach &amp; Societal Impact</li>
              </ul>
            </div>
            <p>
              Download the official{' '}
              <a
                href="#"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                NIRF 2025 Report (PDF)
              </a>{' '}
              (Placeholder link).
            </p>
          </div>
        );

      case 'nirf-2024':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">NIRF 2024</h2>
            <p className="text-lg">
              Building on our past successes, IIIT Nagpur continues to refine its curriculum and
              strengthen faculty expertise for the 2024 cycle. We focus on bridging theory and
              practice to shape industry-ready graduates.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-semibold">Academic Highlights</h3>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>Revamped Curriculum Aligned with Emerging Tech</li>
                  <li>New Research Labs &amp; Interdisciplinary Centers</li>
                  <li>Higher Student-Faculty Engagement &amp; Mentoring</li>
                </ul>
              </div>
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://source.unsplash.com/600x400/?college,study"
                  alt="Campus"
                  className="w-full h-60 object-cover"
                />
              </div>
            </div>
            <p>
              Download the official{' '}
              <a
                href="#"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                NIRF 2024 Report (PDF)
              </a>{' '}
              (Placeholder link).
            </p>
          </div>
        );

      case 'nirf-2023':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">NIRF 2023</h2>
            <p className="text-lg">
              In 2023, IIIT Nagpur made significant strides in research publications, faculty
              recruitment, and industry outreach, contributing to our growing reputation as a
              leading institute in engineering and technology.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Key Achievements</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Increased Research Funding &amp; Sponsored Projects</li>
                <li>Collaborative Publications with Top Universities</li>
                <li>Improved Student Diversity &amp; Inclusion</li>
                <li>Strengthened Alumni Network &amp; Placements</li>
              </ul>
            </div>
            <p>
              Download the official{' '}
              <a
                href="#"
                className="text-orange-400 underline"
                target="_blank"
                rel="noreferrer"
              >
                NIRF 2023 Report (PDF)
              </a>{' '}
              (Placeholder link).
            </p>
          </div>
        );

      default:
        // If the user goes to /nirf with an invalid slug, redirect to the default subpage
        return <Navigate to="/nirf/nirf-2025" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">NIRF</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {subpages.map((page) => (
            <Link
              key={page.slug}
              to={`/nirf/${page.slug}`}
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

export default NIRF;
