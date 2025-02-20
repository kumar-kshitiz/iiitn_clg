// src/pages/Governance.tsx
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

// Enriched dummy data with additional creative details and images
const boardMembers = [
  {
    name: 'Dr. Alice Johnson',
    role: 'Chairperson',
    bio: 'With over 20 years in academia, she inspires excellence and innovation in every decision.',
    image: 'https://source.unsplash.com/random/300x300?woman,academic',
  },
  {
    name: 'Mr. Bob Smith',
    role: 'Member',
    bio: 'Specializing in strategic initiatives and long-term planning to secure the institution’s future.',
    image: 'https://source.unsplash.com/random/300x300?man,professional',
  },
  {
    name: 'Ms. Clara Lee',
    role: 'Member',
    bio: 'Expert in financial planning and analysis with a creative and innovative approach.',
    image: 'https://source.unsplash.com/random/300x300?female,portrait',
  },
  {
    name: 'Dr. Robert Miller',
    role: 'Member',
    bio: 'A renowned economist whose groundbreaking research shapes institutional strategies.',
    image: 'https://source.unsplash.com/random/300x300?professional,man',
  },
  {
    name: 'Ms. Sophia Davis',
    role: 'Member',
    bio: 'A visionary leader dedicated to community development and sustainable growth.',
    image: 'https://source.unsplash.com/random/300x300?woman,leader',
  },
  {
    name: 'Mr. Ethan Harris',
    role: 'Member',
    bio: 'Expert in organizational management, blending innovation with proven strategies.',
    image: 'https://source.unsplash.com/random/300x300?business,man',
  },
  {
    name: 'Dr. Olivia Martin',
    role: 'Member',
    bio: 'An academic pioneer with groundbreaking research in effective governance.',
    image: 'https://source.unsplash.com/random/300x300?woman,science',
  },
];

const financialCommitteeMembers = [
  {
    name: 'Mr. David Brown',
    role: 'Lead Financial Analyst',
    bio: 'Oversees budgeting and forecasting with a meticulous and forward-thinking approach.',
    image: 'https://source.unsplash.com/random/300x300?finance,man',
  },
  {
    name: 'Ms. Eva Green',
    role: 'Senior Accountant',
    bio: 'Ensures fiscal responsibility through transparent reporting and strategic planning.',
    image: 'https://source.unsplash.com/random/300x300?accountant,female',
  },
  {
    name: 'Mr. Michael Thompson',
    role: 'Budget Specialist',
    bio: 'Innovative in cost management and financial planning, optimizing resources efficiently.',
    image: 'https://source.unsplash.com/random/300x300?budget,man',
  },
];

const senateMembers = [
  {
    name: 'Dr. Fiona White',
    role: 'Senator',
    bio: 'Advocates for academic excellence and progressive policies that drive innovation.',
    image: 'https://source.unsplash.com/random/300x300?professor,senate',
  },
  {
    name: 'Mr. George Black',
    role: 'Senator',
    bio: 'Focuses on robust institutional policies and enhancing community engagement.',
    image: 'https://source.unsplash.com/random/300x300?business,senate',
  },
  {
    name: 'Ms. Amelia Roberts',
    role: 'Senator',
    bio: 'A champion of student representation, ensuring diverse voices are heard.',
    image: 'https://source.unsplash.com/random/300x300?student,leader',
  },
];

const buildingWorksData = [
  {
    title: 'New Science Block',
    description: 'State-of-the-art labs and lecture halls designed for groundbreaking research.',
    image: 'https://source.unsplash.com/random/400x300?science,building',
  },
  {
    title: 'Campus Renovation',
    description: 'Modernizing facilities across campus with sustainable and innovative designs.',
    image: 'https://source.unsplash.com/random/400x300?architecture,modern',
  },
  {
    title: 'Digital Campus Transformation',
    description: 'Integrating smart technology into campus infrastructure for a connected learning experience.',
    image: 'https://source.unsplash.com/random/400x300?digital,technology',
  },
];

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

const Governance: React.FC = () => {
  // Capture the URL parameter (e.g. "board-of-governors", "senate", etc.)
  const { subpage } = useParams<{ subpage?: string }>();
  const activeSlug = subpage || 'board-of-governors';

  // Helper component to render a creative grid of cards
  const CardGrid: React.FC<{ items: any[] }> = ({ items }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
      {items.map((item, index) => (
        <div key={index} className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
          <img
            src={item.image}
            alt={item.name || item.title}
            className="w-full h-56 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">{item.name || item.title}</h3>
            {item.role && <p className="text-sm uppercase text-orange-400 mb-2">{item.role}</p>}
            <p className="text-gray-300 text-base">{item.bio || item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  // Render creative content based on the active subpage
  const renderContent = () => {
    switch (activeSlug) {
      case 'board-of-governors':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Board Of Governors</h2>
            <p className="text-center italic text-gray-400">
              Visionaries guiding our institution towards a brighter future.
            </p>
            <CardGrid items={boardMembers} />
          </div>
        );
      case 'financial-committee':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Financial Committee</h2>
            <p className="text-center italic text-gray-400">
              Masters of numbers ensuring fiscal responsibility and strategic growth.
            </p>
            <CardGrid items={financialCommitteeMembers} />
          </div>
        );
      case 'senate':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Senate</h2>
            <p className="text-center italic text-gray-400">
              Formulating policies and upholding academic excellence.
            </p>
            <CardGrid items={senateMembers} />
          </div>
        );
      case 'building-works-committee':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-center">Building Works Committee</h2>
            <p className="text-center italic text-gray-400">
              Innovating our campus infrastructure for a sustainable and tech-enabled future.
            </p>
            <CardGrid items={buildingWorksData} />
          </div>
        );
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
            <CardGrid items={leadershipData.staff} />
          </div>
        );
      default:
        return <Navigate to="/governance/board-of-governors" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-5xl font-bold">Governance</h1>
          <p className="mt-2 text-lg text-gray-400">
            Explore the pillars of our institutional leadership and governance.
          </p>
        </div>
      </header>

      {/* Navigation for subpages */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold mb-4">Committee</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { slug: 'board-of-governors', label: 'Board Of Governors' },
                { slug: 'financial-committee', label: 'Financial Committee' },
                { slug: 'senate', label: 'Senate' },
                { slug: 'building-works-committee', label: 'Building Works Committee' },
              ].map((page) => (
                <Link
                  key={page.slug}
                  to={`/governance/${page.slug}`}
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
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-semibold mb-4">Administration</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { slug: 'chairman', label: 'Chairman' },
                { slug: 'director', label: 'Director' },
                { slug: 'registrar', label: 'Registrar' },
                { slug: 'staff', label: 'Staff' },
              ].map((page) => (
                <Link
                  key={page.slug}
                  to={`/governance/${page.slug}`}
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
          </div>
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

export default Governance;
  