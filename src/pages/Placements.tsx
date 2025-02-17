import React, { useState, useEffect } from 'react';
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

const companyLogos = [
  // Dummy logos for carousel (replace URLs with actual logos if needed)
  'https://source.unsplash.com/featured/100x100/?tech',
  'https://source.unsplash.com/featured/100x100/?finance',
  'https://source.unsplash.com/featured/100x100/?consulting',
  'https://source.unsplash.com/featured/100x100/?startup',
  'https://source.unsplash.com/featured/100x100/?industry',
];

const Placements: React.FC = () => {
  // Get the subpage slug from the URL (e.g., "about-us")
  const { subpage } = useParams<{ subpage?: string }>();
  const activeSlug = subpage || 'about-us';

  // For the simple carousel in the statistics page
  const [currentLogo, setCurrentLogo] = useState(0);
  useEffect(() => {
    if (activeSlug === 'placement-statistics') {
      const interval = setInterval(() => {
        setCurrentLogo((prev) => (prev + 1) % companyLogos.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [activeSlug]);

  const renderContent = () => {
    switch (activeSlug) {
      case 'about-us':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">About University Placements</h2>
            <p className="text-lg">
              At IIIT Nagpur, our placements department is a dynamic, student-centric ecosystem where academic excellence meets industry expertise. We empower our students with state-of-the-art training, personalized guidance, and exposure to cutting-edge technology.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition">
                <img
                  src="https://source.unsplash.com/600x400/?campus,university"
                  alt="Campus Life"
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
                <h3 className="text-2xl font-semibold">Our Vision</h3>
                <p>
                  We envision a future where every student finds the perfect match between their passion and professional pursuits. Our dedicated team collaborates with leading industries to open doors to world-class opportunities.
                </p>
              </div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
              <h3 className="text-2xl font-semibold">Achievements &amp; Impact</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>95%+</strong> Placement Rate in top MNCs and startups.</li>
                <li><strong>100+</strong> Industry tie-ups ensuring diverse opportunities.</li>
                <li><strong>500+</strong> Successful alumni making a global impact.</li>
                <li><strong>Innovative Programs</strong> continuously updated with industry trends.</li>
              </ul>
            </div>
          </div>
        );
      case 'why-recruit-from-iiitn-nagpur':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Why Recruit from IIITN Nagpur?</h2>
            <p className="text-lg">
              IIIT Nagpur stands at the intersection of innovation and industry. Our curriculum is designed to nurture creative problem-solving and technical expertise.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cutting-edge research and state-of-the-art labs.</li>
              <li>Students trained to solve real-world problems.</li>
              <li>Strong collaboration with top-tier industries.</li>
              <li>Continuous skill development through workshops and hackathons.</li>
            </ul>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
              <img
                src="https://source.unsplash.com/600x400/?innovation,technology"
                alt="Innovation"
                className="w-full h-60 object-cover"
              />
            </div>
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
            {/* Simple Carousel for Company Logos */}
            <div className="mt-8 flex justify-center items-center">
              <div className="w-24 h-24 bg-gray-700 rounded-full flex justify-center items-center transition-transform transform hover:scale-110">
                <img
                  src={companyLogos[currentLogo]}
                  alt="Company Logo"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>
          </div>
        );
      case 'for-companies':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">For Companies</h2>
            <p className="text-lg">
              Partner with IIIT Nagpur to access a pool of highly skilled, innovative, and industry-ready graduates. Our placement cell tailors recruitment solutions that suit your unique hiring needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
                <img
                  src="https://source.unsplash.com/600x400/?office,corporate"
                  alt="Corporate Office"
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
                <h3 className="text-2xl font-semibold">Tailored Solutions</h3>
                <p>
                  Whether you are a startup or an established multinational, our customized recruitment drives are designed to meet your strategic goals.
                </p>
              </div>
            </div>
          </div>
        );
      case 'for-students':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">For Students</h2>
            <p className="text-lg">
              Our career services empower students with resume workshops, mock interviews, and one-on-one mentoring. We focus on building confidence and equipping you with skills that are highly sought after by industry leaders.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
                <img
                  src="https://source.unsplash.com/600x400/?career,success"
                  alt="Career Success"
                  className="w-full h-60 object-cover"
                />
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
                <h3 className="text-2xl font-semibold">Career Development</h3>
                <p>
                  Learn from industry experts, participate in hackathons, and attend interactive workshops that prepare you for the competitive job market.
                </p>
              </div>
            </div>
          </div>
        );
      case 'contact-t-p':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Contact T&amp;P</h2>
            <p className="text-lg">
              For placements, internships, or corporate collaborations, get in touch with our dedicated Training &amp; Placement Cell.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
              <h3 className="text-2xl font-semibold">Reach Out</h3>
              <p>Email: <a href="mailto:placements@iiitn.edu" className="text-orange-500 hover:underline">placements@iiitn.edu</a></p>
              <p>Phone: <a href="tel:+911234567890" className="text-orange-500 hover:underline">+91 12345 67890</a></p>
            </div>
          </div>
        );
      case 'internships':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Internships</h2>
            <p className="text-lg">
              Discover a range of internship opportunities designed to provide real-world experience and foster innovation. Our robust network of industry partners ensures that you receive hands-on training in your field of interest.
            </p>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg transform hover:scale-105 transition">
              <img
                src="https://source.unsplash.com/600x400/?internship,office"
                alt="Internship"
                className="w-full h-60 object-cover"
              />
            </div>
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
      <main className="container mx-auto px-4 py-10">{renderContent()}</main>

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
