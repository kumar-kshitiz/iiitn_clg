import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

const subpages = [
  { slug: 'about-us', label: 'About Us' },
  { slug: 'why-recruit-from-iiitn-nagpur', label: 'Why Recruit from IIITN Nagpur?' },
  { slug: 'placement-statistics', label: 'Placement Statistics' },
  { slug: 'for-companies', label: 'For Companies' },
  { slug: 'for-students', label: 'For Students' },
  { slug: 'contact-t-p', label: 'Contact T&P' },
  { slug: 'internships', label: 'Internships' },
];

const Placements: React.FC = () => {
  // Get the subpage slug from the URL (e.g., "about-us")
  const { subpage } = useParams<{ subpage?: string }>();
  const activeSlug = subpage || 'about-us';

  const renderContent = () => {
    switch (activeSlug) {
      case 'about-us':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">About University Placements</h2>
            <p className="text-lg">
              At IIIT Nagpur, our placements department is a dynamic, student-centric ecosystem where academic excellence meets industry expertise.
              We empower our students with state-of-the-art training, personalized guidance, and industry-relevant exposure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://source.unsplash.com/600x400/?campus"
                  alt="Campus Life"
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-semibold">Our Vision</h3>
                <p>
                  We envision a future where every student finds the perfect match between their passion and professional pursuits. Our dedicated team works relentlessly to create impactful opportunities.
                </p>
              </div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold">Achievements &amp; Impact</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>95%+</strong> Placement Rate in top multinational companies.</li>
                <li><strong>100+</strong> Prestigious industry tie-ups and recruitment drives.</li>
                <li><strong>500+</strong> Successful alumni making a global impact.</li>
                <li><strong>Innovative Programs</strong> that continuously evolve with industry trends.</li>
              </ul>
            </div>
          </div>
        );
      case 'why-recruit-from-iiitn-nagpur':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Why Recruit from IIITN Nagpur?</h2>
            <p className="text-lg">
              Our institute is at the forefront of technological innovation, blending theoretical knowledge with practical expertise.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Innovative curriculum with a focus on emerging technologies.</li>
              <li>Highly skilled, motivated, and research-oriented graduates.</li>
              <li>Strong industry partnerships and a proven track record in placements.</li>
              <li>Robust training programs and career development initiatives.</li>
            </ul>
          </div>
        );
      case 'placement-statistics':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Placement Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-700 p-6 rounded-lg text-center transform hover:scale-105 transition">
                <h3 className="text-3xl font-semibold">95%</h3>
                <p className="text-gray-300">Placement Rate</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg text-center transform hover:scale-105 transition">
                <h3 className="text-3xl font-semibold">100+</h3>
                <p className="text-gray-300">Top Recruiters</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg text-center transform hover:scale-105 transition">
                <h3 className="text-3xl font-semibold">500+</h3>
                <p className="text-gray-300">Placed Students</p>
              </div>
            </div>
          </div>
        );
      case 'for-companies':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">For Companies</h2>
            <p className="text-lg">
              Partner with IIIT Nagpur to tap into a pool of highly skilled and industry-ready graduates.
            </p>
            <p>
              Our placement cell offers tailored recruitment solutions and extensive support for corporate hiring.
            </p>
          </div>
        );
      case 'for-students':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">For Students</h2>
            <p className="text-lg">
              We provide comprehensive career development services including resume workshops, mock interviews, and personalized mentoring.
            </p>
            <p>
              Leverage our network and resources to secure your dream job and launch a successful career.
            </p>
          </div>
        );
      case 'contact-t-p':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Contact T&amp;P</h2>
            <p className="text-lg">
              For queries related to placements, internships, or corporate collaborations, please reach out to our Training &amp; Placement Cell.
            </p>
            <p>Email: placements@iiitn.edu</p>
            <p>Phone: +91 12345 67890</p>
          </div>
        );
      case 'internships':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Internships</h2>
            <p className="text-lg">
              Explore various internship opportunities that offer hands-on experience in your field of interest.
            </p>
            <p>
              Stay updated with our latest internship announcements and gain valuable industry exposure.
            </p>
          </div>
        );
      default:
        return <Navigate to="/placements/about-us" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">University Placements</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
        <nav className="bg-gray-800">
          <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
            {subpages.map((page) => (
              <Link
                key={page.slug}
                to={`/placements/${page.slug}`}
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
      <main className="container mx-auto px-4 py-10">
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

export default Placements;
