import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

/**
 * Subpages for OTHERS, taken from your Navbar:
 * "Consultancy", "Institution Innovation Council", 
 * "Official Documents", "Electoral Literacy Club", 
 * "Guess House", "Press Release".
 */
const subpages = [
  { slug: 'consultancy', label: 'Consultancy' },
  { slug: 'institution-innovation-council', label: 'Institution Innovation Council' },
  { slug: 'official-documents', label: 'Official Documents' },
  { slug: 'electoral-literacy-club', label: 'Electoral Literacy Club' },
  { slug: 'guess-house', label: 'Guess House' },
  { slug: 'press-release', label: 'Press Release' },
];

const Others: React.FC = () => {
  // Capture the "subpage" parameter from the URL
  const { subpage } = useParams<{ subpage?: string }>();
  // Default to "consultancy" if no subpage is specified
  const activeSlug = subpage || 'consultancy';

  /**
   * Render different content based on the active subpage slug.
   */
  const renderContent = () => {
    switch (activeSlug) {
      case 'consultancy':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Consultancy</h2>
            <p className="text-lg">
              IIIT Nagpur offers consultancy services in various domains, leveraging faculty
              expertise and state-of-the-art research facilities. Collaborate with our teams on
              industry projects, feasibility studies, and specialized training.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Key Areas of Consultancy</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Software Development &amp; Testing</li>
                <li>IoT &amp; Embedded Systems</li>
                <li>Data Analytics &amp; Machine Learning</li>
                <li>Electronics &amp; Communication Solutions</li>
              </ul>
            </div>
          </div>
        );

      case 'institution-innovation-council':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Institution Innovation Council</h2>
            <p className="text-lg">
              The Institution Innovation Council (IIC) at IIIT Nagpur fosters a culture of
              innovation and entrepreneurship. Through workshops, hackathons, and mentorship
              programs, IIC nurtures creative thinking among students and faculty.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Startup Incubation &amp; Funding</li>
              <li>Innovation Challenges &amp; Idea Pitching</li>
              <li>Collaboration with Industry &amp; Government Bodies</li>
            </ul>
          </div>
        );

      case 'official-documents':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Official Documents</h2>
            <p className="text-lg">
              Access IIIT Nagpur’s official documents, including policies, regulations, and
              important notifications. These documents ensure transparency and accountability in
              institutional governance.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Common Documents</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Annual Reports &amp; Audit Statements</li>
                <li>Statutes, Ordinances &amp; Regulations</li>
                <li>Policies on Anti-Ragging &amp; Disciplinary Actions</li>
              </ul>
            </div>
          </div>
        );

      case 'electoral-literacy-club':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Electoral Literacy Club</h2>
            <p className="text-lg">
              The Electoral Literacy Club at IIIT Nagpur aims to educate students on democratic
              processes, voting rights, and civic responsibilities. Join workshops and campaigns to
              become an informed and responsible citizen.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Club Activities</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Voter Registration Drives</li>
                <li>Debates &amp; Discussions on Current Affairs</li>
                <li>Awareness Campaigns &amp; Guest Lectures</li>
              </ul>
            </div>
          </div>
        );

      case 'guess-house':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Guess House</h2>
            <p className="text-lg">
              (Likely meant to be "Guest House," but using your Navbar text as-is.) The Institute’s
              Guess House provides comfortable accommodation for visiting faculty, guests, and
              dignitaries. Enjoy modern amenities in a serene campus environment.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Room Bookings &amp; Availability</li>
              <li>Dining &amp; Common Facilities</li>
              <li>Reservation Guidelines &amp; Charges</li>
            </ul>
          </div>
        );

      case 'press-release':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Press Release</h2>
            <p className="text-lg">
              Stay updated with the latest announcements, achievements, and events at IIIT Nagpur.
              Our press releases highlight the institute’s progress, collaborations, and milestones.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Recent Press Releases</h3>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>MoUs Signed with Industry &amp; Academia</li>
                <li>Major Research Grants &amp; Publications</li>
                <li>Notable Campus Events &amp; Initiatives</li>
              </ul>
            </div>
          </div>
        );

      default:
        // If the user goes to /others with an invalid slug, redirect to the default subpage
        return <Navigate to="/others/consultancy" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Others</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {subpages.map((page) => (
            <Link
              key={page.slug}
              to={`/others/${page.slug}`}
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

export default Others;
