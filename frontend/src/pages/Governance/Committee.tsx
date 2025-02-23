import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
// 1. Define an interface describing the possible fields
interface CardItem {
    name?: string;
    role?: string;
    bio?: string;
    title?: string;
    description?: string;
    image: string; // always present in your code
  }
  
  // 2. Define the props for CardGrid
  interface CardGridProps {
    items: CardItem[];
  }
/** Example data for committees (extracted from your Governance code). */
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
  // ... (add the rest of your boardMembers)
];

const financialCommitteeMembers = [
  {
    name: 'Mr. David Brown',
    role: 'Lead Financial Analyst',
    bio: 'Oversees budgeting and forecasting with a meticulous and forward-thinking approach.',
    image: 'https://source.unsplash.com/random/300x300?finance,man',
  },
  // ... (add the rest)
];

const senateMembers = [
  {
    name: 'Dr. Fiona White',
    role: 'Senator',
    bio: 'Advocates for academic excellence and progressive policies that drive innovation.',
    image: 'https://source.unsplash.com/random/300x300?professor,senate',
  },
  // ... (add the rest)
];

const buildingWorksData = [
  {
    title: 'New Science Block',
    description: 'State-of-the-art labs and lecture halls designed for groundbreaking research.',
    image: 'https://source.unsplash.com/random/400x300?science,building',
  },
  // ... (add the rest)
];

/** Subpages for Committee */
const committeeSubpages = [
  { slug: 'board-of-governors', label: 'Board Of Governors' },
  { slug: 'financial-committee', label: 'Financial Committee' },
  { slug: 'senate', label: 'Senate' },
  { slug: 'building-works-committee', label: 'Building Works Committee' },
];

/** A simple CardGrid to display items in a grid */
const CardGrid: React.FC<CardGridProps> = ({ items }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform"
        >
          <img
            src={item.image}
            alt={item.name || item.title}
            className="w-full h-56 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">{item.name || item.title}</h3>
            {item.role && (
              <p className="text-sm uppercase text-orange-400 mb-2">
                {item.role}
              </p>
            )}
            <p className="text-gray-300 text-base">
              {item.bio || item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
  
  

const Committee: React.FC = () => {
  const { subpage } = useParams<{ subpage?: string }>();
  // If no subpage, default to "board-of-governors"
  const activeSlug = subpage || 'board-of-governors';

  /** Render content based on active subpage */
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
      default:
        // If the slug is invalid, redirect to the first subpage
        return <Navigate to="/governance/committee/board-of-governors" replace />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-5xl font-bold">Committee</h1>
          <p className="mt-2 text-lg text-gray-400">
            Explore the committees shaping our institutional governance.
          </p>
        </div>
      </header>

      {/* Subnavigation */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-6">
          {committeeSubpages.map((page) => (
            <Link
              key={page.slug}
              to={`/governance/committee/${page.slug}`}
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

export default Committee;
