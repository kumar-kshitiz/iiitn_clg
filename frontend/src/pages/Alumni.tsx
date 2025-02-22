import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

/**
 * Subpages for Alumni, taken from your Navbar (Member Login, Members, About Us).
 */
const subpages = [
  { slug: 'member-login', label: 'Member Login' },
  { slug: 'members', label: 'Members' },
  { slug: 'about-us', label: 'About Us' },
];

const Alumni: React.FC = () => {
  // Capture the "subpage" parameter from the URL
  const { subpage } = useParams<{ subpage?: string }>();
  // Default to "member-login" if no subpage is specified
  const activeSlug = subpage || 'member-login';

  /**
   * Render different content based on the active subpage slug.
   */
  const renderContent = () => {
    switch (activeSlug) {
      case 'member-login':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Member Login</h2>
            <p className="text-lg">
              Welcome to the Alumni Member Login page. Here, alumni can log in to manage their
              profiles, connect with fellow graduates, and stay updated on events and news.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Login Form</h3>
              <p className="mt-4">
                (Placeholder for an actual login form: email/password fields, "Forgot Password"
                link, etc.)
              </p>
            </div>
          </div>
        );

      case 'members':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Members</h2>
            <p className="text-lg">
              Explore the extensive network of IIIT Nagpur alumni. Connect, collaborate, and
              celebrate achievements with your fellow graduates.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Search for alumni by name or graduation year.</li>
              <li>View profiles, achievements, and contact details (where shared).</li>
              <li>Join interest groups and discussion forums.</li>
            </ul>
          </div>
        );

      case 'about-us':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">About the Alumni Association</h2>
            <p className="text-lg">
              The Alumni Association at IIIT Nagpur fosters lifelong connections among graduates,
              current students, and the institute. Our mission is to support professional
              development, share knowledge, and promote the spirit of community.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Activities &amp; Initiatives</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Annual Meetups &amp; Reunions</li>
                <li>Mentorship Programs for Current Students</li>
                <li>Networking Events &amp; Career Workshops</li>
                <li>Community Service &amp; Outreach</li>
              </ul>
            </div>
          </div>
        );

      default:
        // If the user goes to /alumni with an invalid slug, redirect to the default subpage
        return <Navigate to="/alumni/member-login" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Alumni</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {subpages.map((page) => (
            <Link
              key={page.slug}
              to={`/alumni/${page.slug}`}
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

export default Alumni;
