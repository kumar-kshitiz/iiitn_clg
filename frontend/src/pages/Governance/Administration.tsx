import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

interface StaffMember {
    name: string;
    role?: string;
    bio: string;
    image: string;
  }
interface StaffCardGridProps {
  items: StaffMember[];
}
/** Example leadership data (from your Governance code). */
const leadershipData = {
  chairman: {
    name: 'Dr. Helen Carter',
    message: 'Committed to excellence and transparency, she leads with passion and vision.',
    image: 'https://source.unsplash.com/random/400x300?leader,woman',
  },
  director: {
    name: 'Mr. Ian Wilson',
    message: 'Driving innovation through strong leadership and a clear strategic direction.',
    image: 'https://source.unsplash.com/random/400x300?leader,man',
  },
  registrar: {
    name: 'Ms. Julia Kim',
    message: 'Ensuring seamless administration and fostering a culture of efficiency.',
    image: 'https://source.unsplash.com/random/400x300?office,professional',
  },
  staff: [
    {
      name: 'Mr. Kevin Turner',
      role: 'Admin Officer',
      bio: 'Supports day-to-day operations with efficiency and a smile.',
      image: 'https://source.unsplash.com/random/300x300?office,staff',
    },
    {
      name: 'Ms. Laura Adams',
      role: 'HR Manager',
      bio: 'Fosters a positive, innovative work environment that drives success.',
      image: 'https://source.unsplash.com/random/300x300?hr,professional',
    },
    {
      name: 'Mr. Daniel Scott',
      role: 'IT Manager',
      bio: 'Oversees technology integration and campus security with cutting-edge solutions.',
      image: 'https://source.unsplash.com/random/300x300?it,professional',
    },
  ],
};

/** Subpages for Administration */
const adminSubpages = [
  { slug: 'chairman', label: 'Chairman' },
  { slug: 'director', label: 'Director' },
  { slug: 'registrar', label: 'Registrar' },
  { slug: 'staff', label: 'Staff' },
];

/** Simple CardGrid for staff members */
const StaffCardGrid: React.FC<StaffCardGridProps> = ({ items }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-56 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">{item.name}</h3>
            {item.role && (
              <p className="text-sm uppercase text-orange-400 mb-2">
                {item.role}
              </p>
            )}
            <p className="text-gray-300 text-base">{item.bio}</p>
          </div>
        </div>
      ))}
    </div>
  );

const Administration: React.FC = () => {
  const { subpage } = useParams<{ subpage?: string }>();
  // If no subpage, default to "chairman"
  const activeSlug = subpage || 'chairman';

  /** Render content based on active subpage */
  const renderContent = () => {
    switch (activeSlug) {
      case 'chairman':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Chairman</h2>
            <p className="text-center italic text-gray-400">
              Leading with passion, integrity, and a commitment to excellence.
            </p>
            <div className="max-w-lg mx-auto bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <img
                src={leadershipData.chairman.image}
                alt={leadershipData.chairman.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-3xl font-bold">{leadershipData.chairman.name}</h3>
                <p className="text-gray-300 mt-4 text-lg">{leadershipData.chairman.message}</p>
              </div>
            </div>
          </div>
        );
      case 'director':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Director</h2>
            <p className="text-center italic text-gray-400">
              Steering our institution with strategic insight and dynamic leadership.
            </p>
            <div className="max-w-lg mx-auto bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <img
                src={leadershipData.director.image}
                alt={leadershipData.director.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-3xl font-bold">{leadershipData.director.name}</h3>
                <p className="text-gray-300 mt-4 text-lg">{leadershipData.director.message}</p>
              </div>
            </div>
          </div>
        );
      case 'registrar':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Registrar</h2>
            <p className="text-center italic text-gray-400">
              The backbone of our administrative excellence and operational efficiency.
            </p>
            <div className="max-w-lg mx-auto bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <img
                src={leadershipData.registrar.image}
                alt={leadershipData.registrar.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-3xl font-bold">{leadershipData.registrar.name}</h3>
                <p className="text-gray-300 mt-4 text-lg">{leadershipData.registrar.message}</p>
              </div>
            </div>
          </div>
        );
      case 'staff':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Staff</h2>
            <p className="text-center italic text-gray-400">
              The dedicated professionals powering our institution every day.
            </p>
            <StaffCardGrid items={leadershipData.staff} />
          </div>
        );
      default:
        return <Navigate to="/governance/administration/chairman" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-5xl font-bold">Administration</h1>
          <p className="mt-2 text-lg text-gray-400">
            Meet the leaders and staff who drive our institution forward.
          </p>
        </div>
      </header>

      {/* Subnavigation */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-6">
          {adminSubpages.map((page) => (
            <Link
              key={page.slug}
              to={`/governance/administration/${page.slug}`}
              className={`px-6 py-3 rounded-full transition-colors ${
                activeSlug === page.slug
                  ? 'bg-orange-600 font-bold'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {page.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-6">
        <div className="container mx-auto text-center text-gray-500">
          &copy; {new Date().getFullYear()} IIIT Nagpur. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Administration;
